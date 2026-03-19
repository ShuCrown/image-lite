import { useDropzone } from "react-dropzone";

const ACCEPTED_TYPES: Record<string, string[]> = {
  "image/png": [".png"],
  "image/jpeg": [".jpg", ".jpeg"],
  "image/gif": [".gif"],
  "image/bmp": [".bmp"],
  "image/webp": [".webp"],
};

const MAX_SIZE = 10 * 1024 * 1024; // 10MB

interface UploadZoneProps {
  onFiles: (files: File[]) => void;
  disabled?: boolean;
}

export default function UploadZone({ onFiles, disabled }: UploadZoneProps) {
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: ACCEPTED_TYPES,
    maxSize: MAX_SIZE,
    multiple: true,
    disabled,
    onDrop: (accepted) => {
      if (accepted.length > 0) onFiles(accepted);
    },
  });

  return (
    <div
      {...getRootProps()}
      className={`cursor-pointer rounded-xl border-2 border-dashed p-12 text-center transition-colors ${
        isDragActive
          ? "border-blue-400 bg-blue-50"
          : "border-gray-300 bg-white hover:border-blue-300 hover:bg-gray-50"
      } ${disabled ? "cursor-not-allowed opacity-50" : ""}`}
    >
      <input {...getInputProps()} />
      <div className="text-4xl">📁</div>
      <p className="mt-4 text-lg font-medium text-gray-700">
        {isDragActive ? "松开以上传文件" : "拖拽图片到此处，或点击选择文件"}
      </p>
      <p className="mt-2 text-sm text-gray-400">支持 PNG、JPG、GIF、BMP、WebP，单文件最大 10MB</p>
    </div>
  );
}
