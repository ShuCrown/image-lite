import { Hono } from "hono";
import { convertToWebP, assertSupportedFormat } from "../services/image.js";

const app = new Hono();

function uint8ArrayToBase64(bytes: Uint8Array): string {
  let binary = "";
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]!);
  }
  return btoa(binary);
}

/**
 * POST /api/preview
 *
 * Same input as /api/convert but returns a JSON payload with the converted
 * image encoded as base64, suitable for in-browser preview.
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

  const originalSize = inputBytes.byteLength;
  const convertedSize = converted.byteLength;
  const ratio = Math.round((convertedSize / originalSize) * 100);
  const convertedBase64 = uint8ArrayToBase64(converted);

  return c.json({
    originalSize,
    convertedSize,
    convertedBase64,
    ratio,
  });
});

export default app;
