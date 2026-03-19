const API_BASE = "/api";

export interface PreviewResult {
  originalSize: number;
  convertedSize: number;
  convertedBase64: string;
  ratio: number;
}

export async function convertSingle(
  file: File,
  format: string,
  quality: number,
): Promise<{ blob: Blob; originalSize: number; convertedSize: number }> {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("format", format);
  formData.append("quality", String(quality));

  const res = await fetch(`${API_BASE}/convert`, {
    method: "POST",
    body: formData,
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: "Conversion failed" }));
    throw new Error((err as { error: string }).error);
  }

  const blob = await res.blob();
  const originalSize = Number(res.headers.get("X-Original-Size") ?? file.size);
  const convertedSize = Number(res.headers.get("X-Converted-Size") ?? blob.size);

  return { blob, originalSize, convertedSize };
}

export async function previewConversion(
  file: File,
  format: string,
  quality: number,
): Promise<PreviewResult> {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("format", format);
  formData.append("quality", String(quality));

  const res = await fetch(`${API_BASE}/preview`, {
    method: "POST",
    body: formData,
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: "Preview failed" }));
    throw new Error((err as { error: string }).error);
  }

  return res.json() as Promise<PreviewResult>;
}

export async function batchConvert(files: File[], format: string, quality: number): Promise<Blob> {
  const formData = new FormData();
  for (const file of files) {
    formData.append("files[]", file);
  }
  formData.append("format", format);
  formData.append("quality", String(quality));

  const res = await fetch(`${API_BASE}/batch`, {
    method: "POST",
    body: formData,
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: "Batch conversion failed" }));
    throw new Error((err as { error: string }).error);
  }

  return res.blob();
}
