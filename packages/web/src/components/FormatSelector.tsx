interface FormatSelectorProps {
  value: string;
  onChange: (format: string) => void;
}

export default function FormatSelector({ value, onChange }: FormatSelectorProps) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-gray-700">输出格式</label>
      <div className="flex gap-3">
        <button
          type="button"
          onClick={() => onChange("webp")}
          className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
            value === "webp"
              ? "bg-blue-600 text-white"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          WebP
        </button>
        <button
          type="button"
          disabled
          className="cursor-not-allowed rounded-lg bg-gray-100 px-4 py-2 text-sm font-medium text-gray-400"
          title="即将支持"
        >
          AVIF（即将支持）
        </button>
      </div>
    </div>
  );
}
