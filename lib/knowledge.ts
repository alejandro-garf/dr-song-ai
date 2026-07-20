// Insurance knowledge base for mocked assistant responses
// DO NOT call any real LLM - all answers come from this local data

import { knowledgeBase } from "./data";

export interface KnowledgeMatch {
  question: string;
  answer: string[];
  sources: string[];
  disclaimer: string;
}

/**
 * Search the knowledge base for a matching question
 * Uses simple keyword matching against the keys array
 */
export function findAnswer(userQuestion: string): KnowledgeMatch | null {
  const query = userQuestion.toLowerCase().trim();

  // Try to find a knowledge entry that matches
  const match = knowledgeBase.find((entry) =>
    entry.keys.some((keyword) => query.includes(keyword.toLowerCase()))
  );

  if (match) {
    return {
      question: match.q,
      answer: match.a,
      sources: match.src,
      disclaimer: match.note,
    };
  }

  return null;
}

/**
 * Get all suggested questions for the sidebar
 */
export function getSuggestedQuestions(): string[] {
  return knowledgeBase.map((entry) => entry.q);
}

/**
 * Fallback response when no match is found
 */
export function getFallbackResponse(): KnowledgeMatch {
  return {
    question: "Question not in knowledge base",
    answer: [
      "<p>In a live system I'd search the plan documents and payer policies to answer that. This prototype has a few pre-loaded topics — try one of the suggested questions on the left.</p>",
    ],
    sources: [],
    disclaimer:
      "Prototype: answers are grounded in a small demo knowledge base, not the full corpus.",
  };
}
