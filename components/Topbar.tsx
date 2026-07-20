export default function Topbar() {
  const today = new Date();
  const dateOptions: Intl.DateTimeFormatOptions = {
    weekday: "long",
    month: "long",
    day: "numeric"
  };
  const formattedDate = today.toLocaleDateString("en-US", dateOptions);

  return (
    <div
      className="sticky top-0 z-20 px-6 py-4 flex items-center gap-5 border-b border-[#D1D1D6]/50"
      style={{
        background: 'rgba(255, 255, 255, 0.8)',
        backdropFilter: 'blur(40px) saturate(180%)',
        WebkitBackdropFilter: 'blur(40px) saturate(180%)',
        boxShadow: '0 1px 0 rgba(255,255,255,0.8), 0 1px 5px rgba(0,0,0,0.06)'
      }}
    >
      {/* Date */}
      <div className="font-display font-semibold text-[17px] tracking-tight text-ios-label">
        Today <span className="text-ios-tertiary font-normal ml-2 font-sans">{formattedDate}</span>
      </div>

      {/* Search */}
      <div className="ml-auto relative">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          className="absolute left-3 top-[10px] w-4 h-4 text-ios-tertiary"
        >
          <circle cx="11" cy="11" r="7"/>
          <path d="M21 21l-4-4"/>
        </svg>
        <input
          type="text"
          placeholder="Search patients, claims…"
          className="w-[240px] px-3 py-2 pl-9 border ios-hairline border-ios-separator rounded-ios-xs bg-ios-card text-[15px] text-ios-label placeholder:text-ios-tertiary outline-none transition-all focus:border-jade focus:ring-2 focus:ring-jade/20"
        />
      </div>

      {/* Provider */}
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-jade text-white grid place-items-center font-semibold text-[14px]">
          DL
        </div>
        <div>
          <div className="text-[15px] font-semibold leading-tight text-ios-label">
            Dr. Diane Lau
          </div>
          <div className="text-[13px] text-ios-tertiary">
            L.Ac. · Owner
          </div>
        </div>
      </div>
    </div>
  );
}
