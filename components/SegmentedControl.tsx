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
    <div className="inline-flex bg-[#E5E5EA] rounded-[9px] p-[2px]">
      {options.map((option) => (
        <button
          key={option.value}
          onClick={() => onChange(option.value)}
          className={`
            px-4 py-[6px] rounded-[7px] text-[13px] font-medium transition-all
            ${
              value === option.value
                ? "bg-white text-ink shadow-sm"
                : "text-muted hover:text-ink"
            }
          `}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
