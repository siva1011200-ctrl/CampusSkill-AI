/**
 * Local Persistence Service (Phase 1 Prototype)
 * Note: localStorage is used strictly for single-browser prototype persistence.
 * In Phase 2, these service functions map 1:1 to Supabase PostgreSQL tables.
 */

const STORAGE_KEY = 'campusskill_ai_state_v1';

export const DEFAULT_STATE = {
  profile: null, // Populated during onboarding
  completedTopicIds: [], // string[]
  topicNotes: {}, // Record<topicId, string>
  learningActivities: [], // { id, date, skillId, topicId, minutes, note, completedTopic, createdAt }[]
  quizAttempts: [], // { id, quizId, skillId, score, total, percentage, createdAt }[]
  customResources: [], // { id, title, channelName, language, url, level, type, verificationStatus, skillIds, description, isCustom: true }[]
  removedDefaultResourceIds: [], // string[]
  aiHistory: [], // { id, role: 'user'|'assistant', text, plan, resources, createdAt }[]
};

function sanitizeArray(val) {
  return Array.isArray(val) ? val : [];
}

function sanitizeItemArray(val) {
  return Array.isArray(val) ? val.filter((item) => item && typeof item === 'object') : [];
}

function sanitizeObject(val) {
  return val && typeof val === 'object' && !Array.isArray(val) ? val : {};
}

export function loadAppState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_STATE };
    const parsed = JSON.parse(raw);
    return {
      profile: parsed.profile && typeof parsed.profile === 'object' ? parsed.profile : null,
      completedTopicIds: sanitizeArray(parsed.completedTopicIds).filter((id) => typeof id === 'string'),
      topicNotes: sanitizeObject(parsed.topicNotes),
      learningActivities: sanitizeItemArray(parsed.learningActivities),
      quizAttempts: sanitizeItemArray(parsed.quizAttempts),
      customResources: sanitizeItemArray(parsed.customResources),
      removedDefaultResourceIds: sanitizeArray(parsed.removedDefaultResourceIds).filter(
        (id) => typeof id === 'string'
      ),
      aiHistory: sanitizeItemArray(parsed.aiHistory),
    };
  } catch (err) {
    console.warn('CampusSkill AI: Failed to read localStorage state, falling back to defaults.', err);
    return { ...DEFAULT_STATE };
  }
}

export function saveAppState(state) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch (err) {
    console.error('CampusSkill AI: Failed to save localStorage state.', err);
    return false;
  }
}

export function clearAppState() {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch (err) {
    console.error('CampusSkill AI: Failed to clear localStorage state.', err);
  }
  return { ...DEFAULT_STATE };
}

export function exportStateAsJson(state) {
  return JSON.stringify(
    {
      exportedAt: new Date().toISOString(),
      platform: 'CampusSkill AI',
      version: 1,
      data: state,
    },
    null,
    2
  );
}
