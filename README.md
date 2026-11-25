# LabTrans

Move YouTube videos and playlists into Google Drive. Built for my CSLabs department.

Next.js 16 · Tailwind CSS 4 · TanStack Query 5 · Zustand · Motion · Zod

```bash
npm install
cp .env.example .env.local   # optional; defaults to the hosted API
npm run dev                  # http://localhost:3000
```

## Structure

- `src/lib/api/` typed client, error normalizer, Zod schemas of the job objects, endpoint functions
- `src/features/` extract, download (queue + polling), folders (visual picker), auth, health, how
- `src/stores/jobs-store.ts` persisted job list and known folders (localStorage)
- `src/components/` shell, logo, illustrations, UI primitives
