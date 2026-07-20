// ============ TYPES ============

export type ChipColor = "jade" | "amber" | "red" | "blue" | "grey";

export interface Flag {
  t: string;
  c: ChipColor;
}

export interface Alert {
  c: "amber" | "red";
  t: string;
}

export interface Documentation {
  t: string;
  ok: boolean;
}

export interface CPTCode {
  code: string;
  d: string; // description
}

export interface Patient {
  id: string;
  time: string;
  name: string;
  meta: string; // demographics summary
  svc: string; // service type
  flags: Flag[];
  alerts: Alert[];
  payer: string;
  member: string;
  plan: string;
  network: string;
  auth: {
    done: number;
    total: number;
    exp: string;
    status: ChipColor;
  };
  pay: {
    balance: string;
    copay: string;
    last: string;
  };
  pkg: {
    name: string;
    done: number;
    total: number;
    c: ChipColor;
  };
  docs: Documentation[];
  cpt: CPTCode[];
  note: string;
}

export type EmailCategory = "Insurance" | "Billing" | "Informational";
export type EmailStatus = "needs" | "done" | "follow";
export type EmailPriority = "high" | "med" | "low";

export interface Email {
  id: string;
  from: string;
  time: string;
  subj: string;
  snip: string;
  cat: EmailCategory;
  prio: EmailPriority;
  status: EmailStatus;
  unread: boolean;
  ai: string; // AI triage summary
  body: string;
  reminder?: string;
  note2?: string;
}

export interface KnowledgeBase {
  q: string;
  keys: string[];
  a: string[];
  src: string[];
  note: string;
}

// ============ SYNTHETIC DATA (no PHI) ============

