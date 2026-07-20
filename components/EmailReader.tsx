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
      <div
        className="bg-white rounded-2xl sticky top-[90px] border border-black/5"
        style={{
          boxShadow: '0 12px 32px rgba(0,0,0,0.12), 0 4px 8px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.9)'
        }}
      >
        <div className="px-6 py-16 text-center text-[#8E8E93]">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            className="w-10 h-10 text-ios-separator mx-auto mb-3 block"
          >
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="M3 7l9 6 9-6" />
          </svg>
          <div className="text-[14px]">Select an email to read and triage.</div>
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
    <div
      className="bg-white rounded-2xl sticky top-[90px] overflow-hidden border border-black/5"
      style={{
        boxShadow: '0 12px 32px rgba(0,0,0,0.15), 0 4px 8px rgba(0,0,0,0.1), inset 0 1px 0 rgba(255,255,255,0.9)'
      }}
    >
      {/* Header */}
      <div className="px-6 py-5 border-b border-black/5 bg-gradient-to-b from-white via-white to-gray-50/30">
        <h2 className="font-display font-bold text-[20px] tracking-tight leading-tight text-[#1C1C1E]">
          {email.subj}
        </h2>
        <div className="text-[14px] text-ios-secondary mt-2">
          From <strong>{email.from}</strong> · {email.time}
        </div>
        <div className="flex gap-1.5 mt-3 flex-wrap">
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
      <div className="mx-5 mt-4 bg-jade-tint border ios-hairline border-jade/20 rounded-ios-xs px-4 py-3">
        <div className="text-[11px] tracking-[0.06em] uppercase text-jade font-semibold flex items-center gap-2 mb-1.5">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="w-3.5 h-3.5"
          >
            <path d="M12 3l1.9 4.5L18.5 9l-4.6 1.5L12 15l-1.9-4.5L5.5 9l4.6-1.5z" />
          </svg>
          Triage summary
        </div>
        <p className="text-[14px] text-[#3d514a] leading-relaxed">{email.ai}</p>
      </div>

      {/* Body */}
      <div className="px-5 py-4 text-[15px] text-ios-label leading-relaxed">
        {email.body}
      </div>

      {/* Actions */}
      <div className="px-5 py-4 border-t ios-hairline border-ios-separator flex flex-col gap-3">
        <div className="flex gap-2 flex-wrap">
          <button
            onClick={() => toggleStatus("done")}
            className={`
              px-4 py-2 rounded-ios-xs text-[14px] font-semibold border ios-hairline transition-all
              flex items-center gap-2 active:scale-press
              ${
                email.status === "done"
                  ? "bg-jade border-jade text-white"
                  : "bg-ios-card border-ios-separator text-ios-label hover:border-jade hover:text-jade"
              }
            `}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="w-4 h-4">
              <path d="M20 6 9 17l-5-5" />
            </svg>
            Mark replied
          </button>

          <button
            onClick={() => toggleStatus("follow")}
            className={`
              px-4 py-2 rounded-ios-xs text-[14px] font-semibold border ios-hairline transition-all
              flex items-center gap-2 active:scale-press
              ${
                email.status === "follow"
                  ? "bg-amber border-amber text-white"
                  : "bg-ios-card border-ios-separator text-ios-label hover:border-jade hover:text-jade"
              }
            `}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="w-4 h-4">
              <path d="M3 3v5h5M3 8a9 9 0 1 0 3-6" />
            </svg>
            Flag follow-up
          </button>

          <button
            onClick={toggleReminder}
            className="px-4 py-2 rounded-ios-xs text-[14px] font-semibold border ios-hairline border-ios-separator bg-ios-card text-ios-label hover:border-jade hover:text-jade transition-all flex items-center gap-2 active:scale-press"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="w-4 h-4">
              <circle cx="12" cy="13" r="8" />
              <path d="M12 9v4l2 2" />
            </svg>
            Set reminder
          </button>
        </div>

        {email.reminder && (
          <div className="text-[13px] text-amber flex items-center gap-2 mt-1">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="w-3.5 h-3.5">
              <circle cx="12" cy="13" r="8" />
              <path d="M12 9v4l2 2M12 2h0" />
            </svg>
            {email.reminder}
          </div>
        )}

        <div className="mt-2">
          <label className="text-[11px] tracking-[0.06em] uppercase text-ios-tertiary font-semibold">
            Note / plan to respond
          </label>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="e.g. Reply Monday after pulling the updated outcome form…"
            className="w-full mt-2 border ios-hairline border-ios-separator rounded-ios-xs px-3 py-2.5 font-sans text-[15px] resize-vertical min-h-[64px] outline-none text-ios-label bg-ios-bg placeholder:text-ios-tertiary transition-all focus:border-jade focus:ring-2 focus:ring-jade/20"
          />
        </div>
      </div>
    </div>
  );
}
