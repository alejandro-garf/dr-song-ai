"use client";

import { useState } from "react";
import { emails, type Email, type EmailCategory } from "@/lib/data";
import EmailList from "@/components/EmailList";
import EmailReader from "@/components/EmailReader";

type FilterType = "all" | EmailCategory | "needs";

export default function InboxPage() {
  const [selectedEmail, setSelectedEmail] = useState<Email | null>(null);
  const [filter, setFilter] = useState<FilterType>("all");
  const [emailData, setEmailData] = useState<Email[]>(emails);

  const handleUpdateEmail = (updatedEmail: Email) => {
    setEmailData((prev) =>
      prev.map((e) => (e.id === updatedEmail.id ? updatedEmail : e))
    );
    setSelectedEmail(updatedEmail);
  };

  const needsReplyCount = emailData.filter((e) => e.status === "needs").length;

  const filters: Array<{ key: FilterType; label: string }> = [
    { key: "all", label: "All" },
    { key: "Insurance", label: "Insurance" },
    { key: "Billing", label: "Billing" },
    { key: "Informational", label: "Informational" },
    { key: "needs", label: "Needs reply" },
  ];

  return (
    <div>
      <div className="mb-5">
        <h1 className="font-display font-bold text-[25px] tracking-tight">
          Inbox
        </h1>
        <p className="text-faint text-[13.5px] mt-1">
          Auto-triaged. Insurance &amp; billing surface first — mark reply status
          and set reminders.
        </p>
      </div>

      {/* Filters */}
      <div className="flex gap-[7px] flex-wrap mb-4">
        {filters.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`
              px-[13px] py-[6px] border rounded-[20px] text-[12.5px] font-medium
              transition-all
              ${
                filter === f.key
                  ? "bg-jade border-jade text-white"
                  : "bg-surface border-line text-muted hover:border-jade"
              }
            `}
          >
            {f.label}
            {f.key === "needs" && needsReplyCount > 0 && (
              <span className="ml-1">({needsReplyCount})</span>
            )}
          </button>
        ))}
      </div>

      {/* Two-column layout */}
      <div className="grid grid-cols-[minmax(0,1fr)_420px] gap-5 items-start">
        <EmailList
          onSelectEmail={setSelectedEmail}
          selectedEmailId={selectedEmail?.id || null}
          filter={filter}
        />
        <EmailReader email={selectedEmail} onUpdateEmail={handleUpdateEmail} />
      </div>
    </div>
  );
}
