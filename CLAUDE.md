# Dr.SongAI — Clinic Portal

## What this is
A practice-management portal for a solo acupuncture clinic (Riverbend
Acupuncture, Dr. Song, L.Ac.). One screen to run the clinic after login.
This is a PROTOTYPE for client demos — not production.

## Features (build strictly in this order)
1. Today dashboard — today's schedule; clicking a patient opens a detail
   panel with insurance, authorization (usage bar), payment/balance, visits
   completed vs remaining, documentation status, planned CPT codes, alerts.
2. Inbox — auto-triaged email. Insurance & billing = high priority. Mark
   reply status (needs reply / replied / follow-up), add notes, set reminders.
3. Insurance assistant — chat that answers coverage/auth/coding questions and
   CITES its sources. Framed as decision support, not automation.

## Reference
docs/prototype.html is the visual + behavioral spec. Match its layout, design
tokens, and interactions — but rebuild it properly as typed React components,
don't just paste the HTML.

## Hard rules
- SYNTHETIC DATA ONLY. No real patient data / PHI anywhere in this repo.
  Every name, insurer, and ID is fabricated.
- No secrets in the repo. Keys live in .env.local (gitignored) and are used
  only from server-side routes, never sent to the client.
- The insurance assistant is MOCKED for now (small local knowledge base).
  Do NOT wire a live LLM or the PracticeQ API until I explicitly ask — those
  are a later, BAA-gated phase.
- Every assistant answer shows source citations and a
  "decision support, not automation" disclaimer.

## Stack
Next.js (App Router) + TypeScript + Tailwind. Small typed components.
Mock data lives in /lib/data.ts.

## Design tokens
Deep jade primary (#1F5C4D), warm paper background (#F5F6F4), amber (#A96C1E)
for "needs action," red (#AB3E33) for urgent. Bricolage Grotesque for
headings, Inter for body, IBM Plex Mono for all numbers.

## Working style
- Before coding a new feature, show me a short plan and WAIT for approval.
- One feature per commit, with clear commit messages.
