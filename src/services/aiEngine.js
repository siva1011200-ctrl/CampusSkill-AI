import { calculateBranchProgress, calculateStreak, getTodaySummary } from './progressService.js';
import { getResourcesForSkill } from './contentService.js';

/**
 * AI Learning Assistant Engine (Phase 1: Rule-Based Local Guide).
 *
 * IMPORTANT TRANSPARENCY RULE:
 * No external LLM API key is exposed or called in the browser.
 * This engine uses deterministic rules over the student's real profile,
 * branch roadmap, topic completion, daily target, and quiz attempts.
 * A Phase 2 backend proxy hook (`requestExternalAIProxy`) is prepared below.
 */
export const AI_ENGINE_META = {
  mode: 'rule-based-local',
  label: 'Rule-Based Smart Guide (Local Engine)',
  isExternalLLMConnected: false,
  note: 'Powered locally by your branch roadmap, progress history, and verified resource library. External Gemini API integration is prepared for Phase 2 backend deployment.',
};

function pickPreferredResources(resources, skillId, preferredLanguage) {
  const allForSkill = getResourcesForSkill(resources, skillId, 'All');
  if (preferredLanguage === 'Tamil') {
    const tamil = allForSkill.filter((r) => r.language === 'Tamil');
    return tamil.length > 0 ? tamil : allForSkill;
  }
  if (preferredLanguage === 'English') {
    const eng = allForSkill.filter((r) => r.language === 'English');
    return eng.length > 0 ? eng : allForSkill;
  }
  // 'Both': show Tamil first + English reference
  return [...allForSkill].sort((a, b) => (a.language === 'Tamil' ? -1 : b.language === 'Tamil' ? 1 : 0));
}

function extractRequestedMinutes(query, fallbackMinutes) {
  const match = query.match(/(\d{1,3})\s*(min|mins|minutes)/i);
  if (match) {
    const parsed = Number(match[1]);
    if (parsed >= 10 && parsed <= 180) return parsed;
  }
  return fallbackMinutes || 30;
}

