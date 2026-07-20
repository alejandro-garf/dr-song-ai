# Dr.SongAI - Clinic Portal Prototype

A practice management portal for a solo acupuncture clinic. This is a prototype for client demos using synthetic data only.

## What This Is

A Next.js app with three main features:

1. **Today Dashboard** - View today's schedule with patient details, insurance status, authorization tracking, payment balances, and documentation checklist
2. **Inbox** - Auto-triaged email with AI summaries, priority sorting, and reply status tracking
3. **Insurance Assistant** - Two modes:
   - Analyze policy documents to extract coverage details
   - Ask questions about coverage with cited sources

## Tech Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- iOS-inspired design system

## Development

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Important Notes

- All data is synthetic. No real patient information or PHI.
- Insurance assistant uses a mocked knowledge base (no live LLM yet).
- Policy analyzer returns mock results (not real document analysis yet).

## Integration Plan

To integrate with real systems:

1. **Authentication** - Add NextAuth.js or similar for secure login
2. **Database** - Connect to production patient database (replace mock data in `/lib/data.ts`)
3. **API Routes** - Create Next.js API routes in `/app/api/` for:
   - Patient data fetching
   - Email integration with clinic inbox
   - Insurance verification
4. **LLM Integration** - Wire the insurance assistant to a real LLM:
   - Set up API keys in `.env.local`
   - Implement server-side route for RAG queries
   - Add proper BAA-compliant document processing
5. **Document Upload** - Implement actual policy document parsing (OCR/PDF extraction)
6. **Security** - Ensure all PHI handling follows HIPAA requirements

The mock data structure in `/lib/data.ts` serves as the interface contract. Replace the mock functions with real database queries while maintaining the same TypeScript types.
