"use client";

import { useState } from "react";
import SuggestedQuestions from "@/components/SuggestedQuestions";
import ChatInterface from "@/components/ChatInterface";
import { getSuggestedQuestions } from "@/lib/knowledge";

export default function InsurancePage() {
  const suggestedQuestions = getSuggestedQuestions();

  return (
    <div>
      <div className="mb-5">
        <h1 className="font-display font-bold text-[25px] tracking-tight">
          Insurance assistant
        </h1>
        <p className="text-faint text-[13.5px] mt-1">
          Grounded in payer policies &amp; billing rules. Answers cite their
          source — this is decision support, not automation.
        </p>
      </div>

      <div className="grid grid-cols-[250px_minmax(0,1fr)] gap-5 items-start h-[calc(100vh-220px)] min-h-[480px]">
        <SuggestedQuestions
          questions={suggestedQuestions}
          onSelectQuestion={(q) => {
            // Trigger chat by dispatching a custom event
            window.dispatchEvent(
              new CustomEvent("ask-question", { detail: q })
            );
          }}
        />
        <ChatInterface />
      </div>
    </div>
  );
}
