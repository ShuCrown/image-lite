import { useState, useCallback } from "react";
import { convertSingle, previewConversion, type PreviewResult } from "../lib/api";

export interface ConversionFile {
  id: string;
  file: File;
  preview?: PreviewResult;
  downloadUrl?: string;
  status: "pending" | "converting" | "done" | "error";
  error?: string;
  originalUrl: string;
}

export function useImageConversion() {
  const [files, setFiles] = useState<ConversionFile[]>([]);
  const [format, setFormat] = useState("webp");
  const [quality, setQuality] = useState(80);
  const [isConverting, setIsConverting] = useState(false);

  const addFiles = useCallback((newFiles: File[]) => {
    const entries: ConversionFile[] = newFiles.map((file) => ({
      id: crypto.randomUUID(),
      file,
      status: "pending" as const,
      originalUrl: URL.createObjectURL(file),
    }));
    setFiles((prev) => [...prev, ...entries]);
  }, []);

  const removeFile = useCallback((id: string) => {
    setFiles((prev) => {
      const file = prev.find((f) => f.id === id);
      if (file) {
        URL.revokeObjectURL(file.originalUrl);
        if (file.downloadUrl) URL.revokeObjectURL(file.downloadUrl);
      }
      return prev.filter((f) => f.id !== id);
    });
  }, []);

  const clearAll = useCallback(() => {
    setFiles((prev) => {
      for (const f of prev) {
        URL.revokeObjectURL(f.originalUrl);
        if (f.downloadUrl) URL.revokeObjectURL(f.downloadUrl);
      }
      return [];
    });
  }, []);

  const convertAll = useCallback(async () => {
    setIsConverting(true);

    setFiles((prev) =>
      prev.map((f) => (f.status !== "done" ? { ...f, status: "converting" as const } : f)),
    );

    const currentFiles = files.filter((f) => f.status !== "done");

    for (const entry of currentFiles) {
      try {
        const [result, preview] = await Promise.all([
          convertSingle(entry.file, format, quality),
          previewConversion(entry.file, format, quality),
        ]);

        const downloadUrl = URL.createObjectURL(result.blob);

        setFiles((prev) =>
          prev.map((f) =>
            f.id === entry.id ? { ...f, status: "done" as const, preview, downloadUrl } : f,
          ),
        );
      } catch (err) {
        setFiles((prev) =>
          prev.map((f) =>
            f.id === entry.id
              ? {
                  ...f,
                  status: "error" as const,
                  error: err instanceof Error ? err.message : "Conversion failed",
                }
              : f,
          ),
        );
      }
    }

    setIsConverting(false);
  }, [files, format, quality]);

  return {
    files,
    format,
    setFormat,
    quality,
    setQuality,
    addFiles,
    removeFile,
    clearAll,
    convertAll,
    isConverting,
  };
}
