# SkillSwap — Peer-to-Peer Learning Platform

Production-ready fullstack starter built with:
- Next.js (App Router)
- Express.js mounted inside Next.js API
- MongoDB via Mongoose
- Tailwind CSS v4 (Dark/Light theme toggle)
- JavaScript only (no TypeScript)
- Roboto font

Quick start
1. Copy files into a new repo / folder.
2. Create `.env` at project root with:
   MONGODB_URL=<your mongodb connection string>
3. Install and run:
   npm install
   npm run dev
4. Open http://localhost:3000

Notes
- API is handled by a single Express app in `pages/api/express.js`. All `/api/*` calls are proxied to this Express handler.
- Auth: cookie-based JWT (HttpOnly cookie named `token`). No other env vars are required; a dev fallback JWT secret is used if none provided.