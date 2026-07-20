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
      className="bg-ios-card border-r ios-hairline border-ios-separator flex flex-col p-6"
      style={{
        boxShadow: 'inset -1px 0 0 rgba(0,0,0,0.04), 4px 0 16px rgba(0,0,0,0.04)'
      }}
    >
      {/* Brand */}
      <div className="flex items-center gap-3 px-2 pb-6 border-b ios-hairline border-ios-separator">
        <div className="w-10 h-10 rounded-ios-xs flex-none bg-gradient-to-br from-jade to-jade-deep grid place-items-center shadow-[0_2px_8px_rgba(0,0,0,0.12)]">
          <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" className="w-5 h-5">
            <path d="M12 3v18"/>
            <path d="M12 3l3.5 3.5M12 3L8.5 6.5"/>
            <circle cx="12" cy="12" r="2.4" fill="#fff" stroke="none"/>
            <path d="M12 21l3.5-3.5M12 21l-3.5-3.5"/>
          </svg>
        </div>
        <div>
          <div className="font-display font-bold text-[20px] text-ios-label tracking-tight leading-none">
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
                group flex items-center gap-3 px-4 py-3 rounded-ios-sm
                text-[17px] font-medium transition-all active:scale-press
                ${isActive
                  ? "bg-jade/10 text-jade shadow-sm"
                  : "text-ios-label hover:bg-ios-fill"
                }
              `}
              style={isActive ? {
                boxShadow: 'inset 0 1px 2px rgba(31, 92, 77, 0.08), 0 1px 2px rgba(31, 92, 77, 0.06)'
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
      <div className="bg-amber/10 border border-amber/20 rounded-ios-sm px-4 py-3 text-[13px] text-amber leading-relaxed">
        <strong className="font-semibold block text-[14px] mb-1">
          Prototype · Synthetic data
        </strong>
        No real patients or PHI. Every record is fabricated for demonstration.
      </div>
    </aside>
  );
}
