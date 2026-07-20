import type { KnowledgeMatch } from "@/lib/knowledge";

interface ChatMessageProps {
  role: "user" | "assistant";
  content: string | KnowledgeMatch;
}

function AssistantMessage({ match }: { match: KnowledgeMatch }) {
  return (
    <div className="flex gap-[11px] max-w-[92%]">
      <div className="w-7 h-7 rounded-lg flex-none grid place-items-center text-[12px] font-semibold bg-jade text-white">
        M
      </div>
      <div className="flex-1">
        <div className="px-[14px] py-3 rounded-[13px] rounded-tl-[4px] bg-surface border border-line text-[13.5px] leading-relaxed">
          {/* Answer paragraphs */}
          {match.answer.map((paragraph, i) => (
            <div
              key={i}
              dangerouslySetInnerHTML={{ __html: paragraph }}
              className="[&>p]:mb-[9px] [&>p]:last:mb-0 [&>ul]:mt-2 [&>ul]:pl-[18px] [&>li]:mb-[5px]"
            />
          ))}

          {/* Sources */}
          {match.sources.length > 0 && (
            <div className="mt-3 pt-[11px] border-t border-line-soft">
              <div className="text-[10.5px] tracking-[0.06em] uppercase text-faint font-semibold mb-[7px] flex items-center gap-[6px]">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="w-3 h-3"
                >
                  <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                  <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                </svg>
                Sources
              </div>
              {match.sources.map((source, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 text-[12px] text-jade py-[3px]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="w-[13px] h-[13px] flex-none"
                  >
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <path d="M14 2v6h6" />
                  </svg>
                  {source}
                </div>
              ))}
            </div>
          )}

          {/* Disclaimer */}
          <div className="text-[11.5px] text-faint italic mt-[10px] pt-[9px] border-t border-dashed border-line">
            {match.disclaimer}
          </div>
        </div>
      </div>
    </div>
  );
}

function UserMessage({ text }: { text: string }) {
  return (
    <div className="flex gap-[11px] max-w-[92%] self-end flex-row-reverse">
      <div className="w-7 h-7 rounded-lg flex-none grid place-items-center text-[12px] font-semibold bg-[#D9DED9] text-ink">
        You
      </div>
      <div className="px-[14px] py-3 rounded-[13px] rounded-tr-[4px] bg-jade text-white text-[13.5px] leading-relaxed">
        {text}
      </div>
    </div>
  );
}

function TypingIndicator() {
  return (
    <div className="flex gap-[11px] max-w-[92%]">
      <div className="w-7 h-7 rounded-lg flex-none grid place-items-center text-[12px] font-semibold bg-jade text-white">
        M
      </div>
      <div className="px-[14px] py-3 rounded-[13px] rounded-tl-[4px] bg-surface border border-line">
        <div className="flex gap-1 py-1">
          <span className="w-[7px] h-[7px] rounded-full bg-faint animate-[blink_1.3s_infinite]" />
          <span className="w-[7px] h-[7px] rounded-full bg-faint animate-[blink_1.3s_infinite_0.2s]" />
          <span className="w-[7px] h-[7px] rounded-full bg-faint animate-[blink_1.3s_infinite_0.4s]" />
        </div>
      </div>
    </div>
  );
}

export default function ChatMessage({ role, content }: ChatMessageProps) {
  if (role === "user") {
    return <UserMessage text={content as string} />;
  }

  if (content === "typing") {
    return <TypingIndicator />;
  }

  return <AssistantMessage match={content as KnowledgeMatch} />;
}
