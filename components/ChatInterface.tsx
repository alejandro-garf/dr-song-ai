"use client";

import { useState, useRef, useEffect } from "react";
import ChatMessage from "./ChatMessage";
import { findAnswer, getFallbackResponse, type KnowledgeMatch } from "@/lib/knowledge";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string | KnowledgeMatch;
}

export default function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content: {
        question: "Welcome",
        answer: [
          "<p>I'm your insurance assistant. Ask me about coverage, authorizations, or how to code a visit — I'll answer from the plan documents and show my sources.</p>",
          "<p>Pick a question on the left to start.</p>",
        ],
        sources: [],
        disclaimer:
          "This is decision support, not automation. Always verify critical information.",
      },
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  // Listen for suggested question clicks
  useEffect(() => {
    const handleAskQuestion = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      handleAsk(customEvent.detail);
    };

    window.addEventListener("ask-question", handleAskQuestion);
    return () => window.removeEventListener("ask-question", handleAskQuestion);
  }, [isTyping]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleAsk = (question: string) => {
    if (isTyping || !question.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: `user-${Date.now()}`,
      role: "user",
      content: question,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    // Simulate typing delay (650ms like prototype)
    setTimeout(() => {
      const answer = findAnswer(question) || getFallbackResponse();

      const assistantMessage: Message = {
        id: `assistant-${Date.now()}`,
        role: "assistant",
        content: answer,
      };

      setMessages((prev) => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 650);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleAsk(input);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleAsk(input);
    }
  };

  return (
    <div className="bg-surface border border-line rounded shadow flex flex-col h-full min-h-[480px]">
      {/* Chat scroll area */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto px-5 py-5 flex flex-col gap-[18px]"
      >
        {messages.map((message) => (
          <ChatMessage
            key={message.id}
            role={message.role}
            content={message.content}
          />
        ))}
        {isTyping && <ChatMessage role="assistant" content="typing" />}
      </div>

      {/* Chat input */}
      <form
        onSubmit={handleSubmit}
        className="px-[18px] py-[14px] border-t border-line flex gap-[10px]"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask about coverage, auth, or billing…"
          autoComplete="off"
          className="flex-1 border border-line rounded-[11px] px-[14px] py-[11px] font-sans text-[13.5px] outline-none text-ink transition-all focus:border-jade focus:shadow-[0_0_0_3px] focus:shadow-jade-soft"
        />
        <button
          type="submit"
          disabled={isTyping || !input.trim()}
          className="w-[42px] h-[42px] rounded-[11px] bg-jade text-white grid place-items-center flex-none transition-all hover:bg-jade-deep disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-[18px] h-[18px]"
          >
            <path d="M4 12h15M13 6l6 6-6 6" />
          </svg>
        </button>
      </form>
    </div>
  );
}
