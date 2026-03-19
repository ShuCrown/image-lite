import { Hono } from "hono";
import JSZip from "jszip";
import { convertToWebP, assertSupportedFormat } from "../services/image.js";

const app = new Hono();

/**
 * POST /api/batch
 *
 * Accepts multipart form data with:
 *   - files[]:  multiple image files
 *   - format:   target format (currently only "webp")
 *   - quality:  1–100 (default 80)
 *
 * Returns a ZIP archive containing all converted images.
 */
app.post("/", async (c) => {
  const formData = await c.req.formData();

  const format = (formData.get("format") as string | null) ?? "webp";
  const quality = Number(formData.get("quality") ?? 80);

  try {
    assertSupportedFormat(format);
  } catch {
    return c.json({ error: "AVIF format is not currently supported" }, 501);
  }

  const files = (formData.getAll("files[]") as unknown as (File | string)[]).filter(
    (entry): entry is File => typeof entry !== "string",
  );

  if (files.length === 0) {
    return c.json({ error: "No files provided" }, 400);
  }

  const zip = new JSZip();

  for (const file of files) {
    const inputBytes = new Uint8Array(await file.arrayBuffer());
    const converted = convertToWebP(inputBytes, quality);
    const outputName = file.name.replace(/\.[^.]+$/, "") + ".webp";
    zip.file(outputName, converted);
  }

  const zipBlob = await zip.generateAsync({ type: "uint8array" });

  return new Response(zipBlob, {
    headers: {
      "Content-Type": "application/zip",
      "Content-Disposition": 'attachment; filename="converted-images.zip"',
    },
  });
});

export default app;
