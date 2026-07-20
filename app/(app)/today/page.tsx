export default function TodayPage() {
  return (
    <div>
      <div className="mb-5">
        <h1 className="font-display font-bold text-[25px] tracking-tight">
          Today at a glance
        </h1>
        <p className="text-faint text-[13.5px] mt-1">
          Dashboard view — feature coming soon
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
          <rect x="3" y="4" width="18" height="4" rx="1"/>
          <rect x="3" y="12" width="11" height="8" rx="1"/>
          <rect x="17" y="12" width="4" height="8" rx="1"/>
        </svg>
        <p className="font-semibold text-ink text-[14px] mb-1">
          Today&apos;s schedule placeholder
        </p>
        <p className="text-[13px]">
          Patient schedule and detail panel will be built here
        </p>
      </div>
    </div>
  );
}
