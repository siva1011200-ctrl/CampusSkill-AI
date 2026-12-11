import { useState } from 'react';
import { CheckCircle2, Clock } from 'lucide-react';
import { useStudent } from '../../context/StudentContext';
import { getSkillsForBranch } from '../../data/skills';
import { getTopicsForSkill } from '../../data/topics';

export function DailyTrackerForm({ defaultSkillId = '', defaultTopicId = '', onLogged }) {
  const { branchProgress, logLearningActivity } = useStudent();
  const branchSkills = getSkillsForBranch(branchProgress.branch);

  const initialSkillId =
    defaultSkillId || branchProgress.recommendedNextSkill?.id || branchSkills[0]?.id || '';
  const initialTopics = getTopicsForSkill(initialSkillId);

  const [skillId, setSkillId] = useState(initialSkillId);
  const [topicId, setTopicId] = useState(
    defaultTopicId || branchProgress.recommendedNextTopic?.id || initialTopics[0]?.id || ''
  );
  const [minutes, setMinutes] = useState(30);
  const [note, setNote] = useState('');
  const [markCompleted, setMarkCompleted] = useState(true);
  const [feedback, setFeedback] = useState(null);

  const topics = getTopicsForSkill(skillId);
  const validTopicId = topics.some((t) => t.id === topicId) ? topicId : topics[0]?.id || '';

  const handleSkillChange = (nextSkillId) => {
    setSkillId(nextSkillId);
    const nextTopics = getTopicsForSkill(nextSkillId);
    setTopicId(nextTopics[0]?.id || '');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const res = logLearningActivity({
      skillId,
      topicId: validTopicId,
      minutes,
      note,
      markCompleted,
    });
    if (!res.ok) {
      setFeedback({ type: 'error', text: res.error });
      return;
    }
    setNote('');
    setFeedback({
      type: 'success',
      text: `Logged ${minutes} mins${markCompleted && validTopicId ? ' & marked topic completed' : ''}!`,
    });
    if (onLogged) onLogged(res.entry);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1">Skill</label>
          <select
            value={skillId}
            onChange={(e) => handleSkillChange(e.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
          >
            {branchSkills.map((skill) => (
              <option key={skill.id} value={skill.id}>
                {skill.title}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1">Topic</label>
          <select
            value={validTopicId}
            onChange={(e) => setTopicId(e.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
          >
            {topics.map((topic) => (
              <option key={topic.id} value={topic.id}>
                [{topic.stage}] {topic.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1">
            Minutes Studied
          </label>
          <div className="relative">
            <Clock className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="number"
              min="1"
              max="360"
              value={minutes}
              onChange={(e) => setMinutes(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white pl-9 pr-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
            />
          </div>
        </div>

        <div className="sm:col-span-2">
          <label className="block text-xs font-medium text-slate-700 mb-1">
            Short Learning Note (optional)
          </label>
          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="e.g., Practised scanf & modulo operator in C"
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <label className="inline-flex items-center gap-2 text-xs text-slate-700 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={markCompleted}
            onChange={(e) => setMarkCompleted(e.target.checked)}
            className="rounded border-slate-300 text-blue-700 focus:ring-blue-600"
          />
          Mark selected topic as completed
        </label>

        <button
          type="submit"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-blue-800 hover:bg-blue-900 text-white text-xs font-semibold transition-colors cursor-pointer"
        >
          <CheckCircle2 className="w-4 h-4" /> Log Learning Activity
        </button>
      </div>

      {feedback && (
        <div
          className={`text-xs px-3 py-2 rounded-lg ${
            feedback.type === 'error'
              ? 'bg-rose-50 text-rose-700 border border-rose-200'
              : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
          }`}
        >
          {feedback.text}
        </div>
      )}
    </form>
  );
}
