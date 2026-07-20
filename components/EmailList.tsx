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
    low: "bg-line",
  };

  return <div className={`w-[3px] rounded-[3px] flex-none self-stretch ${colors[prio]}`} />;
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
    <div className="bg-surface border border-line rounded shadow">
      <div className="flex flex-col">
        {sorted.map((email) => (
          <button
            key={email.id}
            onClick={() => onSelectEmail(email)}
            className={`
              flex gap-3 px-4 py-[13px] border-b border-line-soft last:border-b-0
              transition-all text-left relative items-start
              hover:bg-jade-tint
              ${selectedEmailId === email.id ? "bg-jade-soft" : ""}
            `}
          >
            {selectedEmailId === email.id && (
              <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-jade" />
            )}

            <PriorityBar prio={email.prio} />

            <div className="flex-1 min-w-0">
              <div className="flex justify-between gap-[10px] items-baseline mb-[2px]">
                <div className={`font-semibold text-[13.5px] ${email.unread ? "font-bold" : ""}`}>
                  {email.from}
                </div>
                <div className="text-[11.5px] text-faint whitespace-nowrap font-mono">
                  {email.time}
                </div>
              </div>

              <div className={`text-[13px] mb-[3px] ${email.unread ? "font-semibold" : ""}`}>
                {email.subj}
              </div>

              <div className="text-[12px] text-muted whitespace-nowrap overflow-hidden text-ellipsis">
                {email.snip}
              </div>

              <div className="flex gap-[5px] mt-[7px] flex-wrap">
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