export const patients: Patient[] = [
  {
    id: "p1",
    time: "9:00",
    name: "Maria Alvarez",
    meta: "F · 54 · Chronic low back pain",
    svc: "Follow-up · acupuncture",
    flags: [{ t: "Auth expiring", c: "amber" }],
    alerts: [
      {
        c: "amber",
        t: "Authorization expires Aug 2 — 4 visits left. Submit ASH re-auth if care continues.",
      },
    ],
    payer: "Aetna (managed by ASH)",
    member: "W••••4821",
    plan: "PPO · acupuncture rider",
    network: "In-network",
    auth: { done: 8, total: 12, exp: "Aug 2, 2026", status: "amber" },
    pay: { balance: "$0.00", copay: "$25.00", last: "Jul 11 · $25.00" },
    pkg: { name: "Authorized course", done: 8, total: 12, c: "amber" },
    docs: [
      { t: "Intake complete", ok: true },
      { t: "Treatment plan on file", ok: true },
      { t: "SOAP notes current", ok: true },
    ],
    cpt: [
      { code: "97810", d: "Acupuncture, initial 15 min" },
      { code: "97811", d: "Each additional 15 min ×2" },
    ],
    note: "Prefers early appts. Responding well to lumbar protocol; reassess ROM at visit 10.",
  },
  {
    id: "p2",
    time: "9:45",
    name: "James Okafor",
    meta: "M · 61 · New patient",
    svc: "Initial evaluation",
    flags: [
      { t: "Intake pending", c: "blue" },
      { t: "Medicare", c: "grey" },
    ],
    alerts: [
      {
        c: "amber",
        t: "Intake form not yet submitted in PracticeQ. Medicare covers acupuncture only for chronic low back pain — confirm eligibility before treating.",
      },
    ],
    payer: "Medicare (Novitas)",
    member: "1EG4••••MK72",
    plan: "Part B",
    network: "Accepts assignment",
    auth: { done: 0, total: 12, exp: "90-day window", status: "jade" },
    pay: { balance: "$0.00", copay: "20% coinsurance", last: "—" },
    pkg: { name: "cLBP course (Medicare cap)", done: 0, total: 12, c: "jade" },
    docs: [
      { t: "Intake complete", ok: false },
      { t: "Chronic LBP documented", ok: false },
      { t: "Treatment plan on file", ok: false },
    ],
    cpt: [
      { code: "97810", d: "Acupuncture, initial 15 min" },
      { code: "20560", d: "Needle insertion, 1–2 muscles" },
    ],
    note: "Referred by Dr. Ruiz. Verify 12-visit / 90-day Medicare limit applies from first covered session.",
  },
  {
    id: "p3",
    time: "10:30",
    name: "Priya Nair",
    meta: "F · 38 · Chronic migraine",
    svc: "Follow-up · acupuncture",
    flags: [{ t: "$140 due", c: "amber" }],
    alerts: [
      {
        c: "amber",
        t: "Outstanding balance $140.00 across last 2 visits. Collect at check-out.",
      },
    ],
    payer: "Blue Cross Blue Shield PPO",
    member: "XYZ••••0093",
    plan: "PPO",
    network: "In-network",
    auth: { done: 0, total: 0, exp: "No auth required", status: "jade" },
    pay: { balance: "$140.00", copay: "$40.00", last: "Jun 20 · $40.00" },
    pkg: { name: "Annual visit cap", done: 11, total: 20, c: "jade" },
    docs: [
      { t: "Intake complete", ok: true },
      { t: "Treatment plan on file", ok: true },
      { t: "SOAP notes current", ok: true },
    ],
    cpt: [
      { code: "97810", d: "Acupuncture, initial 15 min" },
      { code: "97811", d: "Each additional 15 min" },
    ],
    note: "20 visits/yr cap — 9 remaining. Migraine frequency down from 12→5 days/mo.",
  },
  {
    id: "p4",
    time: "11:15",
    name: "Daniel Cho",
    meta: "M · 45 · Cervical strain",
    svc: "Follow-up · acupuncture",
    flags: [{ t: "Re-auth needed", c: "red" }],
    alerts: [
      {
        c: "red",
        t: "Authorization exhausted — 6 of 6 visits used. Do not bill further visits until re-auth is approved by Optum.",
      },
    ],
    payer: "UnitedHealthcare (Optum)",
    member: "UHC••••5540",
    plan: "HMO",
    network: "In-network",
    auth: { done: 6, total: 6, exp: "Closed", status: "red" },
    pay: { balance: "$0.00", copay: "$40.00", last: "Jul 5 · $40.00" },
    pkg: { name: "Authorized course", done: 6, total: 6, c: "red" },
    docs: [
      { t: "Intake complete", ok: true },
      { t: "Treatment plan on file", ok: true },
      { t: "Re-auth request", ok: false },
    ],
    cpt: [
      { code: "97810", d: "Acupuncture, initial 15 min" },
      { code: "97814", d: "Electroacupuncture, add'l 15 min" },
    ],
    note: "Submit continued-care request with updated outcome measures today.",
  },
  {
    id: "p5",
    time: "1:00",
    name: "Sofia Rossi",
    meta: "F · 29 · Wellness",
    svc: "Cupping + acupuncture",
    flags: [
      { t: "Self-pay", c: "grey" },
      { t: "Paid", c: "jade" },
    ],
    alerts: [],
    payer: "Self-pay",
    member: "—",
    plan: "Cash package",
    network: "—",
    auth: { done: 0, total: 0, exp: "N/A", status: "jade" },
    pay: {
      balance: "$0.00",
      copay: "Package prepaid",
      last: "Jul 1 · $450.00 (10-pk)",
    },
    pkg: { name: "10-session package", done: 3, total: 10, c: "jade" },
    docs: [
      { t: "Intake complete", ok: true },
      { t: "Consent on file", ok: true },
    ],
    cpt: [
      { code: "97810", d: "Acupuncture, initial 15 min" },
      { code: "97016", d: "Cupping / vasopneumatic" },
    ],
    note: "Package prepaid — no claim. Focus: stress & sleep.",
  },
  {
    id: "p6",
    time: "1:45",
    name: "Ethan Brooks",
    meta: "M · 50 · Sciatica",
    svc: "Follow-up · acupuncture",
    flags: [{ t: "Note pending", c: "amber" }],
    alerts: [
      {
        c: "amber",
        t: "SOAP note from Jul 12 visit is still in draft. Sign before submitting the claim.",
      },
    ],
    payer: "Cigna (managed by ASH)",
    member: "CIG••••7712",
    plan: "PPO · acupuncture rider",
    network: "In-network",
    auth: { done: 5, total: 10, exp: "Sep 15, 2026", status: "jade" },
    pay: { balance: "$0.00", copay: "$30.00", last: "Jul 12 · $30.00" },
    pkg: { name: "Authorized course", done: 5, total: 10, c: "jade" },
    docs: [
      { t: "Intake complete", ok: true },
      { t: "Treatment plan on file", ok: true },
      { t: "SOAP note (Jul 12)", ok: false },
    ],
    cpt: [
      { code: "97810", d: "Acupuncture, initial 15 min" },
      { code: "97811", d: "Each additional 15 min" },
    ],
    note: "Straight-leg raise improving. Finish draft note from last visit.",
  },
];

