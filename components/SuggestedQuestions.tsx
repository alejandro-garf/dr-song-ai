interface SuggestedQuestionsProps {
  questions: string[];
  onSelectQuestion: (question: string) => void;
}

export default function SuggestedQuestions({
  questions,
  onSelectQuestion,
}: SuggestedQuestionsProps) {
  return (
    <div>
      <div className="text-[10.5px] tracking-[0.07em] uppercase text-faint font-semibold mx-1 mt-1 mb-[10px]">
        Try asking
      </div>
      <div className="flex flex-col gap-2">
        {questions.map((question, i) => (
          <button
            key={i}
            onClick={() => onSelectQuestion(question)}
            className="text-left px-[13px] py-[11px] border border-line rounded-[11px] bg-surface text-[12.5px] text-ink leading-snug transition-all hover:border-jade hover:bg-jade-tint"
          >
            {question}
          </button>
        ))}
      </div>
    </div>
  );
}
