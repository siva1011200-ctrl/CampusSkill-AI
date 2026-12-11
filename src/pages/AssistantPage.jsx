import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bot,
  Cpu,
  ExternalLink,
  Info,
  Send,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { useStudent } from '../context/StudentContext';
import { AI_ENGINE_META, generateAssistantReply } from '../services/aiEngine';

const QUICK_PROMPTS = [
  'What should I learn first?',
  'I am a beginner. How do I start Python?',
  'I completed C operators. What should I learn next?',
  'I have only 30 minutes today. What should I study?',
  'I am struggling with programming. Give me a simple practice plan.',
  'Which Tamil resources should I use?',
  'How can I improve my foundation skills?',
];

export function AssistantPage() {
  const {
    profile,
    completedTopicIds,
    learningActivities,
    quizAttempts,
    allResources,
    branchProgress,
    streak,
    todaySummary,
    aiHistory,
    addAiExchange,
    clearAiHistory,
  } = useStudent();

  const [input, setInput] = useState('');

  const handleAsk = (questionText) => {
    const trimmed = (questionText ?? input).trim();
    if (!trimmed) return;

    const reply = generateAssistantReply({
      question: trimmed,
      profile,
      completedTopicIds,
      learningActivities,
      quizAttempts,
      allResources,
    });

    addAiExchange(trimmed, reply);
    setInput('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleAsk(input);
  };

  return (
    <div className="space-y-6">
      {/* Transparent Engine Status Banner */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-800 to-purple-700 text-white flex items-center justify-center shrink-0">
            <Bot className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-lg font-bold text-slate-900">AI Learning Assistant</h2>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-purple-50 border border-purple-200 text-purple-800 text-[11px] font-semibold">
                <Cpu className="w-3 h-3" /> {AI_ENGINE_META.label}
              </span>
            </div>
            <p className="text-xs text-slate-600 max-w-2xl leading-relaxed">
              {AI_ENGINE_META.note}
            </p>
          </div>
        </div>

        {aiHistory.length > 0 && (
          <button
            type="button"
            onClick={clearAiHistory}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-600 hover:bg-slate-50 cursor-pointer shrink-0"
          >
            <Trash2 className="w-3.5 h-3.5" /> Clear Chat
          </button>
        )}
      </div>

      {/* Live Student Context Bar */}
      <div className="rounded-xl bg-slate-900 text-slate-100 px-4 py-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
        <span className="font-semibold text-blue-300 inline-flex items-center gap-1.5">
          <Info className="w-3.5 h-3.5" /> Engine Reading Live Context:
        </span>
        <span>
          Branch: <strong className="text-white">{branchProgress.branch.shortName}</strong>
        </span>
        <span>
          Language: <strong className="text-white">{profile?.preferredLanguage || 'Both'}</strong>
        </span>
        <span>
          Level: <strong className="text-white">{profile?.skillLevel || 'Beginner'}</strong>
        </span>
        <span>
          Progress: <strong className="text-white">{branchProgress.overallPercent}%</strong>
        </span>
        <span>
          Today: <strong className="text-white">{todaySummary.todayMinutes}m</strong> /{' '}
          {profile?.dailyTargetMinutes || 30}m
        </span>
        <span>
          Streak: <strong className="text-white">{streak}d</strong>
        </span>
      </div>

      {/* Quick Prompts */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Try a Common First-Year Student Question
        </h3>
        <div className="flex flex-wrap gap-2">
          {QUICK_PROMPTS.map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => handleAsk(q)}
              className="px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-blue-50 hover:border-blue-300 hover:text-blue-900 text-xs font-medium text-slate-700 transition-colors cursor-pointer text-left"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Conversation History */}
      <div className="space-y-4">
        {aiHistory.length === 0 ? (
          <div className="bg-white border border-dashed border-slate-300 rounded-2xl p-8 text-center space-y-2">
            <Sparkles className="w-6 h-6 text-purple-700 mx-auto" />
            <h4 className="text-sm font-bold text-slate-900">
              Ask your personalised study question below
            </h4>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              Every recommendation adapts dynamically to your branch ({branchProgress.branch.shortName}
              ), completed topics ({branchProgress.completedTopics}), and daily study target.
            </p>
          </div>
        ) : (
          aiHistory.map((item) => {
            if (item.role === 'user') {
              return (
                <div key={item.id} className="flex justify-end">
                  <div className="max-w-xl rounded-2xl rounded-br-xs bg-blue-800 text-white px-4 py-3 text-sm shadow-xs">
                    {item.text}
                  </div>
                </div>
              );
            }

            const reply = item.reply || {};
            return (
              <div key={item.id} className="flex justify-start">
                <div className="max-w-3xl w-full bg-white border border-slate-200 rounded-2xl rounded-bl-xs p-5 space-y-4 shadow-xs">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-purple-700">
                        Rule-Based Recommendation
                      </span>
                      <h4 className="font-bold text-slate-900 text-base mt-0.5">
                        {reply.headline}
                      </h4>
                    </div>
                  </div>

                  <p className="text-sm text-slate-700 leading-relaxed">{reply.summary}</p>

                  {reply.actionSteps?.length > 0 && (
                    <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-2">
                      <h5 className="text-xs font-bold text-slate-800 uppercase tracking-wide">
                        Recommended Action Plan
                      </h5>
                      <ol className="space-y-1.5 text-xs text-slate-700 list-decimal pl-4">
                        {reply.actionSteps.map((step, i) => (
                          <li key={i} className="leading-relaxed">
                            {step}
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}

                  {reply.recommendedResources?.length > 0 && (
                    <div className="space-y-2">
                      <h5 className="text-xs font-bold text-slate-800">
                        Matched Verified Library Resources ({reply.snapshot?.preferredLanguage})
                      </h5>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {reply.recommendedResources.map((res) => (
                          <a
                            key={res.id}
                            href={res.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-xl border border-slate-200 p-3 hover:border-blue-400 transition-colors flex items-start justify-between gap-2"
                          >
                            <div className="min-w-0">
                              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-purple-50 text-purple-800">
                                {res.language} • {res.type}
                              </span>
                              <p className="text-xs font-semibold text-slate-900 mt-1 truncate">
                                {res.title}
                              </p>
                              <p className="text-[11px] text-slate-500">{res.channelName}</p>
                            </div>
                            <ExternalLink className="w-3.5 h-3.5 text-blue-700 shrink-0 mt-1" />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
                    <p className="text-xs text-emerald-700 font-medium">{reply.encouragement}</p>
                    {reply.focusSkill && (
                      <Link
                        to={`/roadmap/${reply.focusSkill.id}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-blue-800 hover:underline"
                      >
                        Open {reply.focusSkill.title} <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Input Bar */}
      <form
        onSubmit={handleSubmit}
        className="bg-white border border-slate-200 rounded-2xl p-3 flex items-center gap-2 sticky bottom-4 shadow-sm"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask e.g., 'I have 45 minutes today, what should I study next?'"
          className="flex-1 px-3 py-2 text-sm text-slate-900 focus:outline-none"
        />
        <button
          type="submit"
          disabled={!input.trim()}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-800 hover:bg-blue-900 disabled:bg-slate-300 text-white text-xs font-semibold transition-colors cursor-pointer"
        >
          Ask Guide <Send className="w-3.5 h-3.5" />
        </button>
      </form>
    </div>
  );
}
