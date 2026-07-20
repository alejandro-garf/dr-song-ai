// Policy analysis mock results
// IMPORTANT: This is MOCKED data only. The real analyzer MUST run server-side
// under a signed BAA, since uploaded policies contain PHI.
// DO NOT call any real LLM or send files anywhere in this prototype.

export type VerdictType = "covered" | "conditional" | "not-covered";

export interface PolicyAnalysisResult {
  planName: string;
  verdict: VerdictType;
  whatsCovered: {
    visitLimit: string;
    copayCoinsurance: string;
    deductible: string;
    network: string;
  };
  authRequired: string;
  coveredConditions: string[];
  exclusions: string[];
  source: string;
  confidence: "High" | "Medium" | "Low";
  disclaimer: string;
}

// Mock results for sample policies
const mockResults: Record<string, PolicyAnalysisResult> = {
  "aetna-ppo-sample": {
    planName: "Aetna PPO (sample)",
    verdict: "conditional",
    whatsCovered: {
      visitLimit: "20 visits per year",
      copayCoinsurance: "$25 copay per visit",
      deductible: "Applied after deductible met",
      network: "In-network providers only",
    },
    authRequired:
      "Yes — ASH authorization required after initial visits. Submit clinical outcomes for continued care.",
    coveredConditions: [
      "Chronic pain conditions",
      "Musculoskeletal disorders",
      "Headache and migraine",
      "Nausea related to chemotherapy",
    ],
    exclusions: [
      "Maintenance or wellness care (non-therapeutic)",
      "Conditions not supported by clinical evidence",
      "Services rendered out-of-network without prior approval",
    ],
    source: "Section 7 — Rehabilitative & Alternative Services",
    confidence: "High",
    disclaimer:
      "Decision support only — verify benefits directly with the payer before treating.",
  },

  "medicare-part-b-sample": {
    planName: "Medicare Part B (sample)",
    verdict: "conditional",
    whatsCovered: {
      visitLimit: "12 visits in 90 days, up to 20 per year if improving",
      copayCoinsurance: "20% coinsurance after deductible",
      deductible: "Applied after Part B deductible met",
      network: "Medicare-enrolled providers",
    },
    authRequired: "No prior authorization, but documentation required.",
    coveredConditions: [
      "Chronic low back pain ONLY (12+ weeks, no systemic cause)",
    ],
    exclusions: [
      "All other conditions (not covered under Medicare)",
      "Acupuncture for any indication other than chronic low back pain",
      "Maintenance care after improvement plateau",
    ],
    source: "CMS National Coverage Determination 30.3.3 — Acupuncture for cLBP",
    confidence: "High",
    disclaimer:
      "Decision support only — verify benefits directly with the payer before treating.",
  },

  "unitedhealthcare-hmo-sample": {
    planName: "UnitedHealthcare HMO (sample)",
    verdict: "not-covered",
    whatsCovered: {
      visitLimit: "Not applicable (excluded)",
      copayCoinsurance: "Not applicable (excluded)",
      deductible: "Not applicable (excluded)",
      network: "Not applicable (excluded)",
    },
    authRequired:
      "N/A — acupuncture is excluded under the base plan. Check for a separate acupuncture rider or state-mandated coverage.",
    coveredConditions: [],
    exclusions: [
      "Acupuncture services (except where state-mandated)",
      "Alternative and complementary medicine (base plan)",
    ],
    source: "Exclusions — Section 9",
    confidence: "Medium",
    disclaimer:
      "Decision support only — verify benefits directly with the payer before treating. Some states mandate acupuncture coverage; check local regulations.",
  },
};

// Generic fallback for unrecognized files
const genericFallback: PolicyAnalysisResult = {
  planName: "Unknown Policy (demo)",
  verdict: "conditional",
  whatsCovered: {
    visitLimit: "Varies by plan",
    copayCoinsurance: "Varies by plan",
    deductible: "Check plan documents",
    network: "Likely requires in-network providers",
  },
  authRequired:
    "Possibly — most commercial plans require authorization for acupuncture.",
  coveredConditions: [
    "Typically chronic pain conditions",
    "Check specific plan for full list",
  ],
  exclusions: [
    "Wellness and maintenance care (common exclusion)",
    "Out-of-network services without approval",
  ],
  source: "Generic demo result (file not recognized)",
  confidence: "Low",
  disclaimer:
    "⚠️ DEMO RESULT: This is a generic response because the uploaded file was not recognized. Decision support only — verify benefits directly with the payer before treating.",
};

/**
 * Analyze a policy file (MOCKED)
 * In production, this would call a server-side LLM endpoint under BAA
 */
export function analyzePolicy(
  fileName: string,
  sampleKey?: string
): PolicyAnalysisResult {
  // If a sample was selected, use its mock result
  if (sampleKey && mockResults[sampleKey]) {
    return mockResults[sampleKey];
  }

  // Try to match filename to a known sample
  const lowerName = fileName.toLowerCase();
  if (lowerName.includes("aetna")) {
    return mockResults["aetna-ppo-sample"];
  }
  if (lowerName.includes("medicare")) {
    return mockResults["medicare-part-b-sample"];
  }
  if (lowerName.includes("united")) {
    return mockResults["unitedhealthcare-hmo-sample"];
  }

  // Fallback for unrecognized files
  return genericFallback;
}

/**
 * Get list of sample policies for the picker
 */
export function getSamplePolicies() {
  return [
    { key: "aetna-ppo-sample", label: "Aetna PPO (sample)" },
    { key: "medicare-part-b-sample", label: "Medicare Part B (sample)" },
    {
      key: "unitedhealthcare-hmo-sample",
      label: "UnitedHealthcare HMO (sample)",
    },
  ];
}
