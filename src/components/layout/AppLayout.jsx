import { useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import {
  BarChart2,
  BookOpen,
  Bot,
  Compass,
  Flame,
  GraduationCap,
  Home,
  LayoutDashboard,
  Map,
  Menu,
  Target,
  User,
  X,
} from 'lucide-react';
import { useStudent } from '../../context/StudentContext';

const NAV_ITEMS = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/courses', label: 'Explore Courses', icon: Compass },
  { to: '/roadmap', label: 'My Learning Roadmap', icon: Map },
  { to: '/resources', label: 'Learning Resources', icon: BookOpen },
  { to: '/practice', label: 'Practice Zone', icon: Target },
  { to: '/assistant', label: 'AI Learning Assistant', icon: Bot },
  { to: '/progress', label: 'Progress Report', icon: BarChart2 },
  { to: '/profile', label: 'My Profile', icon: User },
];

export function AppLayout({ children }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { profile, isOnboarded, streak, branchProgress } = useStudent();
  const location = useLocation();

  const currentNav = NAV_ITEMS.find((item) =>
    item.to === '/' ? location.pathname === '/' : location.pathname.startsWith(item.to)
  );

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Mobile Sidebar Backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-[1px] lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-200 flex flex-col transition-transform duration-200 lg:static lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="h-16 px-5 border-b border-slate-200 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-800 to-purple-700 flex items-center justify-center text-white shadow-xs">
              <GraduationCap className="w-4 h-4" />
            </div>
            <div>
              <span className="font-bold text-slate-900 text-sm tracking-tight block leading-none">
                CampusSkill AI
              </span>
              <span className="text-[11px] text-slate-500 font-medium">
                1st-Year Skill Companion
              </span>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="lg:hidden p-1.5 rounded-lg text-slate-500 hover:bg-slate-100"
            aria-label="Close navigation menu"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Active Branch Pill */}
        <div className="px-4 pt-4 pb-2">
          <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3">
            <div className="flex items-center justify-between text-[11px] text-slate-500 font-medium">
              <span>Active Track</span>
              <span className="text-blue-700 font-semibold">{branchProgress.overallPercent}%</span>
            </div>
            <p className="text-xs font-semibold text-slate-900 mt-0.5 truncate">
              {isOnboarded ? branchProgress.branch.shortName : 'Setup Your Branch'}
            </p>
            {!isOnboarded && (
              <Link
                to="/onboarding"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center text-[11px] font-semibold text-blue-700 hover:underline"
              >
                Complete 1-min onboarding →
              </Link>
            )}
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-3 py-2 space-y-1 overflow-y-auto" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-blue-50 text-blue-800 border border-blue-100'
                      : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900'
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Bottom Student Summary */}
        <div className="p-4 border-t border-slate-200 bg-slate-50/60">
          <div className="flex items-center justify-between">
            <div className="min-w-0">
              <p className="text-xs font-semibold text-slate-900 truncate">
                {profile?.name || 'Guest Learner'}
              </p>
              <p className="text-[11px] text-slate-500 truncate">
                {profile?.preferredLanguage
                  ? `${profile.preferredLanguage} • ${profile.dailyTargetMinutes}m/day`
                  : 'Rathinam Technical Campus'}
              </p>
            </div>
            <div
              className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold shrink-0"
              title="Current learning streak"
            >
              <Flame className="w-3.5 h-3.5 text-amber-600" />
              {streak}d
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="h-16 bg-white/95 backdrop-blur-xs border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 -ml-1 rounded-lg text-slate-600 hover:bg-slate-100"
              aria-label="Open navigation menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="text-base sm:text-lg font-bold text-slate-900 truncate">
              {currentNav?.label || 'CampusSkill AI'}
            </h1>
          </div>

          <div className="flex items-center gap-2.5">
            {!isOnboarded ? (
              <Link
                to="/onboarding"
                className="px-3.5 py-1.5 rounded-lg bg-blue-800 hover:bg-blue-900 text-white text-xs font-semibold transition-colors"
              >
                Start Onboarding
              </Link>
            ) : (
              <>
                <Link
                  to="/assistant"
                  className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-purple-50 text-purple-800 border border-purple-200 hover:bg-purple-100 text-xs font-semibold transition-colors"
                >
                  <Bot className="w-3.5 h-3.5" /> Ask AI Guide
                </Link>
                <Link
                  to="/profile"
                  className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700"
                >
                  <span className="w-5 h-5 rounded-full bg-blue-800 text-white flex items-center justify-center text-[11px] font-bold">
                    {profile.name.charAt(0).toUpperCase()}
                  </span>
                  <span className="hidden sm:inline max-w-[120px] truncate">{profile.name}</span>
                </Link>
              </>
            )}
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
