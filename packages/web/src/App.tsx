import { useState } from "react";
import Layout from "./components/Layout";
import UploadZone from "./components/UploadZone";
import FormatSelector from "./components/FormatSelector";
import QualitySlider from "./components/QualitySlider";
import ResultCard from "./components/ResultCard";
import ComparisonSlider from "./components/ComparisonSlider";
import BatchDownloadButton from "./components/BatchDownloadButton";
import { useImageConversion } from "./hooks/useImageConversion";

function App() {
  const {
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
  } = useImageConversion();

  const [comparingId, setComparingId] = useState<string | null>(null);
  const comparingItem = files.find((f) => f.id === comparingId);

  const doneFiles = files.filter((f) => f.status === "done");
  const hasPending = files.some((f) => f.status === "pending");

  return (
    <Layout>
      <div className="space-y-6">
        <UploadZone onFiles={addFiles} disabled={isConverting} />

        {files.length > 0 && (
          <>
            <div className="flex flex-wrap items-end gap-6 rounded-xl border border-gray-200 bg-white p-6">
              <FormatSelector value={format} onChange={setFormat} />
              <div className="flex-1">
                <QualitySlider value={quality} onChange={setQuality} />
              </div>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={convertAll}
                  disabled={isConverting || !hasPending}
                  className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isConverting ? "转换中..." : "开始转换"}
                </button>
                <button
                  type="button"
                  onClick={clearAll}
                  disabled={isConverting}
                  className="rounded-lg bg-gray-100 px-4 py-2.5 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-200 disabled:opacity-50"
                >
                  清空
                </button>
              </div>
            </div>

            <div className="space-y-3">
              {files.map((item) => (
                <ResultCard
                  key={item.id}
                  item={item}
                  onRemove={() => removeFile(item.id)}
                  onPreview={() => setComparingId(item.id)}
                />
              ))}
            </div>

            {doneFiles.length >= 2 && (
              <div className="flex justify-center">
                <BatchDownloadButton
                  fileCount={doneFiles.length}
                  format={format}
                  quality={quality}
                  files={doneFiles.map((f) => f.file)}
                />
              </div>
            )}
          </>
        )}
      </div>

      {comparingItem?.preview && (
        <ComparisonSlider
          originalUrl={comparingItem.originalUrl}
          convertedBase64={comparingItem.preview.convertedBase64}
          onClose={() => setComparingId(null)}
        />
      )}
    </Layout>
  );
}

export default App;
