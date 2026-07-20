"use client";

import { useState } from "react";
import SegmentedControl from "@/components/SegmentedControl";
import SuggestedQuestions from "@/components/SuggestedQuestions";
import ChatInterface from "@/components/ChatInterface";
import PolicyAnalyzer from "@/components/PolicyAnalyzer";
import { getSuggestedQuestions } from "@/lib/knowledge";

export default function InsurancePage() {
  const [mode, setMode] = useState<"analyze" | "ask">("analyze");
  const suggestedQuestions = getSuggestedQuestions();

  return (
    <div>
      <div className="mb-5 flex items-start justify-between">
        <div>
          <h1 className="font-display font-bold text-[28px] tracking-tight text-ios-label">
            Insurance assistant
          </h1>
          <p className="text-ios-tertiary text-[15px] mt-1">
            Analyze policy documents or ask coverage questions — both cite
            sources.
          </p>
        </div>
        <SegmentedControl
          options={[
            { value: "analyze", label: "Analyze" },
            { value: "ask", label: "Ask" },
          ]}
          value={mode}
          onChange={(val) => setMode(val as "analyze" | "ask")}
        />
      </div>

      {mode === "analyze" ? (
        <div className="max-w-3xl">
          <PolicyAnalyzer />
        </div>
      ) : (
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
      )}
    </div>
  );
}
