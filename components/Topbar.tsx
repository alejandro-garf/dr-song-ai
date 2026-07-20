export default function Topbar() {
  const today = new Date();
  const dateOptions: Intl.DateTimeFormatOptions = {
    weekday: "long",
    month: "long",
    day: "numeric"
  };
  const formattedDate = today.toLocaleDateString("en-US", dateOptions);

  return (
    <div className="sticky top-0 z-20 bg-paper/[0.86] backdrop-blur-[8px] border-b border-line px-[30px] py-[15px] flex items-center gap-[18px]">
      {/* Date */}
      <div className="font-display font-semibold text-[16px] tracking-tight">
        Today <span className="text-faint font-normal ml-2 font-sans">{formattedDate}</span>
      </div>

      {/* Search */}
      <div className="ml-auto relative">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          className="absolute left-[11px] top-[9px] w-4 h-4 text-faint"
        >
          <circle cx="11" cy="11" r="7"/>
          <path d="M21 21l-4-4"/>
        </svg>
        <input
          type="text"
          placeholder="Search patients, claims…"
          className="w-[230px] px-3 py-2 pl-[34px] border border-line rounded-[9px] bg-surface text-[13px] text-ink outline-none transition-all focus:border-jade focus:shadow-[0_0_0_3px] focus:shadow-jade-soft"
        />
      </div>

      {/* Provider */}
      <div className="flex items-center gap-[9px]">
        <div className="w-[33px] h-[33px] rounded-full bg-jade text-white grid place-items-center font-semibold text-[13px]">
          DL
        </div>
        <div>
          <div className="text-[13px] font-semibold leading-tight">
            Dr. Diane Lau
          </div>
          <div className="text-[11.5px] text-faint">
            L.Ac. · Owner
          </div>
        </div>
      </div>
    </div>
  );
}
