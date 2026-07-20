interface SegmentedControlProps {
  options: { value: string; label: string }[];
  value: string;
  onChange: (value: string) => void;
}

export default function SegmentedControl({
  options,
  value,
  onChange,
}: SegmentedControlProps) {
  return (
    <div className="inline-flex bg-[#E5E5EA] rounded-ios-xs p-[2px]">
      {options.map((option) => (
        <button
          key={option.value}
          onClick={() => onChange(option.value)}
          className={`
            px-4 py-1.5 rounded-[7px] text-[14px] font-medium transition-all active:scale-press
            ${
              value === option.value
                ? "bg-white text-ios-label shadow-ios"
                : "text-ios-secondary hover:text-ios-label"
            }
          `}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