export const emails: Email[] = [
  {
    id: "m1",
    from: "Aetna Provider Services",
    time: "8:12a",
    subj: "Authorization approved — course of care extended",
    snip: "Reference #AUTH-448210. Your request for continued acupuncture...",
    cat: "Insurance",
    prio: "high",
    status: "needs",
    unread: true,
    ai: "Approval notice — no reply required. Update the patient's auth to 12 visits and note the new expiry.",
    body: "This confirms authorization AUTH-448210 for continued acupuncture treatment. Approved units: 12 visits, valid through Aug 2, 2026. Please retain this reference for claim submission.",
  },
  {
    id: "m2",
    from: "American Specialty Health",
    time: "7:48a",
    subj: "Additional documentation required — claim 90231",
    snip: "We are unable to process claim 90231 until updated clinical...",
    cat: "Insurance",
    prio: "high",
    status: "needs",
    unread: true,
    ai: "Action needed: they want updated outcome measures for claim 90231. Attach the latest treatment plan and respond before the 14-day window closes.",
    body: "Claim 90231 requires additional clinical documentation to support medical necessity. Please submit updated functional outcome measures within 14 days to avoid denial.",
  },
  {
    id: "m3",
    from: "Office Ally (clearinghouse)",
    time: "7:30a",
    subj: "Claim rejected — invalid modifier on 97811",
    snip: "Claim 90244 was rejected at the clearinghouse level...",
    cat: "Billing",
    prio: "high",
    status: "needs",
    unread: true,
    ai: "Action needed: 97811 was submitted without the required unit count / modifier. Correct and resubmit — this is a fast fix but blocks payment.",
    body: "Claim 90244 rejected: procedure 97811 requires a valid units field. Correct the line item and resubmit. No payer adjudication has occurred yet.",
  },
  {
    id: "m4",
    from: "Novitas / Medicare",
    time: "Yst",
    subj: "Remittance advice available for download",
    snip: "Your electronic remittance advice (ERA) for the week of...",
    cat: "Billing",
    prio: "high",
    status: "needs",
    unread: true,
    ai: "Review: new ERA posted. Reconcile payments and note any adjustments before month-end close.",
    body: "An electronic remittance advice is available in your provider portal covering claims processed Jul 7–11. Please reconcile against your billing records.",
  },
  {
    id: "m5",
    from: "PracticeQ",
    time: "Yst",
    subj: "New intake submitted — J. Okafor",
    snip: "A patient has completed their intake package...",
    cat: "Informational",
    prio: "med",
    status: "done",
    unread: false,
    ai: "Informational: intake received in PracticeQ for a new patient. Review before their 9:45 visit.",
    body: "Patient J. Okafor has submitted their intake package. All required forms are complete and viewable in the patient chart within PracticeQ.",
  },
  {
    id: "m6",
    from: "Cigna",
    time: "Wed",
    subj: "Explanation of benefits ready",
    snip: "An EOB is available for a recently processed claim...",
    cat: "Billing",
    prio: "med",
    status: "done",
    unread: false,
    ai: "Informational: EOB posted. No action unless the patient responsibility differs from what you expected.",
    body: "An Explanation of Benefits has been generated for claim 90188. Patient responsibility: $30.00 copay. Allowed amount applied per contract.",
  },
  {
    id: "m7",
    from: "Kingdom Medical Supply",
    time: "Wed",
    subj: "Your order has shipped",
    snip: "Order #KM-7781 (needles, cups) is on its way...",
    cat: "Informational",
    prio: "low",
    status: "done",
    unread: false,
    ai: "Informational: supply shipment. No action.",
    body: "Order #KM-7781 has shipped and is expected Friday. Contents: 5× seirin needle boxes, 1× cupping set.",
  },
  {
    id: "m8",
    from: "Acupuncture Today",
    time: "Mon",
    subj: "July issue: new cLBP coverage guidance",
    snip: "This month: updates to Medicare acupuncture policy and...",
    cat: "Informational",
    prio: "low",
    status: "done",
    unread: false,
    ai: "Informational newsletter. Worth a skim for the coverage update, but no action.",
    body: "In this issue: a breakdown of recent Medicare acupuncture coverage guidance, coding tips, and practice management features.",
  },
];

