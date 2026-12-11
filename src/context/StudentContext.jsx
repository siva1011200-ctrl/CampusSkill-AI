import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { getMergedResources, isSafeHttpUrl } from '../services/contentService';
import {
  calculateBranchProgress,
  calculateStreak,
  getLocalDateKey,
  getTodaySummary,
  getWeeklyActivitySeries,
} from '../services/progressService';
import {
  clearAppState,
  loadAppState,
  saveAppState,
} from '../services/storageService';

const StudentContext = createContext(null);

export function StudentProvider({ children }) {
  const [state, setState] = useState(() => loadAppState());

  useEffect(() => {
    saveAppState(state);
  }, [state]);

  const saveProfile = (profileData) => {
    const cleanName = (profileData.name || '').trim();
    if (!cleanName) {
      return { ok: false, error: 'Please enter your name.' };
    }
    const cleanTarget = [15, 30, 45, 60].includes(Number(profileData.dailyTargetMinutes))
      ? Number(profileData.dailyTargetMinutes)
      : 30;

    setState((prev) => ({
      ...prev,
      profile: {
        name: cleanName,
        collegeId: profileData.collegeId || 'rathinam-technical-campus',
        customCollegeName: (profileData.customCollegeName || '').trim(),
        branchId: profileData.branchId || 'cse',
        academicYear: profileData.academicYear || 'year-1',
        preferredLanguage: profileData.preferredLanguage || 'Both',
        skillLevel: profileData.skillLevel || 'Beginner',
        dailyTargetMinutes: cleanTarget,
        updatedAt: new Date().toISOString(),
        createdAt: prev.profile?.createdAt || new Date().toISOString(),
      },
    }));
    return { ok: true };
  };

  const toggleTopicCompletion = (topicId) => {
    if (!topicId) return;
    setState((prev) => {
      const exists = prev.completedTopicIds.includes(topicId);
      const nextCompleted = exists
        ? prev.completedTopicIds.filter((id) => id !== topicId)
        : [...prev.completedTopicIds, topicId];
      return {
        ...prev,
        completedTopicIds: nextCompleted,
      };
    });
  };

  const saveTopicNote = (topicId, note) => {
    if (!topicId) return;
    setState((prev) => ({
      ...prev,
      topicNotes: {
        ...prev.topicNotes,
        [topicId]: note,
      },
    }));
  };

  const logLearningActivity = ({
    skillId,
    topicId = '',
    minutes,
    note = '',
    markCompleted = false,
    date = getLocalDateKey(),
  }) => {
    const numericMinutes = Number(minutes);
    if (!skillId) {
      return { ok: false, error: 'Please select a skill.' };
    }
    if (Number.isNaN(numericMinutes) || numericMinutes < 1 || numericMinutes > 360) {
      return { ok: false, error: 'Please enter study minutes between 1 and 360.' };
    }

    const entry = {
      id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      date,
      skillId,
      topicId,
      minutes: numericMinutes,
      note: note.trim(),
      completedTopic: Boolean(markCompleted && topicId),
      createdAt: new Date().toISOString(),
    };

    setState((prev) => {
      let nextCompleted = prev.completedTopicIds;
      if (markCompleted && topicId && !prev.completedTopicIds.includes(topicId)) {
        nextCompleted = [...prev.completedTopicIds, topicId];
      }
      const nextNotes =
        topicId && note.trim()
          ? { ...prev.topicNotes, [topicId]: note.trim() }
          : prev.topicNotes;

      return {
        ...prev,
        completedTopicIds: nextCompleted,
        topicNotes: nextNotes,
        learningActivities: [entry, ...prev.learningActivities],
      };
    });

    return { ok: true, entry };
  };

  const saveQuizAttempt = ({ quizId, skillId, score, total }) => {
    const percentage = total > 0 ? Math.round((score / total) * 100) : 0;
    const attempt = {
      id: `quiz-${Date.now()}`,
      quizId,
      skillId,
      score,
      total,
      percentage,
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      quizAttempts: [attempt, ...prev.quizAttempts],
    }));
    return attempt;
  };

  const addOrUpdateResource = (resourceInput) => {
    const title = (resourceInput.title || '').trim();
    const channelName = (resourceInput.channelName || '').trim();
    const url = (resourceInput.url || '').trim();

    if (!title || !channelName) {
      return { ok: false, error: 'Title and channel/source name are required.' };
    }
    if (!isSafeHttpUrl(url)) {
      return { ok: false, error: 'Please enter a valid http:// or https:// URL.' };
    }
    const skillIds = Array.isArray(resourceInput.skillIds)
      ? resourceInput.skillIds
      : [resourceInput.skillId].filter(Boolean);
    if (skillIds.length === 0) {
      return { ok: false, error: 'Please select at least one related skill.' };
    }

    const resourceObj = {
      id: resourceInput.id || `custom-res-${Date.now()}`,
      title,
      channelName,
      language: resourceInput.language || 'Tamil',
      url,
      level: resourceInput.level || 'Beginner',
      type: resourceInput.type || 'Playlist',
      verificationStatus: resourceInput.verificationStatus || 'needs_verification',
      skillIds,
      description: (resourceInput.description || '').trim() || 'Student/admin curated learning resource.',
      isCustom: true,
    };

    setState((prev) => {
      const exists = prev.customResources.some((r) => r.id === resourceObj.id);
      const nextCustom = exists
        ? prev.customResources.map((r) => (r.id === resourceObj.id ? resourceObj : r))
        : [resourceObj, ...prev.customResources];
      return {
        ...prev,
        customResources: nextCustom,
      };
    });

    return { ok: true, resource: resourceObj };
  };

  const deleteResource = (resourceId) => {
    setState((prev) => {
      const isCustomOnly = prev.customResources.some(
        (r) => r.id === resourceId && r.id.startsWith('custom-res-')
      );
      const nextCustom = prev.customResources.filter((r) => r.id !== resourceId);
      const nextRemovedDefaults = isCustomOnly
        ? prev.removedDefaultResourceIds
        : Array.from(new Set([...prev.removedDefaultResourceIds, resourceId]));
      return {
        ...prev,
        customResources: nextCustom,
        removedDefaultResourceIds: nextRemovedDefaults,
      };
    });
  };

  const addAiExchange = (userText, assistantReply) => {
    setState((prev) => ({
      ...prev,
      aiHistory: [
        ...prev.aiHistory,
        {
          id: `msg-u-${Date.now()}`,
          role: 'user',
          text: userText,
          createdAt: new Date().toISOString(),
        },
        {
          id: `msg-a-${Date.now() + 1}`,
          role: 'assistant',
          reply: assistantReply,
          createdAt: new Date().toISOString(),
        },
      ],
    }));
  };

  const clearAiHistory = () => {
    setState((prev) => ({ ...prev, aiHistory: [] }));
  };

  const resetAllData = () => {
    const fresh = clearAppState();
    setState(fresh);
  };

  const mergedResources = useMemo(
    () => getMergedResources(state.customResources, state.removedDefaultResourceIds),
    [state.customResources, state.removedDefaultResourceIds]
  );

  const activeBranchId = state.profile?.branchId || 'cse';

  const branchProgress = useMemo(
    () => calculateBranchProgress(activeBranchId, state.completedTopicIds),
    [activeBranchId, state.completedTopicIds]
  );

  const streak = useMemo(
    () => calculateStreak(state.learningActivities),
    [state.learningActivities]
  );

  const weeklyActivity = useMemo(
    () => getWeeklyActivitySeries(state.learningActivities),
    [state.learningActivities]
  );

  const todaySummary = useMemo(
    () => getTodaySummary(state.learningActivities),
    [state.learningActivities]
  );

  const value = {
    state,
    profile: state.profile,
    isOnboarded: Boolean(state.profile?.name && state.profile?.branchId),
    completedTopicIds: state.completedTopicIds,
    topicNotes: state.topicNotes,
    learningActivities: state.learningActivities,
    quizAttempts: state.quizAttempts,
    aiHistory: state.aiHistory,
    allResources: mergedResources,
    branchProgress,
    streak,
    weeklyActivity,
    todaySummary,
    saveProfile,
    toggleTopicCompletion,
    saveTopicNote,
    logLearningActivity,
    saveQuizAttempt,
    addOrUpdateResource,
    deleteResource,
    addAiExchange,
    clearAiHistory,
    resetAllData,
  };

  return <StudentContext.Provider value={value}>{children}</StudentContext.Provider>;
}

export function useStudent() {
  const ctx = useContext(StudentContext);
  if (!ctx) {
    throw new Error('useStudent must be used inside StudentProvider.');
  }
  return ctx;
}
