"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  {
    href: "/today",
    label: "Today",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <rect x="3" y="4" width="18" height="4" rx="1"/>
        <rect x="3" y="12" width="11" height="8" rx="1"/>
        <rect x="17" y="12" width="4" height="8" rx="1"/>
      </svg>
    ),
  },
  {
    href: "/inbox",
    label: "Inbox",
    badge: 4,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <rect x="3" y="5" width="18" height="14" rx="2"/>
        <path d="M3 7l9 6 9-6"/>
      </svg>
    ),
  },
  {
    href: "/insurance",
    label: "Insurance",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/>
        <path d="M9.5 12l1.8 1.8L15 10"/>
      </svg>
    ),
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside
      className="flex flex-col p-6 border-r border-[#D1D1D6]"
      style={{
        background: 'linear-gradient(180deg, #FAFAFA 0%, #F5F5F7 100%)',
        boxShadow: '2px 0 12px rgba(0,0,0,0.08)'
      }}
    >
      {/* Brand */}
      <div className="flex items-center gap-3 px-2 pb-6 border-b border-[#D1D1D6]/50">
        <div
          className="w-11 h-11 rounded-xl flex-none bg-gradient-to-br from-jade via-jade to-jade-deep grid place-items-center"
          style={{
            boxShadow: '0 4px 12px rgba(31, 92, 77, 0.3), 0 2px 4px rgba(0,0,0,0.1), inset 0 1px 0 rgba(255,255,255,0.2)'
          }}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" className="w-5 h-5">
            <path d="M12 3v18"/>
            <path d="M12 3l3.5 3.5M12 3L8.5 6.5"/>
            <circle cx="12" cy="12" r="2.4" fill="#fff" stroke="none"/>
            <path d="M12 21l3.5-3.5M12 21l-3.5-3.5"/>
          </svg>
        </div>
        <div>
          <div className="font-display font-bold text-[22px] tracking-tight leading-none bg-gradient-to-r from-[#1a1a1a] to-[#3a3a3a] bg-clip-text text-transparent">
            Dr.SongAI
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="mt-6 flex flex-col gap-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`
                group flex items-center gap-3 px-4 py-3 rounded-xl
                text-[16px] font-semibold transition-all active:scale-[0.98]
                ${isActive
                  ? "bg-jade text-white"
                  : "text-[#1C1C1E] hover:bg-black/5"
                }
              `}
              style={isActive ? {
                boxShadow: '0 2px 8px rgba(31, 92, 77, 0.4), inset 0 1px 0 rgba(255,255,255,0.15)'
              } : undefined}
            >
              {item.icon}
              <span>{item.label}</span>
              {item.badge && (
                <span className="ml-auto bg-red text-white text-[13px] font-semibold w-6 h-6 rounded-full flex items-center justify-center">
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Demo tag */}
      <div
        className="rounded-xl px-4 py-3 text-[13px] leading-relaxed border border-amber/30"
        style={{
          background: 'linear-gradient(135deg, rgba(255, 200, 87, 0.12) 0%, rgba(255, 179, 64, 0.08) 100%)',
          boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.5)'
        }}
      >
        <strong className="font-bold block text-[14px] mb-1 text-amber">
          Prototype · Synthetic data
        </strong>
        <span className="text-[#8B6914]">No real patients or PHI. Every record is fabricated for demonstration.</span>
      </div>
    </aside>
  );
}