export function generateAssistantReply({
  question,
  profile,
  completedTopicIds = [],
  learningActivities = [],
  quizAttempts = [],
  allResources = [],
}) {
  const safeQuestion = (question || '').trim();
  const qLower = safeQuestion.toLowerCase();

  const branchId = profile?.branchId || 'cse';
  const language = profile?.preferredLanguage || 'Both';
  const level = profile?.skillLevel || 'Beginner';
  const dailyTarget = Number(profile?.dailyTargetMinutes) || 30;
  const studentName = profile?.name || 'Student';

  const progress = calculateBranchProgress(branchId, completedTopicIds);
  const streak = calculateStreak(learningActivities);
  const today = getTodaySummary(learningActivities);

  const nextSkill = progress.recommendedNextSkill;
  const nextTopic = progress.recommendedNextTopic;
  const firstSkillEntry = progress.skillBreakdown[0];
  const incompleteSkills = progress.skillBreakdown.filter((s) => s.status !== 'Completed');

  // Determine intent cleanly
  const asksAboutTamil = qLower.includes('tamil') || qLower.includes('resource') || qLower.includes('video') || qLower.includes('playlist');
  const asksAboutTime = qLower.includes('minute') || qLower.includes('today') || qLower.includes('plan') || qLower.includes('schedule');
  const asksAboutStruggle = qLower.includes('struggl') || qLower.includes('hard') || qLower.includes('confus') || qLower.includes('difficult') || qLower.includes('slow');
  const asksAboutPython = qLower.includes('python');
  const asksAboutC = /\bc\b/.test(qLower) || qLower.includes('c programming') || qLower.includes('operators');
  const asksAboutFirst = qLower.includes('first') || qLower.includes('start') || qLower.includes('begin');

  // Identify target skill for recommendations
  let focusSkillEntry =
    progress.skillBreakdown.find((s) => s.skill.id === nextSkill?.id) || firstSkillEntry;

  if (asksAboutPython) {
    const pyEntry = progress.skillBreakdown.find((s) => s.skill.id.includes('python'));
    if (pyEntry) focusSkillEntry = pyEntry;
  } else if (asksAboutC) {
    const cEntry = progress.skillBreakdown.find((s) => s.skill.id.includes('c-'));
    if (cEntry) focusSkillEntry = cEntry;
  }

  const focusSkill = focusSkillEntry?.skill || nextSkill;
  const focusTopic = focusSkillEntry?.nextTopic || focusSkillEntry?.topics?.[0] || nextTopic;
  const recommendedResources = focusSkill
    ? pickPreferredResources(allResources, focusSkill.id, language).slice(0, 3)
    : [];

  const minutesToPlan = extractRequestedMinutes(safeQuestion, dailyTarget);

  let headline = '';
  let summary = '';
  let actionSteps = [];
  let encouragement = '';

  if (asksAboutStruggle) {
    headline = `Gentle Reset Plan for ${studentName} (${progress.branch.shortName})`;
    summary = `Every first-year engineering student feels stuck at the start—coding is a skill like cycling, not memorisation. Since your current level is ${level} and you prefer ${language}, let's shrink today's session into one tiny, stress-free win.`;
    actionSteps = [
      `Focus ONLY on one topic today: "${focusTopic?.title || focusSkill?.title}" (${focusSkill?.title}).`,
      `Watch 10–15 minutes of a beginner explanation first—don't try to finish an entire 4-hour video in one sitting.`,
      `Dry-run 1 tiny example on paper or type it yourself instead of copy-pasting.`,
      `Spend 5 minutes in the Practice Zone with beginner MCQs to build confidence.`,
    ];
    encouragement = `Consistency beats intensity: even 15 focused minutes today puts you ahead of yesterday.`;
  } else if (asksAboutTamil) {
    const tamilMatches = allResources.filter(
      (r) => r.language === 'Tamil' && (!focusSkill || r.skillIds.includes(focusSkill.id))
    );
    headline = `Curated ${language === 'English' ? 'Learning' : 'Tamil & Bilingual'} Resources for ${focusSkill?.title || progress.branch.shortName}`;
    summary =
      tamilMatches.length > 0
        ? `We found ${tamilMatches.length} verified Tamil resource(s) matching ${focusSkill?.title}. Remember: we only list verified links here.`
        : `Verified Tamil links for "${focusSkill?.title}" are coming soon to our library! Meanwhile, check the verified bilingual/English notes or add your own trusted playlist in Learning Resources.`;
    actionSteps = [
      `Start with the recommended resource cards attached below for ${focusSkill?.title}.`,
      `Pair Tamil video explanations with reading the English topic objectives on your Roadmap so exam terminology stays familiar.`,
      `Log your watched minutes in the Daily Tracker right after finishing.`,
    ];
    encouragement = `Learning concepts in your mother tongue first is one of the fastest ways to master engineering logic.`;
  } else if (asksAboutTime) {
    const watchMins = Math.max(10, Math.round(minutesToPlan * 0.5));
    const practiceMins = Math.max(5, Math.round(minutesToPlan * 0.35));
    const reviewMins = Math.max(5, minutesToPlan - watchMins - practiceMins);

    headline = `Your ${minutesToPlan}-Minute Study Plan Today`;
    summary = `Based on your ${progress.branch.shortName} roadmap (${progress.overallPercent}% completed overall) and ${today.todayMinutes} mins logged so far today, here is your optimal ${minutesToPlan}-minute sprint:`;
    actionSteps = [
      `Minutes 1–${watchMins}: Study "${focusTopic?.title || 'Core Concept'}" under ${focusSkill?.title}.`,
      `Minutes ${watchMins + 1}–${watchMins + practiceMins}: Complete the hands-on task — "${focusTopic?.practiceTasks?.[0] || 'Write and test 1 small snippet'}".`,
      `Final ${reviewMins} mins: Check off the topic in My Roadmap and save a 1-line note in the Daily Tracker.`,
    ];
    encouragement =
      streak > 0
        ? `You're on a ${streak}-day learning streak—log today's session to keep it alive!`
        : `Completing this ${minutesToPlan}-minute block starts a fresh Day 1 streak today!`;
  } else if (asksAboutPython) {
    const pyTopics = focusSkillEntry?.topics || [];
    const pyNext = focusSkillEntry?.nextTopic || pyTopics[0];
    headline = `How to Start Python Step-by-Step (${progress.branch.shortName})`;
    summary = `Python is the cleanest language for first-year students. You have completed ${focusSkillEntry?.completedCount || 0} of ${focusSkillEntry?.totalCount || 0} Python topics on your roadmap.`;
    actionSteps = [
      `Next Topic: "${pyNext?.title || 'Introduction & Variables in Python'}" (${pyNext?.estimatedMinutes || 30} mins).`,
      `Simple focus: ${pyNext?.simpleExplanation || 'Start with variables, print(), input(), and indentation.'}`,
      `Practice right away: ${pyNext?.practiceTasks?.[0] || 'Print a formatted student intro script.'}`,
      `Try the "Python Programming — Core Syntax, Lists & Functions" quiz in Practice Zone after finishing.`,
    ];
    encouragement = `Avoid jumping straight into big frameworks—master loops, lists, and functions first.`;
  } else if (asksAboutC && qLower.includes('operator')) {
    const conditionalsTopic = focusSkillEntry?.topics?.find((t) => t.id === 'c-conditionals');
    headline = `Great Progress on C Operators! What Comes Next`;
    summary = `Once you understand arithmetic (+, -, *, /, %), relational, and logical operators in C, the natural next step is teaching your program to make decisions!`;
    actionSteps = [
      `Next Topic: "${conditionalsTopic?.title || 'Conditional statements'}" (if, else if, else, and switch-case).`,
      `Why it connects: Every if (...) condition uses the relational and logical operators you just learnt!`,
      `Practice Task: ${conditionalsTopic?.practiceTasks?.[0] || 'Build a student grade calculator using if-else.'}`,
      `After conditionals, move directly to Loops (for / while).`,
    ];
    encouragement = `You've finished the foundation syntax—decision-making and loops are where real programs come alive!`;
  } else if (asksAboutFirst) {
    const startSkill = progress.skillBreakdown[0];
    const startTopic = startSkill?.nextTopic || startSkill?.topics?.[0];
    headline = `Where to Start as a ${progress.branch.shortName} First-Year Student`;
    summary = `Your ${progress.branch.name} roadmap has ${progress.totalSkills} tailored foundation skills. Your recommended #1 starting skill is **${startSkill?.skill.title}**.`;
    actionSteps = [
      `Step 1: Open "${startSkill?.skill.title}" in My Learning Roadmap.`,
      `Step 2: Begin Topic #1 — "${startTopic?.title}" (about ${startTopic?.estimatedMinutes || 25} mins).`,
      `Step 3: Use the ${language} resources linked below and complete the practice task.`,
      `Step 4: Aim for your daily goal of ${dailyTarget} minutes rather than cramming on weekends.`,
    ];
    encouragement = `Starting in the right order prevents overwhelm. One topic a day builds massive confidence in 30 days.`;
  } else {
    const latestQuiz = quizAttempts[0];
    headline = `Personalised Next-Step Guidance for ${studentName}`;
    summary = `You are currently at **${progress.overallPercent}%** overall progress in **${progress.branch.shortName}** (${progress.completedTopics}/${progress.totalTopics} topics completed, ${incompleteSkills.length} skill(s) remaining).`;
    actionSteps = [
      nextTopic
        ? `Recommended Next Topic: "${nextTopic.title}" inside ${nextSkill?.title} (${nextTopic.estimatedMinutes} mins).`
        : `You've completed all listed topics in your branch! Revisit Practice Zone quizzes or explore another branch's skills.`,
      `Daily Target Check: You have logged ${today.todayMinutes} / ${dailyTarget} minutes today.`,
      latestQuiz
        ? `Recent Practice Score: ${latestQuiz.percentage}% (${latestQuiz.score}/${latestQuiz.total}). Review explanations for any missed concepts.`
        : `Take your first quick diagnostic quiz in the Practice Zone to benchmark your foundation.`,
      `Use the Daily Tracker to record a short note on what clicked today.`,
    ];
    encouragement = `Steady ${dailyTarget}-minute daily habits will make your upcoming semester labs feel effortless.`;
  }

  return {
    id: `ai-${Date.now()}`,
    mode: AI_ENGINE_META.mode,
    headline,
    summary,
    actionSteps,
    encouragement,
    focusSkill,
    focusTopic,
    recommendedResources,
    snapshot: {
      branchName: progress.branch.shortName,
      overallPercent: progress.overallPercent,
      streak,
      todayMinutes: today.todayMinutes,
      dailyTarget,
      preferredLanguage: language,
    },
    createdAt: new Date().toISOString(),
  };
}

/**
 * Phase 2 Backend Adapter Stub:
 * When a secure backend endpoint (e.g. Vercel Serverless Function /api/ai) is deployed,
 * requests can be routed here without placing Gemini API keys in frontend JS.
 */
export async function requestExternalAIProxy() {
  return {
    connected: false,
    reason: 'External LLM proxy is not configured in Phase 1 prototype. Using Rule-Based Smart Guide.',
  };
}
