import { useState } from 'react';
import { Info, Plus, Search, ShieldCheck, X } from 'lucide-react';
import { ResourceCard } from '../components/common/ResourceCard';
import { useStudent } from '../context/StudentContext';
import { SKILLS } from '../data/skills';

const EMPTY_FORM = {
  id: '',
  title: '',
  channelName: '',
  language: 'Tamil',
  url: '',
  level: 'Beginner',
  type: 'Playlist',
  verificationStatus: 'needs_verification',
  skillIds: ['c-programming'],
  description: '',
};

export function ResourcesPage() {
  const { allResources, addOrUpdateResource, deleteResource, profile } = useStudent();

  const [languageFilter, setLanguageFilter] = useState('All');
  const [skillFilter, setSkillFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showEditor, setShowEditor] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [formError, setFormError] = useState('');

  const filteredResources = allResources.filter((res) => {
    const matchesLang =
      languageFilter === 'All' || res.language.toLowerCase() === languageFilter.toLowerCase();
    const matchesSkill = skillFilter === 'All' || res.skillIds.includes(skillFilter);
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      res.title.toLowerCase().includes(q) ||
      res.channelName.toLowerCase().includes(q) ||
      res.description.toLowerCase().includes(q);
    return matchesLang && matchesSkill && matchesSearch;
  });

  const selectedSkillObj = SKILLS.find((s) => s.id === skillFilter);
  const hasTamilForSkill =
    skillFilter === 'All' ||
    allResources.some((r) => r.language === 'Tamil' && r.skillIds.includes(skillFilter));

  const openAddModal = () => {
    setForm({
      ...EMPTY_FORM,
      language: profile?.preferredLanguage === 'English' ? 'English' : 'Tamil',
      skillIds: [skillFilter !== 'All' ? skillFilter : 'c-programming'],
    });
    setFormError('');
    setShowEditor(true);
  };

  const openEditModal = (res) => {
    setForm({
      id: res.id,
      title: res.title,
      channelName: res.channelName,
      language: res.language,
      url: res.url,
      level: res.level,
      type: res.type,
      verificationStatus: res.verificationStatus,
      skillIds: res.skillIds,
      description: res.description || '',
    });
    setFormError('');
    setShowEditor(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    const res = addOrUpdateResource(form);
    if (!res.ok) {
      setFormError(res.error);
      return;
    }
    setShowEditor(false);
  };

  const toggleSkillTag = (sid) => {
    setForm((prev) => {
      const exists = prev.skillIds.includes(sid);
      const next = exists
        ? prev.skillIds.filter((id) => id !== sid)
        : [...prev.skillIds, sid];
      return { ...prev, skillIds: next };
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
            <ShieldCheck className="w-3.5 h-3.5" /> Verified Links Only — Zero Fabricated URLs
          </div>
          <h2 className="text-xl font-bold text-slate-900">
            Tamil &amp; English Learning Resources
          </h2>
          <p className="text-sm text-slate-600 max-w-2xl">
            Curated playlists, full courses, and official learning portals. Links open safely in a
            new tab, and you can add or edit custom resources for your personal study library.
          </p>
        </div>

        <button
          type="button"
          onClick={openAddModal}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-800 hover:bg-blue-900 text-white text-xs font-semibold cursor-pointer shrink-0 transition-colors"
        >
          <Plus className="w-4 h-4" /> Add Resource
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          {/* Language Filter */}
          <div className="inline-flex rounded-xl border border-slate-200 p-1 bg-slate-50">
            {['All', 'Tamil', 'English'].map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => setLanguageFilter(lang)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                  languageFilter === lang
                    ? 'bg-white text-blue-800 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {lang}
              </button>
            ))}
          </div>

          {/* Skill Filter */}
          <select
            value={skillFilter}
            onChange={(e) => setSkillFilter(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
          >
            <option value="All">All Foundation Skills</option>
            {SKILLS.map((skill) => (
              <option key={skill.id} value={skill.id}>
                {skill.title}
              </option>
            ))}
          </select>
        </div>

        {/* Search */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search channel, topic, or title..."
            className="w-full rounded-xl border border-slate-200 pl-9 pr-3 py-2 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
          />
        </div>
      </div>

      {/* Honest Notice when Tamil resource for a skill is missing */}
      {!hasTamilForSkill && selectedSkillObj && (
        <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 text-xs text-amber-900 flex items-start gap-2.5">
          <Info className="w-4 h-4 shrink-0 mt-0.5 text-amber-700" />
          <div>
            <span className="font-bold">Tamil resources coming soon</span> for{' '}
            <span className="font-semibold">{selectedSkillObj.title}</span>. We only publish
            verified playlists and courses. You can add a trusted playlist yourself using &ldquo;Add
            Resource&rdquo; (marked as Needs Verification until faculty/admin review).
          </div>
        </div>
      )}

      {/* Resource Cards */}
      {filteredResources.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredResources.map((resource) => (
            <ResourceCard
              key={resource.id}
              resource={resource}
              onEdit={openEditModal}
              onDelete={deleteResource}
            />
          ))}
        </div>
      ) : (
        <div className="bg-white border border-dashed border-slate-300 rounded-2xl p-10 text-center space-y-2">
          <p className="text-sm font-semibold text-slate-800">
            No matching resources found for this filter.
          </p>
          <p className="text-xs text-slate-500">
            Try switching language to &ldquo;All&rdquo; or add a curated resource link using the
            button above.
          </p>
        </div>
      )}

      {/* Add/Edit Resource Modal */}
      {showEditor && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-[1px] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <h3 className="font-bold text-slate-900 text-base">
                {form.id ? 'Edit Learning Resource' : 'Add Learning Resource'}
              </h3>
              <button
                type="button"
                onClick={() => setShowEditor(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Resource Title *
                </label>
                <input
                  type="text"
                  value={form.title}
                  onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
                  placeholder="e.g., SQL Basics Playlist in Tamil"
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    YouTube Channel / Source *
                  </label>
                  <input
                    type="text"
                    value={form.channelName}
                    onChange={(e) => setForm((p) => ({ ...p, channelName: e.target.value }))}
                    placeholder="e.g., Tutor Joe's Stanley"
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Resource URL (https://...) *
                  </label>
                  <input
                    type="url"
                    value={form.url}
                    onChange={(e) => setForm((p) => ({ ...p, url: e.target.value }))}
                    placeholder="https://www.youtube.com/playlist?list=..."
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Language</label>
                  <select
                    value={form.language}
                    onChange={(e) => setForm((p) => ({ ...p, language: e.target.value }))}
                    className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-xs"
                  >
                    <option value="Tamil">Tamil</option>
                    <option value="English">English</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Type</label>
                  <select
                    value={form.type}
                    onChange={(e) => setForm((p) => ({ ...p, type: e.target.value }))}
                    className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-xs"
                  >
                    <option value="Playlist">Playlist</option>
                    <option value="Individual Video">Individual Video</option>
                    <option value="Article">Article</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Level</label>
                  <select
                    value={form.level}
                    onChange={(e) => setForm((p) => ({ ...p, level: e.target.value }))}
                    className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-xs"
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Verification Status
                </label>
                <select
                  value={form.verificationStatus}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, verificationStatus: e.target.value }))
                  }
                  className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-xs"
                >
                  <option value="needs_verification">Needs Verification (User Added)</option>
                  <option value="verified">Verified (Reviewed Link)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Related Skills (select one or more)
                </label>
                <div className="max-h-32 overflow-y-auto border border-slate-200 rounded-lg p-2 grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  {SKILLS.map((s) => (
                    <label
                      key={s.id}
                      className="inline-flex items-center gap-1.5 text-xs text-slate-700 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={form.skillIds.includes(s.id)}
                        onChange={() => toggleSkillTag(s.id)}
                      />
                      <span className="truncate">{s.title}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Short Description
                </label>
                <textarea
                  rows={2}
                  value={form.description}
                  onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
                  placeholder="Briefly describe what this resource teaches..."
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs"
                />
              </div>

              {formError && (
                <div className="p-2.5 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-700">
                  {formError}
                </div>
              )}

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowEditor(false)}
                  className="px-4 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-blue-800 hover:bg-blue-900 text-white text-xs font-semibold cursor-pointer"
                >
                  Save Resource
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
