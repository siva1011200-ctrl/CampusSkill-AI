import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Clock, Sparkles } from 'lucide-react';
import { SkillIcon } from '../components/common/SkillIcon';
import { useStudent } from '../context/StudentContext';
import { BRANCHES } from '../data/branches';
import { getSkillsForBranch } from '../data/skills';
import { getTopicsForSkill } from '../data/topics';

export function CoursesPage() {
  const [searchParams] = useSearchParams();
  const initialParam = searchParams.get('branch');
  const { profile, saveProfile } = useStudent();

  const [selectedBranchId, setSelectedBranchId] = useState(
    initialParam && BRANCHES.some((b) => b.id === initialParam)
      ? initialParam
      : profile?.branchId || 'cse'
  );
  const [statusMsg, setStatusMsg] = useState('');

  const activeBranch = BRANCHES.find((b) => b.id === selectedBranchId) || BRANCHES[0];
  const branchSkills = getSkillsForBranch(activeBranch);
  const isMyCurrentBranch = profile?.branchId === activeBranch.id;

  const handleSetAsMyBranch = () => {
    if (!profile?.name) {
      setStatusMsg('Complete quick onboarding first to save this as your active branch.');
      return;
    }
    saveProfile({ ...profile, branchId: activeBranch.id });
    setStatusMsg(`Switched your active branch roadmap to ${activeBranch.shortName}!`);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6">
        <h2 className="text-xl font-bold text-slate-900">
          Explore Branch-Wise Foundation Programmes
        </h2>
        <p className="text-sm text-slate-600 mt-1 max-w-3xl">
          Every engineering programme at Rathinam Technical Campus has distinct technical
          priorities. Select a branch below to compare its tailored first-year skill sequence.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Branch Selector List */}
        <div className="lg:col-span-5 space-y-2.5">
          {BRANCHES.map((branch) => {
            const selected = branch.id === activeBranch.id;
            const isMine = profile?.branchId === branch.id;
            return (
              <button
                key={branch.id}
                type="button"
                onClick={() => {
                  setSelectedBranchId(branch.id);
                  setStatusMsg('');
                }}
                className={`w-full text-left p-4 rounded-xl border transition-all cursor-pointer flex items-start gap-3 ${
                  selected
                    ? 'bg-blue-50/70 border-blue-700 ring-2 ring-blue-600/10'
                    : 'bg-white border-slate-200 hover:border-slate-300'
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                    selected ? 'bg-blue-800 text-white' : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  <SkillIcon name={branch.iconName} className="w-5 h-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-wide text-purple-700">
                      {branch.degree} • {branch.code}
                    </span>
                    {isMine && (
                      <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold">
                        My Branch
                      </span>
                    )}
                  </div>
                  <h3 className="font-bold text-slate-900 text-sm mt-0.5">{branch.name}</h3>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-2">{branch.tagline}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Branch Details */}
        <div className="lg:col-span-7">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5 sticky top-24">
            <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-slate-200">
              <div className="space-y-1">
                <span className="text-xs font-semibold text-purple-700">
                  {activeBranch.degree} Programme Roadmap
                </span>
                <h3 className="text-xl font-bold text-slate-900">{activeBranch.name}</h3>
                <p className="text-sm text-slate-600">{activeBranch.description}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {activeBranch.focusAreas.map((area) => (
                <span
                  key={area}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-medium"
                >
                  <Sparkles className="w-3 h-3 text-purple-700" />
                  {area}
                </span>
              ))}
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Recommended Skill Sequence ({branchSkills.length} Skills)
              </h4>

              {branchSkills.map((skill, idx) => {
                const topicCount = getTopicsForSkill(skill.id).length;
                return (
                  <Link
                    key={skill.id}
                    to={`/roadmap/${skill.id}`}
                    className="block rounded-xl border border-slate-200 p-4 hover:border-blue-300 hover:bg-slate-50/70 transition-all"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <span className="w-7 h-7 rounded-lg bg-blue-50 text-blue-800 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <div>
                          <h5 className="font-semibold text-slate-900 text-sm">{skill.title}</h5>
                          <p className="text-xs text-slate-600 mt-0.5">{skill.shortDescription}</p>
                          <div className="flex items-center gap-3 mt-2 text-[11px] text-slate-500">
                            <span className="inline-flex items-center gap-1">
                              <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                              {topicCount} structured topics
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              ~{skill.estimatedHours} hours
                            </span>
                          </div>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-400 shrink-0 mt-1" />
                    </div>
                  </Link>
                );
              })}
            </div>

            {statusMsg && (
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 font-medium">
                {statusMsg}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200">
              {profile?.name ? (
                <button
                  type="button"
                  disabled={isMyCurrentBranch}
                  onClick={handleSetAsMyBranch}
                  className={`px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                    isMyCurrentBranch
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 cursor-default'
                      : 'bg-blue-800 hover:bg-blue-900 text-white cursor-pointer'
                  }`}
                >
                  {isMyCurrentBranch ? '✓ Currently Selected Branch' : 'Switch to This Branch'}
                </button>
              ) : (
                <Link
                  to="/onboarding"
                  className="px-4 py-2.5 rounded-xl bg-blue-800 hover:bg-blue-900 text-white text-xs font-semibold transition-colors"
                >
                  Select This Branch in Onboarding
                </Link>
              )}

              <Link
                to={`/roadmap/${branchSkills[0]?.id || ''}`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-800 hover:underline"
              >
                Preview Skill #1 ({branchSkills[0]?.title}) <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
