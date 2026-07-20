# Dr.SongAI — Clinic Portal

## What this is
A practice-management portal for a solo acupuncture clinic (Riverbend
Acupuncture, Dr. Song, L.Ac.). One screen to run the clinic after login.
This is a PROTOTYPE for client demos — not production.

## Features (completed)
1. ✅ Today dashboard — today's schedule; clicking a patient opens a detail
   panel with insurance, authorization (usage bar), payment/balance, visits
   completed vs remaining, documentation status, planned CPT codes, alerts.
2. ✅ Inbox — auto-triaged email with 6 messages. Insurance & billing = high
   priority. Mark reply status (needs reply / replied / follow-up), add notes,
   set reminders.
3. ✅ Insurance assistant — two modes:
   - **Ask** — chat that answers coverage/auth/coding questions and CITES its
     sources. Framed as decision support, not automation.
   - **Analyze** — upload a policy document (or pick a sample) to see
     coverage details, verdict (Covered/Conditional/Not covered), authorization
     requirements, exclusions, and source citations.

## Hard rules
- SYNTHETIC DATA ONLY. No real patient data / PHI anywhere in this repo.
  Every name, insurer, and ID is fabricated.
- No secrets in the repo. Keys live in .env.local (gitignored) and are used
  only from server-side routes, never sent to the client.
- The insurance assistant is MOCKED for now (small local knowledge base in
  /lib/knowledge.ts and /lib/policyAnalysis.ts). Do NOT wire a live LLM or
  the PracticeQ API until I explicitly ask — those are a later, BAA-gated phase.
- The policy analyzer is MOCKED — matches filename to pre-written results.
  The REAL analyzer must run server-side under a signed BAA, since uploaded
  policies contain PHI. No files are sent to servers in this prototype.
- Every assistant answer shows source citations and a
  "decision support, not automation" disclaimer.

## Stack
Next.js 15 (App Router) + TypeScript + Tailwind. Small typed components.
Mock data lives in /lib/data.ts, /lib/knowledge.ts, /lib/policyAnalysis.ts.

## Design (transitioning to iOS native style)
- **Typography:** System font stack (-apple-system, SF Pro Text/Display, SF Mono)
- **Colors:** iOS system palette (#F2F2F7 bg, jade #1F5C4D accent, amber #A96C1E
  warnings, red #FF3B30 urgent)
- **Layout:** iOS grouped inset cards with 16px radius, hairline separators,
  frosted translucent bars
- **Navigation:** Bottom tab bar on mobile (<900px), left sidebar on desktop
- **Interactions:** 44px+ tap targets, spring animations, press scale effects,
  respects prefers-reduced-motion

## Current state
- Today, Inbox, and Insurance (Analyze + Ask) are fully functional
- Email data: 6 messages (4 high-priority Insurance/Billing, 2 Informational)
- Policy analyzer: 3 sample policies (Aetna PPO, Medicare Part B, UHC HMO)
- iOS design foundation in place (Tailwind config, global CSS, system fonts)
- **Next:** Complete iOS component restyling (bottom tabs, large titles, cards)

## Working style
- Before coding a new feature, show me a short plan and WAIT for approval.
- One feature per commit, with clear commit messages.
