"use client";

import { useState } from "react";
import {
  analyzePolicy,
  getSamplePolicies,
  type PolicyAnalysisResult,
  type VerdictType,
} from "@/lib/policyAnalysis";

export default function PolicyAnalyzer() {
  const [result, setResult] = useState<PolicyAnalysisResult | null>(null);
  const [analyzing, setAnalyzing] = useState(false);

  const samples = getSamplePolicies();

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setAnalyzing(true);
    // Simulate analysis delay
    setTimeout(() => {
      const analysis = analyzePolicy(file.name);
      setResult(analysis);
      setAnalyzing(false);
    }, 800);
  };

  const handleSampleSelect = (sampleKey: string) => {
    setAnalyzing(true);
    setTimeout(() => {
      const analysis = analyzePolicy("", sampleKey);
      setResult(analysis);
      setAnalyzing(false);
    }, 800);
  };

  const verdictStyles: Record<
    VerdictType,
    { bg: string; text: string; label: string }
  > = {
    covered: {
      bg: "bg-jade-soft",
      text: "text-jade",
      label: "Acupuncture: Covered",
    },
    conditional: {
      bg: "bg-amber-soft",
      text: "text-amber",
      label: "Acupuncture: Conditional",
    },
    "not-covered": {
      bg: "bg-red-soft",
      text: "text-red",
      label: "Acupuncture: Not Covered",
    },
  };

  if (analyzing) {
    return (
      <div
        className="bg-white rounded-2xl p-16 text-center border border-black/5"
        style={{
          boxShadow: '0 12px 32px rgba(0,0,0,0.12), 0 4px 8px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.9)'
        }}
      >
        <div className="w-14 h-14 border-4 border-jade border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-[#636366] text-[16px] font-medium">Analyzing policy...</p>
      </div>
    );
  }

  if (result) {
    const verdict = verdictStyles[result.verdict];
    return (
      <div
        className="bg-white rounded-2xl overflow-hidden border border-black/5"
        style={{
          boxShadow: '0 12px 32px rgba(0,0,0,0.15), 0 4px 8px rgba(0,0,0,0.1), inset 0 1px 0 rgba(255,255,255,0.9)'
        }}
      >
        {/* Header */}
        <div className="px-6 py-6 border-b border-black/5 bg-gradient-to-b from-white via-white to-gray-50/30">
          <h2 className="font-display font-bold text-[26px] tracking-tight text-[#1C1C1E] mb-3">
            {result.planName}
          </h2>
          <div
            className={`inline-flex items-center px-4 py-2 rounded-ios-sm ${verdict.bg} ${verdict.text} font-semibold text-[16px]`}
          >
            {verdict.label}
          </div>
        </div>

        {/* Content */}
        <div className="px-6 py-5 space-y-5">
          {/* What's Covered */}
          <div>
            <h3 className="text-[11px] tracking-[0.08em] uppercase text-ios-tertiary font-semibold mb-3">
              What's Covered
            </h3>
            <div className="space-y-2 text-[15px]">
              <div className="flex justify-between gap-3">
                <span className="text-ios-secondary">Visit limit</span>
                <span className="font-medium text-right text-ios-label">
                  {result.whatsCovered.visitLimit}
                </span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-ios-secondary">Copay / Coinsurance</span>
                <span className="font-medium text-right text-ios-label">
                  {result.whatsCovered.copayCoinsurance}
                </span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-ios-secondary">Deductible</span>
                <span className="font-medium text-right text-ios-label">
                  {result.whatsCovered.deductible}
                </span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-ios-secondary">Network</span>
                <span className="font-medium text-right text-ios-label">
                  {result.whatsCovered.network}
                </span>
              </div>
            </div>
          </div>

          {/* Authorization Required */}
          <div>
            <h3 className="text-[11px] tracking-[0.08em] uppercase text-ios-tertiary font-semibold mb-2">
              Authorization Required?
            </h3>
            <p className="text-[15px] text-ios-label leading-relaxed">
              {result.authRequired}
            </p>
          </div>

          {/* Covered Conditions */}
          {result.coveredConditions.length > 0 && (
            <div>
              <h3 className="text-[11px] tracking-[0.08em] uppercase text-ios-tertiary font-semibold mb-2">
                Covered Conditions
              </h3>
              <ul className="list-disc list-inside space-y-1 text-[15px] text-ios-label">
                {result.coveredConditions.map((condition, i) => (
                  <li key={i}>{condition}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Exclusions */}
          {result.exclusions.length > 0 && (
            <div>
              <h3 className="text-[11px] tracking-[0.08em] uppercase text-ios-tertiary font-semibold mb-2">
                Exclusions / Caveats
              </h3>
              <ul className="list-disc list-inside space-y-1 text-[15px] text-ios-label">
                {result.exclusions.map((exclusion, i) => (
                  <li key={i}>{exclusion}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Source */}
          <div>
            <h3 className="text-[11px] tracking-[0.08em] uppercase text-ios-tertiary font-semibold mb-2">
              Where This Came From
            </h3>
            <div className="flex items-center gap-2 text-[14px] text-jade">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="w-4 h-4 flex-none"
              >
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <path d="M14 2v6h6" />
              </svg>
              {result.source}
            </div>
          </div>

          {/* Confidence */}
          <div>
            <h3 className="text-[11px] tracking-[0.08em] uppercase text-ios-tertiary font-semibold mb-2">
              Confidence Level
            </h3>
            <p className="text-[15px] font-medium text-ios-label">{result.confidence}</p>
          </div>

          {/* Disclaimer */}
          <div className="bg-amber-soft border ios-hairline border-amber/20 rounded-ios-xs px-4 py-3">
            <p className="text-[14px] text-[#734710] leading-relaxed">
              ⚠️ {result.disclaimer}
            </p>
          </div>

          {/* Reset button */}
          <button
            onClick={() => setResult(null)}
            className="w-full px-4 py-3 bg-jade text-white rounded-ios-xs font-semibold text-[16px] hover:bg-jade-deep transition-all active:scale-press"
          >
            Analyze Another Policy
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className="bg-white rounded-2xl overflow-hidden border border-black/5"
      style={{
        boxShadow: '0 12px 32px rgba(0,0,0,0.12), 0 4px 8px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.9)'
      }}
    >
      <div className="px-6 py-8">
        <h3 className="font-display font-bold text-[22px] tracking-tight text-ios-label mb-2">
          Analyze a Policy
        </h3>
        <p className="text-[15px] text-ios-secondary mb-6 leading-relaxed">
          Upload a policy document (PDF or image) or pick a built-in sample to
          see coverage details for acupuncture services.
        </p>

        {/* Upload Area */}
        <div className="border-2 border-dashed border-ios-separator rounded-ios-sm p-10 text-center mb-6 hover:border-jade hover:bg-jade-tint/30 transition-all cursor-pointer">
          <input
            type="file"
            accept=".pdf,image/*"
            onChange={handleFileUpload}
            className="hidden"
            id="policy-upload"
          />
          <label
            htmlFor="policy-upload"
            className="cursor-pointer flex flex-col items-center gap-3"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              className="w-14 h-14 text-ios-secondary"
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="17 8 12 3 7 8" />
              <line x1="12" y1="3" x2="12" y2="15" />
            </svg>
            <div>
              <p className="font-semibold text-[16px] text-ios-label mb-1">
                Click to upload a policy
              </p>
              <p className="text-[14px] text-ios-tertiary">
                PDF or image files accepted
              </p>
            </div>
          </label>
        </div>

        {/* Sample Policies */}
        <div>
          <p className="text-[14px] text-ios-secondary mb-3 text-center">
            Or pick a built-in sample:
          </p>
          <div className="flex flex-col gap-2">
            {samples.map((sample) => (
              <button
                key={sample.key}
                onClick={() => handleSampleSelect(sample.key)}
                className="px-4 py-3.5 border ios-hairline border-ios-separator rounded-ios-xs text-[15px] font-medium text-ios-label hover:border-jade hover:bg-jade-tint transition-all text-left flex items-center justify-between active:scale-press"
              >
                <span>{sample.label}</span>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  className="w-4 h-4 text-ios-secondary"
                >
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
