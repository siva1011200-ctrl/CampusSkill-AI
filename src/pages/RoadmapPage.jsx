import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  Clock,
  Info,
  ListChecks,
  NotebookPen,
  PlayCircle,
} from 'lucide-react';
import { ProgressBar } from '../components/common/ProgressBar';
import { ResourceCard } from '../components/common/ResourceCard';
import { SkillIcon } from '../components/common/SkillIcon';
import { useStudent } from '../context/StudentContext';
import { SKILL_STAGES, getSkillById } from '../data/skills';
import { getTopicsForSkill } from '../data/topics';
import { getResourcesForSkill } from '../services/contentService';

export function RoadmapPage() {
  const { skillId } = useParams();

  if (skillId) {
    return <SkillDetailView skillId={skillId} />;
  }
  return <BranchRoadmapOverview />;
}

function BranchRoadmapOverview() {
  const { branchProgress, profile } = useStudent();

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold text-purple-700">
            {branchProgress.branch.name}
          </span>
          <h2 className="text-xl font-bold text-slate-900 mt-0.5">My Learning Roadmap</h2>
          <p className="text-sm text-slate-600 mt-1">
            Follow skills in order from Beginner to Advanced Foundation.{' '}
            {!profile && 'Set up your profile anytime to switch branches.'}
          </p>
        </div>

        <div className="min-w-[200px] space-y-1.5">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="text-slate-600">Overall Completion</span>
            <span className="text-blue-800">{branchProgress.overallPercent}%</span>
          </div>
          <ProgressBar value={branchProgress.overallPercent} height="h-2.5" />
          <p className="text-[11px] text-slate-500">
            {branchProgress.completedTopics} of {branchProgress.totalTopics} topics completed
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {branchProgress.skillBreakdown.map((entry, idx) => (
          <div
            key={entry.skill.id}
            className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between gap-4 hover:border-blue-300 transition-all"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-800 flex items-center justify-center shrink-0">
                    <SkillIcon name={entry.skill.iconName} className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-semibold text-slate-400">
                      STEP 0{idx + 1} • {entry.skill.category}
                    </span>
                    <h3 className="font-bold text-slate-900 text-base">{entry.skill.title}</h3>
                  </div>
                </div>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-xs font-semibold shrink-0 ${
                    entry.status === 'Completed'
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : entry.status === 'In Progress'
                      ? 'bg-blue-50 text-blue-800 border border-blue-200'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {entry.status}
                </span>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed">
                {entry.skill.shortDescription}
              </p>

              <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3 text-xs text-slate-600">
                <span className="font-semibold text-slate-800">Why it matters: </span>
                {entry.skill.whyItMatters}
              </div>
            </div>

            <div className="space-y-3 pt-2 border-t border-slate-100">
              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-600">
                    {entry.completedCount} / {entry.totalCount} topics done
                  </span>
                  <span className="font-bold text-slate-900">{entry.percent}%</span>
                </div>
                <ProgressBar
                  value={entry.percent}
                  height="h-2"
                  color={entry.status === 'Completed' ? 'emerald' : 'blue'}
                />
              </div>

              <Link
                to={`/roadmap/${entry.skill.id}`}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-blue-900 text-white text-xs font-semibold transition-colors"
              >
                {entry.nextTopic ? `Continue: ${entry.nextTopic.title}` : 'Review Skill Topics'}
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SkillDetailView({ skillId }) {
  const skill = getSkillById(skillId);
  const {
    completedTopicIds,
    topicNotes,
    allResources,
    toggleTopicCompletion,
    saveTopicNote,
    profile,
  } = useStudent();

  const [langFilter, setLangFilter] = useState(
    profile?.preferredLanguage === 'Tamil' || profile?.preferredLanguage === 'English'
      ? profile.preferredLanguage
      : 'All'
  );
  const [expandedTopicId, setExpandedTopicId] = useState(null);

  if (!skill) {
    return (
      <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-3">
        <h2 className="text-lg font-bold text-slate-900">Skill not found</h2>
        <Link
          to="/roadmap"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-800 hover:underline"
        >
          <ArrowLeft className="w-4 h-4" /> Back to My Learning Roadmap
        </Link>
      </div>
    );
  }

  const topics = getTopicsForSkill(skill.id);
  const completedSet = new Set(completedTopicIds);
  const completedCount = topics.filter((t) => completedSet.has(t.id)).length;
  const percent = topics.length > 0 ? Math.round((completedCount / topics.length) * 100) : 0;
  const firstIncompleteTopicId =
    topics.find((t) => !completedSet.has(t.id))?.id || topics[0]?.id || null;

  const skillResources = getResourcesForSkill(allResources, skill.id, langFilter);
  const tamilResourcesCount = getResourcesForSkill(allResources, skill.id, 'Tamil').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
        <Link
          to="/roadmap"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-blue-800"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to My Learning Roadmap
        </Link>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-800 flex items-center justify-center shrink-0">
              <SkillIcon name={skill.iconName} className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-semibold text-purple-700">{skill.category}</span>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">{skill.title}</h2>
              <p className="text-sm text-slate-600 mt-1 max-w-2xl">{skill.shortDescription}</p>
            </div>
          </div>

          <div className="min-w-[210px] rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-1.5">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="text-slate-600">Skill Mastery</span>
              <span className="text-blue-800">{percent}%</span>
            </div>
            <ProgressBar value={percent} height="h-2" />
            <p className="text-[11px] text-slate-500">
              {completedCount} of {topics.length} topics • ~{skill.estimatedHours}h total
            </p>
          </div>
        </div>
      </div>

      {/* Stage-wise Topics */}
      <div className="space-y-6">
        {SKILL_STAGES.map((stageName) => {
          const stageTopics = topics.filter((t) => t.stage === stageName);
          if (stageTopics.length === 0) return null;

          const stageDone = stageTopics.filter((t) => completedSet.has(t.id)).length;

          return (
            <section
              key={stageName}
              className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2.5">
                  <span
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                      stageName === 'Beginner'
                        ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                        : stageName === 'Intermediate'
                        ? 'bg-blue-50 text-blue-800 border border-blue-200'
                        : 'bg-purple-50 text-purple-800 border border-purple-200'
                    }`}
                  >
                    {stageName}
                  </span>
                  <h3 className="font-bold text-slate-900 text-base">
                    {stageName} Stage Topics
                  </h3>
                </div>
                <span className="text-xs font-medium text-slate-500">
                  {stageDone} / {stageTopics.length} completed
                </span>
              </div>

              <div className="space-y-3">
                {stageTopics.map((topic) => {
                  const isDone = completedSet.has(topic.id);
                  const isExpanded =
                    expandedTopicId === null
                      ? topic.id === firstIncompleteTopicId
                      : expandedTopicId === topic.id;
                  const topicResources = topic.recommendedResourceIds
                    .map((rid) => allResources.find((r) => r.id === rid))
                    .filter(Boolean);

                  return (
                    <div
                      key={topic.id}
                      className={`rounded-xl border transition-all ${
                        isDone
                          ? 'border-emerald-200 bg-emerald-50/25'
                          : 'border-slate-200 bg-white'
                      }`}
                    >
                      <div className="p-4 flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3 min-w-0">
                          <button
                            type="button"
                            onClick={() => toggleTopicCompletion(topic.id)}
                            className="mt-0.5 text-slate-400 hover:text-emerald-600 cursor-pointer shrink-0"
                            aria-label={`Mark ${topic.title} as ${isDone ? 'incomplete' : 'complete'}`}
                          >
                            {isDone ? (
                              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                            ) : (
                              <Circle className="w-5 h-5" />
                            )}
                          </button>

                          <div className="min-w-0">
                            <button
                              type="button"
                              onClick={() =>
                                setExpandedTopicId(isExpanded ? '' : topic.id)
                              }
                              className="text-left cursor-pointer group"
                            >
                              <h4
                                className={`font-semibold text-sm group-hover:text-blue-800 ${
                                  isDone ? 'text-slate-700 line-through decoration-slate-400' : 'text-slate-900'
                                }`}
                              >
                                {topic.order}. {topic.title}
                              </h4>
                              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                                {topic.simpleExplanation}
                              </p>
                            </button>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-slate-100 text-slate-600 text-[11px] font-medium">
                            <Clock className="w-3 h-3" /> {topic.estimatedMinutes}m
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedTopicId(isExpanded ? '' : topic.id)
                            }
                            className="text-xs font-semibold text-blue-800 hover:underline px-2 py-1 cursor-pointer"
                          >
                            {isExpanded ? 'Hide' : 'Details'}
                          </button>
                        </div>
                      </div>

                      {isExpanded && (
                        <div className="px-4 pb-4 pt-2 border-t border-slate-100 space-y-4 ml-8">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-1.5">
                              <h5 className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                                <ListChecks className="w-3.5 h-3.5 text-blue-700" />
                                Learning Objectives
                              </h5>
                              <ul className="space-y-1 text-xs text-slate-600 list-disc pl-4">
                                {topic.learningObjectives.map((obj) => (
                                  <li key={obj}>{obj}</li>
                                ))}
                              </ul>
                            </div>

                            <div className="space-y-1.5">
                              <h5 className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                                <BookOpen className="w-3.5 h-3.5 text-purple-700" />
                                Practice Tasks
                              </h5>
                              <ul className="space-y-1 text-xs text-slate-600 list-disc pl-4">
                                {topic.practiceTasks.map((task) => (
                                  <li key={task}>{task}</li>
                                ))}
                              </ul>
                            </div>
                          </div>

                          {topicResources.length > 0 && (
                            <div className="space-y-1.5">
                              <h5 className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                                <PlayCircle className="w-3.5 h-3.5 text-emerald-700" />
                                Recommended Videos / Notes
                              </h5>
                              <div className="flex flex-wrap gap-2">
                                {topicResources.map((res) => (
                                  <a
                                    key={res.id}
                                    href={res.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:border-blue-400 text-xs font-medium text-blue-800"
                                  >
                                    <span>[{res.language}]</span> {res.title} ↗
                                  </a>
                                ))}
                              </div>
                            </div>
                          )}

                          <div className="space-y-1.5">
                            <label className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                              <NotebookPen className="w-3.5 h-3.5 text-slate-600" />
                              Your Personal Learning Note
                            </label>
                            <input
                              type="text"
                              value={topicNotes[topic.id] || ''}
                              onChange={(e) => saveTopicNote(topic.id, e.target.value)}
                              placeholder="Write key syntax, doubts, or what you understood..."
                              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      {/* Skill Learning Resources Section */}
      <section className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-bold text-slate-900 text-base">
              Tamil &amp; English Resources for {skill.title}
            </h3>
            <p className="text-xs text-slate-500">
              Verified playlists and full courses open safely in a new tab.
            </p>
          </div>

          <div className="inline-flex rounded-lg border border-slate-200 p-0.5 bg-slate-50">
            {['All', 'Tamil', 'English'].map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => setLangFilter(lang)}
                className={`px-3 py-1 rounded-md text-xs font-semibold cursor-pointer transition-colors ${
                  langFilter === lang
                    ? 'bg-white text-blue-800 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {lang}
              </button>
            ))}
          </div>
        </div>

        {tamilResourcesCount === 0 && (langFilter === 'Tamil' || langFilter === 'All') && (
          <div className="rounded-xl bg-amber-50 border border-amber-200 p-3.5 text-xs text-amber-900 flex items-start gap-2">
            <Info className="w-4 h-4 shrink-0 mt-0.5 text-amber-700" />
            <div>
              <span className="font-semibold">Tamil resources coming soon</span> for {skill.title}.
              We never fabricate unverified YouTube URLs—you can also add your own trusted playlist
              in the{' '}
              <Link to="/resources" className="underline font-semibold">
                Learning Resources Manager
              </Link>
              .
            </div>
          </div>
        )}

        {skillResources.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {skillResources.map((res) => (
              <ResourceCard key={res.id} resource={res} />
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-slate-300 p-6 text-center text-xs text-slate-500 space-y-2">
            <p>
              No {langFilter !== 'All' ? langFilter : ''} resources verified yet for {skill.title}.
            </p>
            <Link
              to="/resources"
              className="inline-block font-semibold text-blue-800 hover:underline"
            >
              Add a curated resource link in Learning Resources →
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}
