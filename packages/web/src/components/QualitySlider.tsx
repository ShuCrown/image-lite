interface QualitySliderProps {
  value: number;
  onChange: (quality: number) => void;
}

export default function QualitySlider({ value, onChange }: QualitySliderProps) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-gray-700">质量: {value}%</label>
      <input
        type="range"
        min={1}
        max={100}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-gray-200 accent-blue-600"
      />
      <div className="mt-1 flex justify-between text-xs text-gray-400">
        <span>最小体积</span>
        <span>最高质量</span>
      </div>
    </div>
  );
}
