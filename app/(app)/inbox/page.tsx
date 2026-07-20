export default function InboxPage() {
  return (
    <div>
      <div className="mb-5">
        <h1 className="font-display font-bold text-[25px] tracking-tight">
          Inbox
        </h1>
        <p className="text-faint text-[13.5px] mt-1">
          Auto-triaged email — feature coming soon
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
          <rect x="3" y="5" width="18" height="14" rx="2"/>
          <path d="M3 7l9 6 9-6"/>
        </svg>
        <p className="font-semibold text-ink text-[14px] mb-1">
          Email triage placeholder
        </p>
        <p className="text-[13px]">
          Auto-prioritized inbox with reply tracking will be built here
        </p>
      </div>
    </div>
  );
}
