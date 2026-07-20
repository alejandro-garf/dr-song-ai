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
        <h1 className="font-display font-bold text-[28px] tracking-tight text-ios-label">
          Inbox
        </h1>
        <p className="text-ios-tertiary text-[15px] mt-1">
          Auto-triaged. Insurance &amp; billing surface first — mark reply status
          and set reminders.
        </p>
      </div>

      {/* Filters */}
      <div className="flex gap-2 flex-wrap mb-5">
        {filters.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`
              px-4 py-2 border ios-hairline rounded-full text-[14px] font-medium
              transition-all active:scale-press
              ${
                filter === f.key
                  ? "bg-jade border-jade text-white"
                  : "bg-ios-card border-ios-separator text-ios-secondary hover:border-jade"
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
      <div className="grid grid-cols-[minmax(0,1fr)_440px] gap-5 items-start">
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
