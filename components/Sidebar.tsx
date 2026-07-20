"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  {
    href: "/today",
    label: "Today",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px] flex-none opacity-85 group-hover:opacity-100">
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
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px] flex-none opacity-85 group-hover:opacity-100">
        <rect x="3" y="5" width="18" height="14" rx="2"/>
        <path d="M3 7l9 6 9-6"/>
      </svg>
    ),
  },
  {
    href: "/insurance",
    label: "Insurance",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px] flex-none opacity-85 group-hover:opacity-100">
        <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/>
        <path d="M9.5 12l1.8 1.8L15 10"/>
      </svg>
    ),
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="bg-jade-deep text-[#DDE7E1] flex flex-col p-[22px_16px]">
      {/* Brand */}
      <div className="flex items-center gap-[11px] px-[6px] pb-1">
        <div className="w-[34px] h-[34px] rounded-[9px] flex-none bg-gradient-to-br from-[#3C8E77] to-jade grid place-items-center relative">
          <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" className="w-5 h-5">
            <path d="M12 3v18"/>
            <path d="M12 3l3.5 3.5M12 3L8.5 6.5"/>
            <circle cx="12" cy="12" r="2.4" fill="#fff" stroke="none"/>
            <path d="M12 21l3.5-3.5M12 21l-3.5-3.5"/>
          </svg>
        </div>
        <div>
          <div className="font-display font-bold text-[19px] text-white tracking-tight leading-none">
            Dr.SongAI
          </div>
          <div className="text-[11px] text-[#8FB0A4] mt-[2px]">
            Riverbend Acupuncture
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="mt-[26px] flex flex-col gap-[2px]">
        <div className="text-[10.5px] tracking-[0.09em] uppercase text-[#6E9084] px-[10px] pb-2 font-semibold">
          Clinic
        </div>
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`
                group flex items-center gap-[11px] px-[11px] py-[9px] rounded-[9px]
                text-[13.5px] font-medium transition-all
                ${isActive
                  ? "bg-jade text-white"
                  : "text-[#B9CDC4] hover:bg-white/[0.06] hover:text-[#EAF2EE]"
                }
              `}
            >
              {item.icon}
              <span>{item.label}</span>
              {item.badge && (
                <span className="ml-auto bg-amber text-white text-[11px] font-semibold px-[7px] py-[1px] rounded-[20px] font-mono">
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
      <div className="border border-dashed border-[#4C7266] rounded-[10px] px-3 py-[11px] text-[11.5px] text-[#9BBAAE] leading-snug">
        <strong className="text-[#CFE0D8] font-semibold block text-[12px] mb-[2px]">
          Prototype · Synthetic data
        </strong>
        No real patients or PHI. Every record below is fabricated for demonstration.
      </div>
    </aside>
  );
}
