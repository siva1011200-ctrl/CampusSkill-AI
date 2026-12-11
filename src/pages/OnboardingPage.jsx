import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle2, GraduationCap, Sparkles } from 'lucide-react';
import { SkillIcon } from '../components/common/SkillIcon';
import { useStudent } from '../context/StudentContext';
import { BRANCHES } from '../data/branches';
import {
  ACADEMIC_YEARS,
  COLLEGES,
  DAILY_TARGETS,
  LEARNING_LANGUAGES,
  SKILL_LEVELS,
} from '../data/colleges';

export function OnboardingPage() {
  const { profile, saveProfile } = useStudent();
  const navigate = useNavigate();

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
  const [error, setError] = useState('');

  const selectedBranch = BRANCHES.find((b) => b.id === form.branchId) || BRANCHES[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    const res = saveProfile(form);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    navigate('/dashboard');
  };

  return (
    <div className="max-w-4xl mx-auto py-4 space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs">
        <div className="flex items-start gap-3 pb-6 border-b border-slate-200">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-800 to-purple-700 text-white flex items-center justify-center shrink-0">
            <GraduationCap className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              Personalise Your First-Year Skill Roadmap
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Share just what is needed to tailor your branch skills, Tamil/English resources, and
              daily study plan. Stored locally in your browser—no unnecessary personal data required.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-7">
          {/* Step 1: Basic Student Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Student Name <span className="text-rose-600">*</span>
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => {
                  setError('');
                  setForm((prev) => ({ ...prev, name: e.target.value }));
                }}
                placeholder="e.g., Arjun Kumar"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Current Academic Year
              </label>
              <select
                value={form.academicYear}
                onChange={(e) => setForm((prev) => ({ ...prev, academicYear: e.target.value }))}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
              >
                {ACADEMIC_YEARS.map((y) => (
                  <option key={y.id} value={y.id}>
                    {y.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                College / Institution
              </label>
              <select
                value={form.collegeId}
                onChange={(e) => setForm((prev) => ({ ...prev, collegeId: e.target.value }))}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
              >
                {COLLEGES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} — {c.location}
                  </option>
                ))}
              </select>
              {form.collegeId === 'other-engineering-college' && (
                <input
                  type="text"
                  value={form.customCollegeName}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, customCollegeName: e.target.value }))
                  }
                  placeholder="Optional: Enter your college name"
                  className="mt-2 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
                />
              )}
            </div>
          </div>

          {/* Step 2: Department / Engineering Branch */}
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Select Your Engineering Branch / Programme
              </label>
              <p className="text-xs text-slate-500 mt-0.5">
                Each branch loads a distinct foundation skill roadmap.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {BRANCHES.map((branch) => {
                const selected = form.branchId === branch.id;
                return (
                  <button
                    key={branch.id}
                    type="button"
                    onClick={() => setForm((prev) => ({ ...prev, branchId: branch.id }))}
                    className={`text-left rounded-xl p-3 border transition-all cursor-pointer flex items-start gap-2.5 ${
                      selected
                        ? 'border-blue-700 bg-blue-50/70 ring-2 ring-blue-600/15'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                        selected ? 'bg-blue-800 text-white' : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      <SkillIcon name={branch.iconName} className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-900 leading-snug">
                        {branch.shortName}
                      </p>
                      <p className="text-[11px] text-slate-500 truncate">{branch.degree}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 text-xs text-slate-700 flex items-start gap-2">
              <Sparkles className="w-4 h-4 text-purple-700 shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-slate-900">{selectedBranch.name}:</span>{' '}
                {selectedBranch.tagline}
              </div>
            </div>
          </div>

          {/* Step 3: Language & Skill Level */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2.5">
              <label className="block text-xs font-semibold text-slate-700">
                Preferred Learning Language
              </label>
              <div className="space-y-2">
                {LEARNING_LANGUAGES.map((lang) => {
                  const active = form.preferredLanguage === lang.id;
                  return (
                    <button
                      key={lang.id}
                      type="button"
                      onClick={() =>
                        setForm((prev) => ({ ...prev, preferredLanguage: lang.id }))
                      }
                      className={`w-full text-left p-3 rounded-xl border transition-all cursor-pointer ${
                        active
                          ? 'border-purple-700 bg-purple-50/60'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-slate-900">{lang.label}</span>
                        {active && <CheckCircle2 className="w-4 h-4 text-purple-700" />}
                      </div>
                      <p className="text-[11px] text-slate-500 mt-0.5">{lang.description}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-5">
              <div className="space-y-2.5">
                <label className="block text-xs font-semibold text-slate-700">
                  Current Skill Level
                </label>
                <div className="space-y-2">
                  {SKILL_LEVELS.map((lvl) => {
                    const active = form.skillLevel === lvl.id;
                    return (
                      <button
                        key={lvl.id}
                        type="button"
                        onClick={() => setForm((prev) => ({ ...prev, skillLevel: lvl.id }))}
                        className={`w-full text-left p-2.5 rounded-xl border transition-all cursor-pointer ${
                          active
                            ? 'border-blue-700 bg-blue-50/60'
                            : 'border-slate-200 bg-white hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-semibold text-slate-900">{lvl.label}</span>
                          {active && <CheckCircle2 className="w-4 h-4 text-blue-700" />}
                        </div>
                        <p className="text-[11px] text-slate-500 mt-0.5">{lvl.description}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-semibold text-slate-700">
                  Daily Learning Target
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {DAILY_TARGETS.map((mins) => {
                    const active = Number(form.dailyTargetMinutes) === mins;
                    return (
                      <button
                        key={mins}
                        type="button"
                        onClick={() =>
                          setForm((prev) => ({ ...prev, dailyTargetMinutes: mins }))
                        }
                        className={`py-2.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                          active
                            ? 'bg-blue-800 border-blue-800 text-white'
                            : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        {mins} min
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-medium">
              {error}
            </div>
          )}

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200">
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-800 hover:bg-blue-900 text-white text-sm font-semibold transition-colors cursor-pointer shadow-xs"
            >
              Build My Personalised Dashboard <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
