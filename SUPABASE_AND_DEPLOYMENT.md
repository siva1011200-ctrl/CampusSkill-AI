# Phase 2 Backend & Deployment Guide — CampusSkill AI

## 1. Frontend Deployment (Vercel)
1. Push this repository to GitHub.
2. Import the repository in Vercel (`Framework Preset: Vite`, `Build Command: npm run build`, `Output Directory: dist`).
3. `vercel.json` is already included so deep React Router links (`/roadmap/c-programming`, `/dashboard`, etc.) resolve cleanly.

## 2. Supabase Database & Auth Migration (Phase 2)
The Phase 1 prototype persists data in browser `localStorage` via `src/services/storageService.js`.
To migrate to multi-user cloud persistence without rewriting UI components:
1. Create a Supabase project and enable Email/Magic-Link Auth.
2. Create PostgreSQL tables matching `src/services/supabaseStub.js`:
   - `colleges` (`id`, `name`, `location`, `is_officially_endorsed`)
   - `students` (`id`, `auth_user_id`, `name`, `college_id`, `branch_id`, `academic_year`, `preferred_language`, `skill_level`, `daily_target_minutes`)
   - `completed_topics` (`id`, `student_id`, `topic_id`, `note`, `completed_at`)
   - `learning_activities` (`id`, `student_id`, `date`, `skill_id`, `topic_id`, `minutes`, `note`, `completed_topic`)
   - `quiz_attempts` (`id`, `student_id`, `quiz_id`, `skill_id`, `score`, `total`, `percentage`, `created_at`)
   - `learning_resources` (`id`, `title`, `channel_name`, `language`, `url`, `level`, `type`, `verification_status`, `skill_ids`)
3. Enable Row Level Security (RLS) so each student can read/write only their own rows.
4. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in Vercel environment variables. **Never expose `service_role` keys in client code.**

## 3. Secure Gemini AI Backend Integration (Phase 2)
`src/services/aiEngine.js` currently runs a transparent, deterministic **Rule-Based Smart Guide** in the browser.
To upgrade to Gemini without exposing API keys:
1. Create a Vercel Serverless Function at `api/ai.js`.
2. Store `GEMINI_API_KEY` in Vercel Server Environment Variables (without `VITE_` prefix).
3. Send the student's progress summary from `requestExternalAIProxy()` to `/api/ai`, validate inputs server-side, and return structured recommendations.
