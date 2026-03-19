import { Hono } from "hono";
import { convertToWebP, assertSupportedFormat } from "../services/image.js";

const app = new Hono();

/**
 * POST /api/convert
 *
 * Accepts multipart form data with:
 *   - file:    the image file to convert
 *   - format:  target format (currently only "webp" is supported)
 *   - quality: 1–100 (default 80)
 *
 * Returns the converted image as a binary download.
 */
app.post("/", async (c) => {
  const formData = await c.req.formData();

  const file = formData.get("file") as unknown as File | string | null;
  if (!file || typeof file === "string") {
    return c.json({ error: 'Missing or invalid "file" field' }, 400);
  }

  const format = (formData.get("format") as string | null) ?? "webp";
  const quality = Number(formData.get("quality") ?? 80);

  try {
    assertSupportedFormat(format);
  } catch {
    return c.json({ error: "AVIF format is not currently supported" }, 501);
  }

  const inputBytes = new Uint8Array(await file.arrayBuffer());
  const converted = convertToWebP(inputBytes, quality);

  const originalName = file.name.replace(/\.[^.]+$/, "");

  return new Response(converted, {
    headers: {
      "Content-Type": "image/webp",
      "Content-Disposition": `attachment; filename="${originalName}.webp"`,
      "X-Original-Size": String(inputBytes.byteLength),
      "X-Converted-Size": String(converted.byteLength),
    },
  });
});

export default app;
