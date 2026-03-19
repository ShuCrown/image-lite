interface BatchDownloadButtonProps {
  fileCount: number;
  format: string;
  quality: number;
  files: File[];
  disabled?: boolean;
}

export default function BatchDownloadButton({
  fileCount,
  format,
  quality,
  files,
  disabled,
}: BatchDownloadButtonProps) {
  const handleBatchDownload = async () => {
    const { batchConvert } = await import("../lib/api");
    try {
      const blob = await batchConvert(files, format, quality);
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "converted-images.zip";
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Batch download failed:", err);
    }
  };

  if (fileCount < 2) return null;

  return (
    <button
      type="button"
      onClick={handleBatchDownload}
      disabled={disabled}
      className="rounded-lg bg-green-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
    >
      批量下载 ZIP（{fileCount} 张）
    </button>
  );
}
