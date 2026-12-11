import { BRANCHES } from '../data/branches.js';
import { QUIZ_QUESTIONS, QUIZ_SETS } from '../data/quizzes.js';
import { VERIFIED_RESOURCES } from '../data/resources.js';
import { SKILLS } from '../data/skills.js';
import { TOPICS } from '../data/topics.js';

/**
 * Validates external URLs to prevent unsafe protocols (e.g. javascript:).
 */
export function isSafeHttpUrl(url) {
  if (!url || typeof url !== 'string') return false;
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

/**
 * Merges default verified resources with student/admin custom resources,
 * respecting any removed default IDs or custom edits.
 */
export function getMergedResources(customResources = [], removedDefaultIds = []) {
  const removedSet = new Set(removedDefaultIds);
  const customMap = new Map(customResources.map((r) => [r.id, r]));

  const baseList = VERIFIED_RESOURCES.filter((r) => !removedSet.has(r.id)).map((r) =>
    customMap.has(r.id) ? { ...r, ...customMap.get(r.id) } : r
  );

  const baseIds = new Set(VERIFIED_RESOURCES.map((r) => r.id));
  const newlyAdded = customResources.filter((r) => !baseIds.has(r.id));

  return [...baseList, ...newlyAdded];
}

/**
 * Filters resources for a given skill and language preference.
 */
export function getResourcesForSkill(
  allResources,
  skillId,
  languageFilter = 'All'
) {
  return allResources.filter((res) => {
    const matchesSkill = !skillId || res.skillIds.includes(skillId);
    const matchesLang =
      languageFilter === 'All' ||
      res.language.toLowerCase() === languageFilter.toLowerCase();
    return matchesSkill && matchesLang;
  });
}

/**
 * Content Architecture Summary for Admin Foundation View.
 */
export function getContentArchitectureSummary(allResources) {
  return {
    branchesCount: BRANCHES.length,
    skillsCount: SKILLS.length,
    topicsCount: TOPICS.length,
    resourcesCount: allResources.length,
    verifiedResourcesCount: allResources.filter((r) => r.verificationStatus === 'verified').length,
    quizSetsCount: QUIZ_SETS.length,
    quizQuestionsCount: QUIZ_QUESTIONS.length,
  };
}
