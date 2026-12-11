import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  Bot,
  CheckCircle2,
  Clock,
  Flame,
  Layers,
  Sparkles,
  Target,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ProgressBar } from '../components/common/ProgressBar';
import { SkillIcon } from '../components/common/SkillIcon';
import { DailyTrackerForm } from '../components/tracker/DailyTrackerForm';
import { useStudent } from '../context/StudentContext';

export function DashboardPage() {
  const {
    profile,
    isOnboarded,
    branchProgress,
    streak,
    weeklyActivity,
    todaySummary,
  } = useStudent();

  const dailyTarget = Number(profile?.dailyTargetMinutes) || 30;
  const dailyTargetPercent = Math.min(
    100,
    Math.round((todaySummary.todayMinutes / dailyTarget) * 100)
  );

  const nextSkill = branchProgress.recommendedNextSkill;
  const nextTopic = branchProgress.recommendedNextTopic;

  return (
    <div className="space-y-6">
      {/* Onboarding Prompt if not yet set up */}
      {!isOnboarded && (
        <div className="rounded-2xl bg-gradient-to-r from-blue-900 to-purple-800 text-white p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-lg font-bold">Welcome to CampusSkill AI!</h2>
            <p className="text-xs sm:text-sm text-blue-100">
              Complete your 1-minute onboarding to personalise your engineering branch, Tamil/English
              resources, and daily study target.
            </p>
          </div>
          <Link
            to="/onboarding"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-blue-900 text-xs font-bold hover:bg-blue-50 transition-colors shrink-0"
          >
            Personalise Now <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}

      {/* Welcome Banner */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-800 border border-blue-200">
              {branchProgress.branch.name}
            </span>
            {profile?.preferredLanguage && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-50 text-purple-800 border border-purple-200">
                Language: {profile.preferredLanguage}
              </span>
            )}
            {profile?.skillLevel && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-700">
                Level: {profile.skillLevel}
              </span>
            )}
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
            Welcome back{profile?.name ? `, ${profile.name}` : ''}!
          </h2>
          <p className="text-sm text-slate-600">
            Track your real foundation progress below—every percentage, minute, and streak comes
            directly from your completed topics and study logs.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <Link
            to="/roadmap"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-800 hover:bg-blue-900 text-white text-xs font-semibold transition-colors"
          >
            Open My Roadmap <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            to="/assistant"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-purple-200 bg-purple-50 hover:bg-purple-100 text-purple-800 text-xs font-semibold transition-colors"
          >
            <Bot className="w-3.5 h-3.5" /> Ask AI Guide
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-2">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-medium">Foundation Skills</span>
            <Layers className="w-4 h-4 text-blue-700" />
          </div>
          <p className="text-2xl font-bold text-slate-900">{branchProgress.totalSkills}</p>
          <p className="text-[11px] text-slate-500">
            {branchProgress.totalTopics} total learning topics
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-2">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-medium">Completed Skills</span>
            <Award className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-2xl font-bold text-slate-900">
            {branchProgress.completedSkillsCount}
          </p>
          <p className="text-[11px] text-slate-500">
            {branchProgress.completedTopics} topics checked off
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-2">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-medium">In Progress</span>
            <BookOpen className="w-4 h-4 text-purple-700" />
          </div>
          <p className="text-2xl font-bold text-slate-900">
            {branchProgress.inProgressSkillsCount}
          </p>
          <p className="text-[11px] text-slate-500">
            {branchProgress.notStartedSkillsCount} not started yet
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-2">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-medium">Overall Progress</span>
            <Target className="w-4 h-4 text-blue-700" />
          </div>
          <p className="text-2xl font-bold text-slate-900">{branchProgress.overallPercent}%</p>
          <ProgressBar value={branchProgress.overallPercent} height="h-1.5" />
        </div>

        <div className="col-span-2 lg:col-span-1 bg-white border border-slate-200 rounded-xl p-4 space-y-2">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-medium">Learning Streak</span>
            <Flame className="w-4 h-4 text-amber-600" />
          </div>
          <p className="text-2xl font-bold text-slate-900">
            {streak} {streak === 1 ? 'day' : 'days'}
          </p>
          <p className="text-[11px] text-slate-500">
            Today: {todaySummary.todayMinutes} / {dailyTarget} mins
          </p>
        </div>
      </div>

      {/* Recommended Next Step + Daily Target & Weekly Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recommended Next Skill */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-purple-50 text-purple-800 border border-purple-200 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" /> Recommended Next Step
            </div>

            {nextSkill ? (
              <>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-800 flex items-center justify-center shrink-0">
                    <SkillIcon name={nextSkill.iconName} className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-base">{nextSkill.title}</h3>
                    <p className="text-xs text-slate-500">{nextSkill.category}</p>
                  </div>
                </div>

                {nextTopic ? (
                  <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-1.5">
                    <div className="flex items-center justify-between text-[11px] font-semibold text-blue-800">
                      <span>{nextTopic.stage} Stage</span>
                      <span className="inline-flex items-center gap-1 text-slate-500">
                        <Clock className="w-3 h-3" /> ~{nextTopic.estimatedMinutes} mins
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-slate-900">{nextTopic.title}</p>
                    <p className="text-xs text-slate-600 line-clamp-2">
                      {nextTopic.simpleExplanation}
                    </p>
                  </div>
                ) : (
                  <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3.5 text-xs text-emerald-800">
                    <CheckCircle2 className="w-4 h-4 inline mr-1" />
                    All topics in your current branch roadmap are completed! Try Practice Zone
                    quizzes next.
                  </div>
                )}
              </>
            ) : null}
          </div>

          <div className="space-y-3 pt-2 border-t border-slate-100">
            <div>
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="font-medium text-slate-600">Today&apos;s Learning Target</span>
                <span className="font-bold text-slate-900">
                  {todaySummary.todayMinutes} / {dailyTarget} min ({dailyTargetPercent}%)
                </span>
              </div>
              <ProgressBar value={dailyTargetPercent} color="purple" height="h-2" />
            </div>

            {nextSkill && (
              <Link
                to={`/roadmap/${nextSkill.id}`}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-800 hover:bg-blue-900 text-white text-xs font-semibold transition-colors"
              >
                Start Studying {nextSkill.title} <ArrowRight className="w-4 h-4" />
              </Link>
            )}
          </div>
        </div>

        {/* Weekly Progress Chart */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div>
              <h3 className="font-bold text-slate-900 text-base">Weekly Learning Activity</h3>
              <p className="text-xs text-slate-500">
                Minutes studied over the last 7 days (target: {dailyTarget} mins/day)
              </p>
            </div>
            <Link
              to="/progress"
              className="text-xs font-semibold text-blue-800 hover:underline"
            >
              Full Progress Report →
            </Link>
          </div>

          <div className="h-56 w-full min-w-0">
            <ResponsiveContainer width="100%" height={224} minWidth={0}>
              <BarChart data={weeklyActivity} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    borderRadius: '10px',
                    border: '1px solid #e2e8f0',
                    fontSize: '12px',
                  }}
                  formatter={(value) => [`${value} mins`, 'Studied']}
                />
                <Bar dataKey="minutes" fill="#1e40af" radius={[6, 6, 0, 0]} maxBarSize={38} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Current Branch Roadmap + Quick Daily Learning Tracker */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Roadmap Cards */}
        <div className="lg:col-span-3 bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-900 text-base">
                Your {branchProgress.branch.shortName} Skill Roadmap
              </h3>
              <p className="text-xs text-slate-500">
                Click any skill to open its Beginner → Intermediate → Advanced Foundation topics.
              </p>
            </div>
            <Link to="/roadmap" className="text-xs font-semibold text-blue-800 hover:underline">
              View All
            </Link>
          </div>

          <div className="space-y-3">
            {branchProgress.skillBreakdown.map((entry, idx) => (
              <Link
                key={entry.skill.id}
                to={`/roadmap/${entry.skill.id}`}
                className="block rounded-xl border border-slate-200 p-3.5 hover:border-blue-300 hover:bg-slate-50/50 transition-all"
              >
                <div className="flex items-center justify-between gap-3 mb-2">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-7 h-7 rounded-lg bg-slate-100 text-slate-700 text-xs font-bold flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <div className="min-w-0">
                      <h4 className="font-semibold text-slate-900 text-sm truncate">
                        {entry.skill.title}
                      </h4>
                      <p className="text-[11px] text-slate-500">
                        {entry.completedCount} / {entry.totalCount} topics • {entry.skill.estimatedHours}h est.
                      </p>
                    </div>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[11px] font-semibold shrink-0 ${
                      entry.status === 'Completed'
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : entry.status === 'In Progress'
                        ? 'bg-blue-50 text-blue-800 border border-blue-200'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {entry.percent}%
                  </span>
                </div>
                <ProgressBar
                  value={entry.percent}
                  height="h-1.5"
                  color={entry.status === 'Completed' ? 'emerald' : 'blue'}
                />
              </Link>
            ))}
          </div>
        </div>

        {/* Daily Learning Tracker Widget */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
          <div>
            <h3 className="font-bold text-slate-900 text-base">Quick Daily Learning Tracker</h3>
            <p className="text-xs text-slate-500">
              Record today&apos;s study minutes, check off a topic, and add a short reflection note.
            </p>
          </div>
          <DailyTrackerForm />
        </div>
      </div>
    </div>
  );
}
