import { CheckCircle2, Clock, Flame, ListTodo, Notebook } from 'lucide-react';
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
import { DailyTrackerForm } from '../components/tracker/DailyTrackerForm';
import { useStudent } from '../context/StudentContext';
import { getSkillById } from '../data/skills';
import { getTopicById } from '../data/topics';

export function ProgressPage() {
  const {
    profile,
    branchProgress,
    streak,
    weeklyActivity,
    todaySummary,
    learningActivities,
    completedTopicIds,
  } = useStudent();

  const dailyTarget = Number(profile?.dailyTargetMinutes) || 30;
  const completedSet = new Set(completedTopicIds);

  const completedTopicsList = [];
  const remainingTopicsList = [];
  branchProgress.skillBreakdown.forEach((entry) => {
    entry.topics.forEach((topic) => {
      const item = { ...topic, skillTitle: entry.skill.title };
      if (completedSet.has(topic.id)) {
        completedTopicsList.push(item);
      } else {
        remainingTopicsList.push(item);
      }
    });
  });

  return (
    <div className="space-y-6">
      {/* Summary KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-1">
          <span className="text-xs font-medium text-slate-500 flex items-center justify-between">
            Today&apos;s Minutes <Clock className="w-4 h-4 text-blue-700" />
          </span>
          <p className="text-2xl font-bold text-slate-900">
            {todaySummary.todayMinutes} <span className="text-xs font-normal text-slate-500">/ {dailyTarget}m</span>
          </p>
          <p className="text-[11px] text-slate-500">
            {todaySummary.todayTasksCount} task(s) completed today
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-1">
          <span className="text-xs font-medium text-slate-500 flex items-center justify-between">
            Learning Streak <Flame className="w-4 h-4 text-amber-600" />
          </span>
          <p className="text-2xl font-bold text-slate-900">{streak} days</p>
          <p className="text-[11px] text-slate-500">
            {todaySummary.totalMinutesAllTime} total minutes logged
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-1">
          <span className="text-xs font-medium text-slate-500 flex items-center justify-between">
            Completed Topics <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </span>
          <p className="text-2xl font-bold text-slate-900">{completedTopicsList.length}</p>
          <p className="text-[11px] text-slate-500">
            Out of {branchProgress.totalTopics} branch topics
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-1">
          <span className="text-xs font-medium text-slate-500 flex items-center justify-between">
            Remaining Topics <ListTodo className="w-4 h-4 text-purple-700" />
          </span>
          <p className="text-2xl font-bold text-slate-900">{remainingTopicsList.length}</p>
          <p className="text-[11px] text-slate-500">
            Across {branchProgress.totalSkills} foundation skills
          </p>
        </div>
      </div>

      {/* Daily Learning Tracker + Weekly Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
          <div>
            <h3 className="font-bold text-slate-900 text-base">Daily Learning Tracker</h3>
            <p className="text-xs text-slate-500">
              Select your skill &amp; topic, enter minutes studied, and record a quick reflection.
            </p>
          </div>
          <DailyTrackerForm />
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between">
          <div className="mb-3">
            <h3 className="font-bold text-slate-900 text-base">7-Day Study Consistency</h3>
            <p className="text-xs text-slate-500">Daily minutes recorded this week</p>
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
                />
                <Bar dataKey="minutes" fill="#6d28d9" radius={[6, 6, 0, 0]} maxBarSize={38} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Completed vs Remaining Topics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
          <h3 className="font-bold text-slate-900 text-base">
            Skill Progress Breakdown ({branchProgress.branch.shortName})
          </h3>
          <div className="space-y-3">
            {branchProgress.skillBreakdown.map((entry) => (
              <div key={entry.skill.id} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-800">{entry.skill.title}</span>
                  <span className="text-slate-500">
                    {entry.completedCount}/{entry.totalCount} ({entry.percent}%)
                  </span>
                </div>
                <ProgressBar
                  value={entry.percent}
                  height="h-2"
                  color={entry.status === 'Completed' ? 'emerald' : 'blue'}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
          <h3 className="font-bold text-slate-900 text-base">
            Next Remaining Topics ({remainingTopicsList.length})
          </h3>
          {remainingTopicsList.length > 0 ? (
            <div className="max-h-64 overflow-y-auto space-y-2 pr-1">
              {remainingTopicsList.slice(0, 12).map((t) => (
                <div
                  key={t.id}
                  className="rounded-xl border border-slate-200 px-3 py-2 flex items-center justify-between gap-2 text-xs"
                >
                  <div className="min-w-0">
                    <p className="font-semibold text-slate-800 truncate">{t.title}</p>
                    <p className="text-[11px] text-slate-500">
                      {t.skillTitle} • {t.stage}
                    </p>
                  </div>
                  <span className="text-[11px] text-slate-500 shrink-0">~{t.estimatedMinutes}m</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-emerald-700 font-medium">
              All topics in your current branch roadmap are completed!
            </p>
          )}
        </div>
      </div>

      {/* Activity History Log */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
            <Notebook className="w-4 h-4 text-blue-700" /> Daily Learning Activity Log
          </h3>
          <span className="text-xs text-slate-500">{learningActivities.length} session(s)</span>
        </div>

        {learningActivities.length > 0 ? (
          <div className="divide-y divide-slate-100">
            {learningActivities.map((act) => {
              const skill = getSkillById(act.skillId);
              const topic = getTopicById(act.topicId);
              return (
                <div
                  key={act.id}
                  className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      {skill?.title || act.skillId}
                      {topic ? ` — ${topic.title}` : ''}
                    </p>
                    {act.note && <p className="text-xs text-slate-600 mt-0.5">&ldquo;{act.note}&rdquo;</p>}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-500 shrink-0">
                    {act.completedTopic && (
                      <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold text-[11px]">
                        Completed Topic
                      </span>
                    )}
                    <span className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-800 font-semibold">
                      {act.minutes} mins
                    </span>
                    <span>{act.date}</span>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-slate-300 p-6 text-center text-xs text-slate-500">
            No learning sessions logged yet. Use the Daily Learning Tracker above to log your first
            study block!
          </div>
        )}
      </div>
    </div>
  );
}
