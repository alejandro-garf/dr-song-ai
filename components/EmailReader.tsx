"use client";

import { useState } from "react";
import type { Email, EmailCategory } from "@/lib/data";

interface EmailReaderProps {
  email: Email | null;
  onUpdateEmail: (email: Email) => void;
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

export default function EmailReader({ email, onUpdateEmail }: EmailReaderProps) {
  const [note, setNote] = useState("");

  if (!email) {
    return (
      <div className="bg-surface border border-line rounded shadow sticky top-[82px]">
        <div className="px-[26px] py-[60px] text-center text-faint">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            className="w-[38px] h-[38px] text-line mx-auto mb-3 block"
          >
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="M3 7l9 6 9-6" />
          </svg>
          <div className="text-[13px]">Select an email to read and triage.</div>
        </div>
      </div>
    );
  }

  const prioLabel = {
    high: "High priority",
    med: "Medium",
    low: "Low",
  };

  const toggleStatus = (newStatus: Email["status"]) => {
    onUpdateEmail({
      ...email,
      status: email.status === newStatus ? "needs" : newStatus,
    });
  };

  const toggleReminder = () => {
    onUpdateEmail({
      ...email,
      reminder: email.reminder ? undefined : "Reminder set · tomorrow 9:00a",
    });
  };

  return (
    <div className="bg-surface border border-line rounded shadow sticky top-[82px]">
      {/* Header */}
      <div className="px-[18px] py-[18px] border-b border-line-soft">
        <h2 className="font-display font-bold text-[18px] tracking-tight leading-tight">
          {email.subj}
        </h2>
        <div className="text-[12.5px] text-muted mt-[6px]">
          From <strong>{email.from}</strong> · {email.time}
        </div>
        <div className="flex gap-[6px] mt-3 flex-wrap">
          {email.prio === "high" && (
            <span className="text-[11px] font-semibold px-2 py-[2px] rounded-[20px] bg-amber-soft text-amber">
              High priority
            </span>
          )}
          <CategoryChip cat={email.cat} />
          <StatusChip status={email.status} />
        </div>
      </div>

      {/* AI Triage */}
      <div className="mx-[18px] mt-[14px] bg-jade-tint border border-jade-soft rounded-[10px] px-[14px] py-3">
        <div className="text-[10.5px] tracking-[0.06em] uppercase text-jade font-semibold flex items-center gap-[6px] mb-[5px]">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="w-[13px] h-[13px]"
          >
            <path d="M12 3l1.9 4.5L18.5 9l-4.6 1.5L12 15l-1.9-4.5L5.5 9l4.6-1.5z" />
          </svg>
          Triage summary
        </div>
        <p className="text-[12.5px] text-[#3d514a] leading-relaxed">{email.ai}</p>
      </div>

      {/* Body */}
      <div className="px-[18px] py-4 text-[13.5px] text-[#2c3831] leading-relaxed">
        {email.body}
      </div>

      {/* Actions */}
      <div className="px-[18px] py-[14px] border-t border-line-soft flex flex-col gap-3">
        <div className="flex gap-2 flex-wrap">
          <button
            onClick={() => toggleStatus("done")}
            className={`
              px-[13px] py-2 rounded-[9px] text-[12.5px] font-semibold border transition-all
              flex items-center gap-[6px]
              ${
                email.status === "done"
                  ? "bg-jade border-jade text-white"
                  : "bg-surface border-line text-ink hover:border-jade hover:text-jade"
              }
            `}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="w-[15px] h-[15px]">
              <path d="M20 6 9 17l-5-5" />
            </svg>
            Mark replied
          </button>

          <button
            onClick={() => toggleStatus("follow")}
            className={`
              px-[13px] py-2 rounded-[9px] text-[12.5px] font-semibold border transition-all
              flex items-center gap-[6px]
              ${
                email.status === "follow"
                  ? "bg-amber border-amber text-white"
                  : "bg-surface border-line text-ink hover:border-jade hover:text-jade"
              }
            `}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="w-[15px] h-[15px]">
              <path d="M3 3v5h5M3 8a9 9 0 1 0 3-6" />
            </svg>
            Flag follow-up
          </button>

          <button
            onClick={toggleReminder}
            className="px-[13px] py-2 rounded-[9px] text-[12.5px] font-semibold border border-line bg-surface text-ink hover:border-jade hover:text-jade transition-all flex items-center gap-[6px]"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="w-[15px] h-[15px]">
              <circle cx="12" cy="13" r="8" />
              <path d="M12 9v4l2 2" />
            </svg>
            Set reminder
          </button>
        </div>

        {email.reminder && (
          <div className="text-[11.5px] text-amber flex items-center gap-[5px] mt-1">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="w-3 h-3">
              <circle cx="12" cy="13" r="8" />
              <path d="M12 9v4l2 2M12 2h0" />
            </svg>
            {email.reminder}
          </div>
        )}

        <div className="mt-2">
          <label className="text-[11px] tracking-[0.05em] uppercase text-faint font-semibold">
            Note / plan to respond
          </label>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="e.g. Reply Monday after pulling the updated outcome form…"
            className="w-full mt-[6px] border border-line rounded-[9px] px-[11px] py-[9px] font-sans text-[13px] resize-vertical min-h-[58px] outline-none text-ink bg-paper transition-all focus:border-jade focus:shadow-[0_0_0_3px] focus:shadow-jade-soft"
          />
        </div>
      </div>
    </div>
  );
}
