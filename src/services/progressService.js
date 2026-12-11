import { getBranchById } from '../data/branches.js';
import { getSkillsForBranch } from '../data/skills.js';
import { getTopicsForSkill } from '../data/topics.js';

/**
 * Formats a Date object as YYYY-MM-DD in the user's local timezone.
 */
export function getLocalDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Computes real progress metrics for a student's selected branch.
 * Zero hardcoded demo percentages — derived strictly from completedTopicIds.
 */
export function calculateBranchProgress(branchId, completedTopicIds = []) {
  const branch = getBranchById(branchId);
  const skills = getSkillsForBranch(branch);
  const completedSet = new Set(completedTopicIds);

  let totalTopics = 0;
  let completedTopics = 0;
  let completedSkillsCount = 0;
  let inProgressSkillsCount = 0;

  const skillBreakdown = skills.map((skill) => {
    const topics = getTopicsForSkill(skill.id);
    const doneCount = topics.filter((t) => completedSet.has(t.id)).length;
    const totalCount = topics.length;
    const percent = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;

    totalTopics += totalCount;
    completedTopics += doneCount;

    let status = 'Not Started';
    if (totalCount > 0 && doneCount === totalCount) {
      status = 'Completed';
      completedSkillsCount += 1;
    } else if (doneCount > 0) {
      status = 'In Progress';
      inProgressSkillsCount += 1;
    }

    const nextTopic = topics.find((t) => !completedSet.has(t.id)) || null;

    return {
      skill,
      topics,
      completedCount: doneCount,
      totalCount,
      percent,
      status,
      nextTopic,
    };
  });

  const overallPercent = totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0;

  // Recommend first in-progress skill, otherwise first not-started skill
  const recommendedSkillEntry =
    skillBreakdown.find((s) => s.status === 'In Progress') ||
    skillBreakdown.find((s) => s.status === 'Not Started') ||
    skillBreakdown[0] ||
    null;

  return {
    branch,
    totalSkills: skills.length,
    completedSkillsCount,
    inProgressSkillsCount,
    notStartedSkillsCount: Math.max(0, skills.length - completedSkillsCount - inProgressSkillsCount),
    totalTopics,
    completedTopics,
    overallPercent,
    skillBreakdown,
    recommendedNextSkill: recommendedSkillEntry?.skill || null,
    recommendedNextTopic: recommendedSkillEntry?.nextTopic || null,
  };
}

/**
 * Computes consecutive-day learning streak from recorded activities.
 */
export function calculateStreak(learningActivities = []) {
  if (!learningActivities.length) return 0;

  const activeDays = new Set(
    learningActivities.filter((a) => Number(a.minutes) > 0 || a.completedTopic).map((a) => a.date)
  );

  if (activeDays.size === 0) return 0;

  const today = new Date();
  const todayKey = getLocalDateKey(today);

  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);
  const yesterdayKey = getLocalDateKey(yesterday);

  // Streak is active if student studied today or yesterday
  let cursor = null;
  if (activeDays.has(todayKey)) {
    cursor = new Date(today);
  } else if (activeDays.has(yesterdayKey)) {
    cursor = new Date(yesterday);
  } else {
    return 0;
  }

  let streak = 0;
  while (cursor) {
    const key = getLocalDateKey(cursor);
    if (activeDays.has(key)) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
    } else {
      break;
    }
  }
  return streak;
}

/**
 * Returns a 7-day activity breakdown for Recharts charts.
 */
export function getWeeklyActivitySeries(learningActivities = []) {
  const days = [];
  const today = new Date();

  for (let offset = 6; offset >= 0; offset -= 1) {
    const d = new Date(today);
    d.setDate(today.getDate() - offset);
    const dateKey = getLocalDateKey(d);
    const label = d.toLocaleDateString('en-US', { weekday: 'short' });

    const dayLogs = learningActivities.filter((a) => a.date === dateKey);
    const minutes = dayLogs.reduce((sum, item) => sum + (Number(item.minutes) || 0), 0);
    const tasksCompleted = dayLogs.filter((item) => item.completedTopic).length;

    days.push({
      day: label,
      dateKey,
      minutes,
      tasksCompleted,
    });
  }

  return days;
}

export function getTodaySummary(learningActivities = []) {
  const todayKey = getLocalDateKey(new Date());
  const todayLogs = learningActivities.filter((a) => a.date === todayKey);
  const todayMinutes = todayLogs.reduce((sum, item) => sum + (Number(item.minutes) || 0), 0);
  const todayTasksCount = todayLogs.filter((item) => item.completedTopic).length;

  const totalMinutesAllTime = learningActivities.reduce(
    (sum, item) => sum + (Number(item.minutes) || 0),
    0
  );

  return {
    todayKey,
    todayLogs,
    todayMinutes,
    todayTasksCount,
    totalMinutesAllTime,
  };
}