export const knowledgeBase: KnowledgeBase[] = [
  {
    q: "Does Medicare cover acupuncture?",
    keys: ["medicare"],
    a: [
      "<p>Medicare (Part B) covers acupuncture <b>only for chronic low back pain</b> — pain lasting 12+ weeks with no identifiable systemic cause. It is not covered for any other condition.</p>",
      "<p>Coverage limits:</p><ul><li>Up to <b>12 visits in 90 days</b>.</li><li>Up to <b>8 additional visits</b> if the patient shows improvement — capped at <b>20 per year</b>.</li><li>Treatment must be furnished by a physician or by an eligible auxiliary provider under appropriate supervision rules.</li></ul>",
    ],
    src: [
      "CMS National Coverage Determination 30.3.3 — Acupuncture for cLBP",
      "Novitas LCD — Acupuncture",
    ],
    note: "Verify the supervision-and-billing arrangement for your practice type before treating Medicare patients.",
  },
  {
    q: "What authorization does an ASH-managed plan need for acupuncture?",
    keys: ["ash", "authorization", "auth", "specialty health"],
    a: [
      "<p>American Specialty Health (ASH) administers acupuncture benefits for many commercial plans (Aetna, Cigna and others). Typical flow:</p>",
      "<ul><li>An <b>initial set of visits</b> is usually allowed, after which <b>continued care requires clinical review</b>.</li><li>Submit ASH clinical/outcome forms to extend the course.</li><li>Watch the <b>visit cap and re-auth window</b> — claims past the authorized count are denied.</li></ul>",
      "<p>For your patients today: Alvarez (Aetna/ASH) has 4 visits left with auth expiring Aug 2, and Brooks (Cigna/ASH) is at 5 of 10.</p>",
    ],
    src: [
      "ASH Provider Operations Manual (2025)",
      "Aetna Clinical Policy Bulletin — Acupuncture",
    ],
    note: "Auth counts shown are from synthetic demo data.",
  },
  {
    q: "How do I code and bill an acupuncture visit?",
    keys: ["code", "coding", "bill", "cpt", "97810", "97811", "modifier"],
    a: [
      "<p>Core acupuncture CPT codes:</p><ul><li><b>97810</b> — initial 15 min of 1-on-1 contact (only <b>one</b> initial code per day).</li><li><b>97811</b> — each additional 15 min with re-insertion of needles.</li><li><b>97813 / 97814</b> — the electroacupuncture equivalents.</li></ul>",
      "<p>Key rules: you <b>cannot</b> bill a manual initial (97810) and an electro initial (97813) on the same day. Bill a separate E/M only with <b>modifier 25</b> when it's a distinct, separately identifiable service. Each 97811 line needs a valid <b>units</b> value — that's exactly what tripped the Office Ally rejection in your inbox.</p>",
    ],
    src: [
      "AMA CPT — Acupuncture codes 97810–97814",
      "CMS Medicare Claims Processing Manual",
    ],
    note: "Coding rules vary by payer contract — confirm against the specific plan.",
  },
  {
    q: "Is acupuncture covered under UnitedHealthcare / Optum?",
    keys: ["unitedhealthcare", "united", "optum", "uhc"],
    a: [
      "<p>UnitedHealthcare acupuncture benefits are commonly managed through <b>Optum Health / ASH</b> and vary by plan. Coverage usually hinges on <b>medical necessity for chronic pain</b>, with a defined visit limit and authorization.</p>",
      "<p>For Daniel Cho today: his 6-visit authorization is <b>exhausted (6/6)</b>. Submit a continued-care request with updated outcome measures before billing any further visits.</p>",
    ],
    src: [
      "Optum Clinical Policy — Acupuncture",
      "UHC Medical Policy — Acupuncture Services",
    ],
    note: "Always confirm live eligibility (270/271) before the visit — plan terms change.",
  },
];
