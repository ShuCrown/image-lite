import type { ConversionFile } from "../hooks/useImageConversion";

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

interface ResultCardProps {
  item: ConversionFile;
  onRemove: () => void;
  onPreview: () => void;
}

export default function ResultCard({ item, onRemove, onPreview }: ResultCardProps) {
  const isConverting = item.status === "converting";
  const isDone = item.status === "done";
  const isError = item.status === "error";

  return (
    <div className="flex items-center gap-4 rounded-lg border border-gray-200 bg-white p-4">
      <img
        src={item.originalUrl}
        alt={item.file.name}
        className="h-16 w-16 flex-shrink-0 rounded-md object-cover"
      />

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-gray-800">{item.file.name}</p>
        <p className="text-xs text-gray-400">{formatSize(item.file.size)}</p>

        {isConverting && <p className="mt-1 text-xs text-blue-500">转换中...</p>}

        {isDone && item.preview && (
          <div className="mt-1 flex items-center gap-2 text-xs">
            <span className="text-gray-500">
              {formatSize(item.preview.originalSize)} → {formatSize(item.preview.convertedSize)}
            </span>
            <span
              className={`font-medium ${
                item.preview.ratio < 100 ? "text-green-600" : "text-red-500"
              }`}
            >
              {item.preview.ratio < 100
                ? `-${100 - item.preview.ratio}%`
                : `+${item.preview.ratio - 100}%`}
            </span>
          </div>
        )}

        {isError && <p className="mt-1 text-xs text-red-500">{item.error}</p>}
      </div>

      <div className="flex flex-shrink-0 gap-2">
        {isDone && (
          <>
            <button
              type="button"
              onClick={onPreview}
              className="rounded-md bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-200"
            >
              对比
            </button>
            <a
              href={item.downloadUrl}
              download={item.file.name.replace(/\.[^.]+$/, ".webp")}
              className="rounded-md bg-blue-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-700"
            >
              下载
            </a>
          </>
        )}
        <button
          type="button"
          onClick={onRemove}
          className="rounded-md px-2 py-1.5 text-xs text-gray-400 hover:bg-red-50 hover:text-red-500"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
