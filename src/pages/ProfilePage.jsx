import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  Clock,
  Database,
  Download,
  Flame,
  Layers,
  Save,
  Shield,
  Trash2,
} from 'lucide-react';
import { useStudent } from '../context/StudentContext';
import { BRANCHES } from '../data/branches';
import {
  ACADEMIC_YEARS,
  COLLEGES,
  DAILY_TARGETS,
  LEARNING_LANGUAGES,
  SKILL_LEVELS,
} from '../data/colleges';
import { getContentArchitectureSummary } from '../services/contentService';
import { exportStateAsJson } from '../services/storageService';
import { getSupabaseConfigStatus } from '../services/supabaseStub';

export function ProfilePage() {
  const {
    state,
    profile,
    isOnboarded,
    branchProgress,
    streak,
    todaySummary,
    allResources,
    saveProfile,
    resetAllData,
  } = useStudent();

  const [form, setForm] = useState({
    name: profile?.name || '',
    collegeId: profile?.collegeId || 'rathinam-technical-campus',
    customCollegeName: profile?.customCollegeName || '',
    branchId: profile?.branchId || 'cse',
    academicYear: profile?.academicYear || 'year-1',
    preferredLanguage: profile?.preferredLanguage || 'Both',
    skillLevel: profile?.skillLevel || 'Beginner',
    dailyTargetMinutes: profile?.dailyTargetMinutes || 30,
  });

  const [feedback, setFeedback] = useState(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const contentSummary = getContentArchitectureSummary(allResources);
  const supabaseStatus = getSupabaseConfigStatus();

  const handleSave = (e) => {
    e.preventDefault();
    const res = saveProfile(form);
    if (!res.ok) {
      setFeedback({ type: 'error', text: res.error });
      return;
    }
    setFeedback({ type: 'success', text: 'Your student preferences have been updated.' });
  };

  const handleExport = () => {
    const json = exportStateAsJson(state);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `campusskill-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Stats Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-800 flex items-center justify-center">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-slate-500">Total Learning Time</p>
            <p className="text-lg font-bold text-slate-900">
              {todaySummary.totalMinutesAllTime} mins
            </p>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-slate-500">Completed Skills</p>
            <p className="text-lg font-bold text-slate-900">
              {branchProgress.completedSkillsCount} / {branchProgress.totalSkills}
            </p>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center">
            <Flame className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-slate-500">Learning Streak</p>
            <p className="text-lg font-bold text-slate-900">{streak} days</p>
          </div>
        </div>
      </div>

      {/* Student Preferences Form */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Student Profile &amp; Preferences</h2>
            <p className="text-xs text-slate-500">
              {isOnboarded
                ? 'Update your branch, preferred language, skill level, or daily study target anytime.'
                : 'Complete your profile below to personalise your entire learning roadmap.'}
            </p>
          </div>
        </div>

        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Student Name *
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                placeholder="Enter your name"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Engineering Branch
              </label>
              <select
                value={form.branchId}
                onChange={(e) => setForm((p) => ({ ...p, branchId: e.target.value }))}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm"
              >
                {BRANCHES.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">College</label>
              <select
                value={form.collegeId}
                onChange={(e) => setForm((p) => ({ ...p, collegeId: e.target.value }))}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm"
              >
                {COLLEGES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Academic Year
              </label>
              <select
                value={form.academicYear}
                onChange={(e) => setForm((p) => ({ ...p, academicYear: e.target.value }))}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm"
              >
                {ACADEMIC_YEARS.map((y) => (
                  <option key={y.id} value={y.id}>
                    {y.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Preferred Learning Language
              </label>
              <select
                value={form.preferredLanguage}
                onChange={(e) => setForm((p) => ({ ...p, preferredLanguage: e.target.value }))}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm"
              >
                {LEARNING_LANGUAGES.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Current Skill Level
              </label>
              <select
                value={form.skillLevel}
                onChange={(e) => setForm((p) => ({ ...p, skillLevel: e.target.value }))}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm"
              >
                {SKILL_LEVELS.map((lvl) => (
                  <option key={lvl.id} value={lvl.id}>
                    {lvl.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Daily Learning Target
            </label>
            <div className="flex flex-wrap gap-2">
              {DAILY_TARGETS.map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setForm((p) => ({ ...p, dailyTargetMinutes: m }))}
                  className={`px-4 py-2 rounded-xl border text-xs font-bold cursor-pointer ${
                    Number(form.dailyTargetMinutes) === m
                      ? 'bg-blue-800 border-blue-800 text-white'
                      : 'bg-white border-slate-200 text-slate-700'
                  }`}
                >
                  {m} minutes / day
                </button>
              ))}
            </div>
          </div>

          {feedback && (
            <div
              className={`p-3 rounded-xl text-xs font-medium ${
                feedback.type === 'error'
                  ? 'bg-rose-50 text-rose-700 border border-rose-200'
                  : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
              }`}
            >
              {feedback.text}
            </div>
          )}

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-800 hover:bg-blue-900 text-white text-xs font-semibold cursor-pointer"
            >
              <Save className="w-4 h-4" /> Save Preferences
            </button>
          </div>
        </form>
      </div>

      {/* Admin / Content Architecture Foundation + Data Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-purple-700" />
            <h3 className="font-bold text-slate-900 text-base">
              Content &amp; Admin Architecture Foundation
            </h3>
          </div>
          <p className="text-xs text-slate-600">
            All programmes, skills, stages, topics, resources, and quiz items live in modular data
            files ready for Phase-2 database management.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
              <span className="text-slate-500 block">Branches</span>
              <strong className="text-base text-slate-900">{contentSummary.branchesCount}</strong>
            </div>
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
              <span className="text-slate-500 block">Skills</span>
              <strong className="text-base text-slate-900">{contentSummary.skillsCount}</strong>
            </div>
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
              <span className="text-slate-500 block">Topics</span>
              <strong className="text-base text-slate-900">{contentSummary.topicsCount}</strong>
            </div>
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
              <span className="text-slate-500 block">Resources</span>
              <strong className="text-base text-slate-900">{contentSummary.resourcesCount}</strong>
            </div>
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
              <span className="text-slate-500 block">Quiz Sets</span>
              <strong className="text-base text-slate-900">{contentSummary.quizSetsCount}</strong>
            </div>
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
              <span className="text-slate-500 block">Questions</span>
              <strong className="text-base text-slate-900">
                {contentSummary.quizQuestionsCount}
              </strong>
            </div>
          </div>

          <Link
            to="/resources"
            className="inline-block text-xs font-semibold text-blue-800 hover:underline pt-1"
          >
            Manage custom resources in Learning Resources →
          </Link>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
          <div className="flex items-center gap-2">
            <Database className="w-4 h-4 text-blue-800" />
            <h3 className="font-bold text-slate-900 text-base">
              Storage &amp; Data Integrity Controls
            </h3>
          </div>

          <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 text-xs text-slate-700 flex items-start gap-2">
            <Shield className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-slate-900">
                Mode: {supabaseStatus.mode === 'local-prototype' ? 'Local Browser Prototype (localStorage)' : 'Supabase Ready'}
              </p>
              <p className="text-slate-500 mt-0.5">
                Progress is stored locally on this device. No secrets or service-role keys are
                exposed in frontend code.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleExport}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-800 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" /> Export Progress JSON
            </button>

            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 text-xs font-semibold text-rose-700 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" /> Reset Local Data
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    resetAllData();
                    setForm({
                      name: '',
                      collegeId: 'rathinam-technical-campus',
                      customCollegeName: '',
                      branchId: 'cse',
                      academicYear: 'year-1',
                      preferredLanguage: 'Both',
                      skillLevel: 'Beginner',
                      dailyTargetMinutes: 30,
                    });
                    setConfirmReset(false);
                    setFeedback({ type: 'success', text: 'Local progress reset.' });
                  }}
                  className="px-3 py-2 rounded-xl bg-rose-600 text-white text-xs font-semibold cursor-pointer"
                >
                  Confirm Reset
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
