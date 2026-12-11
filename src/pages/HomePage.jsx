import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bot,
  BookOpen,
  CheckCircle2,
  Compass,
  Flame,
  GraduationCap,
  Languages,
  Map,
  ShieldCheck,
  Target,
} from 'lucide-react';
import { SkillIcon } from '../components/common/SkillIcon';
import { useStudent } from '../context/StudentContext';
import { BRANCHES } from '../data/branches';

const FIVE_QUESTIONS = [
  {
    q: 'What skills should I learn for my engineering branch?',
    a: 'Every supported programme—CSE, CSE Tamil Medium, AI & DS, IT, ECE, Cyber Security—gets its own tailored foundation roadmap instead of a one-size-fits-all list.',
    icon: Compass,
  },
  {
    q: 'Where should I start as a beginner?',
    a: 'Each skill is split into Beginner, Intermediate, and Advanced Foundation stages with clear explanations, objectives, and starter tasks.',
    icon: Map,
  },
  {
    q: 'Which Tamil or English resources can I use?',
    a: 'Filter verified YouTube courses and playlists by Tamil or English—with honest labels separating verified links from community additions.',
    icon: Languages,
  },
  {
    q: 'How can I track my daily learning progress?',
    a: 'Log study minutes, save short learning notes, check off completed topics, and build your daily learning streak right in your browser.',
    icon: Flame,
  },
  {
    q: 'What should I learn next based on my current progress?',
    a: 'Our rule-based AI Learning Assistant inspects your branch, language preference, completed topics, and available study minutes to plan your next step.',
    icon: Bot,
  },
];

export function HomePage() {
  const { isOnboarded, profile } = useStudent();

  return (
    <div className="space-y-12 pb-10">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-2xl bg-white border border-slate-200 p-6 sm:p-10 shadow-xs">
        <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-blue-800 via-indigo-700 to-purple-700" />
        <div className="max-w-3xl space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-xs font-semibold">
            <GraduationCap className="w-3.5 h-3.5" />
            Built for First-Year Engineering Students • Rathinam Technical Campus, Coimbatore
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Stop guessing what to learn in Year 1.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-800 to-purple-700">
              Build your branch foundation step by step.
            </span>
          </h2>

          <p className="text-base text-slate-600 leading-relaxed">
            CampusSkill AI helps first-year engineering students move from scattered tutorials to a
            structured, branch-specific skill roadmap—with verified Tamil &amp; English learning
            resources, daily progress tracking, beginner practice quizzes, and personalised next-step
            guidance.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            {isOnboarded ? (
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-800 hover:bg-blue-900 text-white text-sm font-semibold transition-colors shadow-xs"
              >
                Open My Dashboard ({profile.name}) <ArrowRight className="w-4 h-4" />
              </Link>
            ) : (
              <Link
                to="/onboarding"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-800 hover:bg-blue-900 text-white text-sm font-semibold transition-colors shadow-xs"
              >
                Start Personalised Setup <ArrowRight className="w-4 h-4" />
              </Link>
            )}

            <Link
              to="/courses"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 text-sm font-semibold transition-colors"
            >
              Explore 8+ Branch Roadmaps
            </Link>

            <Link
              to="/resources"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-purple-800 hover:bg-purple-50 text-sm font-semibold transition-colors"
            >
              <BookOpen className="w-4 h-4" /> Browse Tamil &amp; English Library
            </Link>
          </div>

          <p className="text-xs text-slate-500 pt-1">
            Note: CampusSkill AI is an independent student learning platform designed for first-year
            learners at Rathinam Technical Campus and is not an officially endorsed institutional portal.
          </p>
        </div>
      </section>

      {/* Five Questions Answered */}
      <section className="space-y-5">
        <div>
          <h3 className="text-xl font-bold text-slate-900">
            Five essential questions every first-year student asks
          </h3>
          <p className="text-sm text-slate-600 mt-1">
            Everything inside CampusSkill AI is organised to give you clarity without overwhelm.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {FIVE_QUESTIONS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={item.q}
                className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col gap-3 hover:border-blue-300 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="w-9 h-9 rounded-lg bg-blue-50 text-blue-800 flex items-center justify-center">
                    <Icon className="w-4 h-4" />
                  </span>
                  <span className="text-xs font-semibold text-slate-400">0{idx + 1}</span>
                </div>
                <h4 className="font-semibold text-slate-900 text-sm leading-snug">{item.q}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{item.a}</p>
              </div>
            );
          })}

          <div className="bg-gradient-to-br from-blue-900 to-purple-800 text-white rounded-xl p-5 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-100">
                <Target className="w-4 h-4" /> Practice &amp; Confidence
              </div>
              <h4 className="font-bold text-base">Learn + Practise + Track Daily</h4>
              <p className="text-xs text-blue-100 leading-relaxed">
                Test yourself with beginner C, Python, and logical reasoning quizzes with step-by-step
                explanations.
              </p>
            </div>
            <Link
              to="/practice"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:underline"
            >
              Try Practice Zone <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Supported Programmes Grid */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h3 className="text-xl font-bold text-slate-900">
              Branch-Wise Foundation Programmes (Phase 1)
            </h3>
            <p className="text-sm text-slate-600 mt-1">
              Distinct roadmaps tailored for 8 computer &amp; allied engineering programmes plus a
              flexible track.
            </p>
          </div>
          <Link
            to="/courses"
            className="text-xs font-semibold text-blue-800 hover:underline inline-flex items-center gap-1"
          >
            Compare all branches <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {BRANCHES.map((branch) => (
            <Link
              key={branch.id}
              to={`/courses?branch=${branch.id}`}
              className="group bg-white border border-slate-200 rounded-xl p-4 hover:border-blue-400 hover:shadow-xs transition-all flex flex-col justify-between gap-3"
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-slate-100 group-hover:bg-blue-50 text-slate-700 group-hover:text-blue-800 flex items-center justify-center shrink-0 transition-colors">
                  <SkillIcon name={branch.iconName} className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="text-[11px] font-semibold uppercase tracking-wide text-purple-700">
                    {branch.degree} • {branch.code}
                  </span>
                  <h4 className="font-semibold text-slate-900 text-sm leading-snug mt-0.5">
                    {branch.shortName}
                  </h4>
                </div>
              </div>
              <p className="text-xs text-slate-600 line-clamp-2">{branch.tagline}</p>
              <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-[11px] text-slate-500">
                <span className="inline-flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  {branch.skillIds.length} Foundation Skills
                </span>
                <span className="text-blue-700 font-semibold group-hover:translate-x-0.5 transition-transform">
                  View Roadmap →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Transparency & Phase 2 Architecture Banner */}
      <section className="rounded-xl bg-white border border-slate-200 p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-slate-900">
              Transparent Prototype &amp; Phase-2 Cloud Architecture
            </h4>
            <p className="text-xs text-slate-600 mt-0.5 max-w-2xl">
              Your progress is saved safely in your browser&apos;s local storage so you can start
              immediately with zero sign-up barriers. Data services are structured for future
              Supabase authentication and secure backend AI integration.
            </p>
          </div>
        </div>
        <Link
          to="/onboarding"
          className="px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold shrink-0 transition-colors"
        >
          {isOnboarded ? 'Update Preferences' : 'Get Started Free'}
        </Link>
      </section>
    </div>
  );
}
