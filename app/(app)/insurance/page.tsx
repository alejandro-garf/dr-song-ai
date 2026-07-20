export default function InsurancePage() {
  return (
    <div>
      <div className="mb-5">
        <h1 className="font-display font-bold text-[25px] tracking-tight">
          Insurance assistant
        </h1>
        <p className="text-faint text-[13.5px] mt-1">
          Decision support chat — feature coming soon
        </p>
      </div>

      <div className="bg-surface border border-line rounded-sm p-12 text-center text-muted">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          className="w-12 h-12 mx-auto mb-4 text-line"
        >
          <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/>
          <path d="M9.5 12l1.8 1.8L15 10"/>
        </svg>
        <p className="font-semibold text-ink text-[14px] mb-1">
          Insurance assistant placeholder
        </p>
        <p className="text-[13px]">
          Coverage questions with cited sources will be built here
        </p>
      </div>
    </div>
  );
}
