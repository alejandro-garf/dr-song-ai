"use client";

import { emails, type Email, type EmailCategory } from "@/lib/data";

interface EmailListProps {
  onSelectEmail: (email: Email) => void;
  selectedEmailId: string | null;
  filter: "all" | EmailCategory | "needs";
}

function PriorityBar({ prio }: { prio: Email["prio"] }) {
  const colors = {
    high: "bg-amber",
    med: "bg-blue",
    low: "bg-ios-separator",
  };

  return <div className={`w-1 rounded-full flex-none self-stretch ${colors[prio]}`} />;
}

function CategoryChip({ cat }: { cat: EmailCategory }) {
  const colors = {
    Insurance: "bg-blue-soft text-blue",
    Billing: "bg-amber-soft text-amber",
    Informational: "bg-[#EFF1EF] text-muted",
  };

  return (
    <span className={`text-[11px] font-semibold px-2 py-[2px] rounded-[20px] ${colors[cat]}`}>
      {cat}
    </span>
  );
}

function StatusChip({ status }: { status: Email["status"] }) {
  if (status === "done") {
    return <span className="text-[11px] font-semibold px-2 py-[2px] rounded-[20px] bg-jade-soft text-jade">Replied</span>;
  }
  if (status === "follow") {
    return <span className="text-[11px] font-semibold px-2 py-[2px] rounded-[20px] bg-amber-soft text-amber">Follow-up</span>;
  }
  return <span className="text-[11px] font-semibold px-2 py-[2px] rounded-[20px] bg-red-soft text-red">Needs reply</span>;
}

export default function EmailList({ onSelectEmail, selectedEmailId, filter }: EmailListProps) {
  // Filter emails
  let filtered = emails;
  if (filter === "needs") {
    filtered = emails.filter((e) => e.status === "needs");
  } else if (filter !== "all") {
    filtered = emails.filter((e) => e.cat === filter);
  }

  // Sort: high priority first
  const sorted = [...filtered].sort((a, b) => {
    const prioOrder = { high: 0, med: 1, low: 2 };
    return prioOrder[a.prio] - prioOrder[b.prio];
  });

  return (
    <div
      className="bg-ios-card border ios-hairline border-ios-separator rounded-ios overflow-hidden"
      style={{
        boxShadow: '0 2px 10px rgba(0,0,0,0.08), 0 1px 3px rgba(0,0,0,0.06), inset 0 0 0 0.5px rgba(255,255,255,0.5)'
      }}
    >
      <div className="flex flex-col">
        {sorted.map((email) => (
          <button
            key={email.id}
            onClick={() => onSelectEmail(email)}
            className={`
              flex gap-3 px-5 py-3.5 border-b ios-hairline border-ios-separator last:border-b-0
              transition-all text-left relative items-start active:scale-press
              hover:bg-ios-fill
              ${selectedEmailId === email.id ? "bg-jade/5" : ""}
            `}
          >
            {selectedEmailId === email.id && (
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-jade" />
            )}

            <PriorityBar prio={email.prio} />

            <div className="flex-1 min-w-0">
              <div className="flex justify-between gap-3 items-baseline mb-1">
                <div className={`font-semibold text-[15px] text-ios-label ${email.unread ? "font-bold" : ""}`}>
                  {email.from}
                </div>
                <div className="text-[13px] text-ios-tertiary whitespace-nowrap font-mono">
                  {email.time}
                </div>
              </div>

              <div className={`text-[14px] text-ios-label mb-1 ${email.unread ? "font-semibold" : ""}`}>
                {email.subj}
              </div>

              <div className="text-[13px] text-ios-secondary whitespace-nowrap overflow-hidden text-ellipsis">
                {email.snip}
              </div>

              <div className="flex gap-1.5 mt-2 flex-wrap">
                {email.prio === "high" && (
                  <span className="text-[11px] font-semibold px-2 py-[2px] rounded-[20px] bg-amber-soft text-amber">
                    High
                  </span>
                )}
                <CategoryChip cat={email.cat} />
                <StatusChip status={email.status} />
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
