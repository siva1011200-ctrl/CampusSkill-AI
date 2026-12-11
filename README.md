# CampusSkill AI

AI-Powered Student Learning and Skill Development Platform designed for first-year engineering students at **Rathinam Technical Campus, Coimbatore, Tamil Nadu, India** (Phase 2 multi-college ready).

> **Note:** CampusSkill AI is an independent student skill-development initiative and is not officially endorsed by the institution unless explicitly established.

## Features Implemented (Phase 1)
- **Personalised Onboarding**: Captures student name, college, branch (8 computer/allied programmes + flexible category), academic year, Tamil/English/Both preference, skill level, and daily target (15/30/45/60 mins).
- **Personalised Dashboard**: Real computed metrics from saved progress—branch roadmap completion %, completed & in-progress skills, daily target progress, learning streak, recommended next topic, 7-day Recharts activity graph, and quick daily tracker.
- **Branch-Wise Foundation Roadmaps**: Distinct ordered skill tracks for CSE, CSE (Tamil Medium), CSE (Data Science), AI & DS, IT, ECE, CSE (AI & ML), CSE (Cyber Security), and Allied branches.
- **Structured Skill Roadmaps**: Beginner, Intermediate, and Advanced Foundation stages with simple explanations, learning objectives, practice tasks, estimated time, completion checkboxes, and personal notes.
- **Verified Tamil & English Learning Resources**: Curated verified courses/playlists with All / Tamil / English filters, honest status indicators, and local add/edit/remove resource management.
- **Daily Learning Tracker & Progress Report**: Log study minutes, completed topics, and notes with 7-day charts and persistent `localStorage` storage.
- **Rule-Based AI Learning Assistant**: Transparent local smart guide reading student branch, language, progress, and study time to generate daily plans and verified resource recommendations (with Phase 2 backend proxy hook).
- **Practice & Self-Assessment Zone**: Topic-based MCQs, code-output tracing challenges, and logical reasoning quizzes with explanations and persisted score history.

## Local Development
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
```

See [SUPABASE_AND_DEPLOYMENT.md](./SUPABASE_AND_DEPLOYMENT.md) for Vercel deployment and Phase 2 Supabase + Gemini backend setup.

## Deployment

- Production: https://campusskill-ai.vercel.app (Vercel, auto-deploys from `main`)
- GitHub: https://github.com/siva1011200-ctrl/CampusSkill-AI
