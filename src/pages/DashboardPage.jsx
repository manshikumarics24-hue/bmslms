import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Clock,
  Pause,
  Target,
  Video,
  X,
} from 'lucide-react';
import AppLayout from '../components/AppLayout';
import { apiFetch } from '../api/client';

function getCourseAbbr(title = '') {
  if (/placement readiness/i.test(title)) return 'PRS';
  if (/competitive coding/i.test(title)) return 'CC';
  return title
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 3)
    .map((w) => w[0]?.toUpperCase())
    .join('') || 'CRS';
}

export default function DashboardPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [sessionCode, setSessionCode] = useState('');
  const [sessionJoined, setSessionJoined] = useState(false);

  const sessionModalOpen = searchParams.get('session') === '1';

  useEffect(() => {
    let active = true;
    apiFetch('/api/dashboard')
      .then((res) => {
        if (active) setData(res);
      })
      .catch((err) => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const firstName = data?.user?.name ? data.user.name.split(' ')[0] : 'Manshi';

  return (
    <AppLayout>
      {loading ? (
        <div className="space-y-4 animate-pulse">
          <div className="h-14 w-72 rounded-card bg-surface" />
          <div className="h-24 rounded-card bg-surface" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="h-32 rounded-card bg-surface" />
            <div className="h-32 rounded-card bg-surface" />
          </div>
        </div>
      ) : error ? (
        <div className="p-6 rounded-card bg-red-500/10 border border-red-500/30 text-sm text-red-400">
          Failed to load dashboard: {error}
        </div>
      ) : (
        <div className="space-y-4">
          {/* Greeting */}
          <div>
            <h1 className="text-2xl sm:text-[26px] font-bold text-white tracking-tight">
              Up late, {firstName}
            </h1>
            <p className="mt-1 text-sm text-text-secondary">
              Pick up where you left off or review your upcoming coursework.
            </p>
          </div>

          {/* Resume in progress card */}
          <div className="rounded-card border border-amber-500/35 bg-[#1F1810] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-full bg-amber-500/15 border border-amber-500/30 flex items-center justify-center shrink-0 mt-0.5 text-amber-400">
                <Pause size={16} />
              </div>
              <div className="space-y-1">
                <div className="text-sm font-semibold text-white">
                  Resume in progress · Practice Quiz - 03
                </div>
                <div className="flex flex-wrap items-center gap-3 text-xs text-amber-400">
                  <span>0 answers saved</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock size={12} />
                    no time limit
                  </span>
                </div>
                <p className="text-xs text-text-secondary leading-relaxed">
                  Your pause has been recorded in the integrity log. Your saved answers are kept — resume when you&apos;re ready.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => navigate('/quizzes')}
              className="shrink-0 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-btn bg-accent-lavender hover:bg-accent-lavender-hover text-slate-950 font-semibold text-xs transition-colors"
            >
              <span>Resume</span>
              <ArrowRight size={14} />
            </button>
          </div>

          {/* All caught up banner */}
          <div className="rounded-card bg-surface border border-border-subtle px-4 py-3 flex items-center gap-2.5 text-xs sm:text-sm">
            <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
            <p className="text-text-secondary">
              <span className="font-semibold text-white">All caught up.</span> No upcoming or overdue coursework right now.
            </p>
          </div>

          {/* Two stat cards: Courses & Assignments */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div
              onClick={() => navigate('/courses?tab=my')}
              className="rounded-card bg-surface border border-border-subtle hover:border-border-hover p-5 cursor-pointer transition-colors flex flex-col justify-between min-h-[132px]"
            >
              <div className="flex items-start justify-between">
                <span className="text-xs font-medium text-text-secondary">Courses</span>
                <div className="w-8 h-8 rounded-btn bg-accent-lavender/10 border border-accent-lavender/20 flex items-center justify-center text-accent-lavender">
                  <BookOpen size={15} />
                </div>
              </div>
              <div className="mt-2 text-3xl font-bold text-white tracking-tight">
                {data.stats.activeCourses || 3}
              </div>
              <div className="mt-2 text-xs text-text-secondary">Courses in progress</div>
            </div>

            <div
              onClick={() => navigate('/assignments')}
              className="rounded-card bg-surface border border-border-subtle hover:border-border-hover p-5 cursor-pointer transition-colors flex flex-col justify-between min-h-[132px]"
            >
              <div className="flex items-start justify-between">
                <span className="text-xs font-medium text-text-secondary">Assignments</span>
                <div className="w-8 h-8 rounded-btn bg-accent-lavender/10 border border-accent-lavender/20 flex items-center justify-center text-accent-lavender">
                  <Target size={15} />
                </div>
              </div>
              <div className="mt-2 text-3xl font-bold text-white tracking-tight">
                None yet
              </div>
              <div className="mt-2 text-xs text-text-secondary">
                Nothing has been assigned in your courses
              </div>
            </div>
          </div>

          {/* My courses section */}
          <div className="rounded-card bg-surface border border-border-subtle p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-semibold text-white">My courses</h2>
              <Link
                to="/courses?tab=my"
                className="text-xs font-medium text-text-secondary hover:text-white transition-colors"
              >
                View all
              </Link>
            </div>

            <div className="divide-y divide-border-subtle/70">
              {data.myCourses.map((course) => (
                <Link
                  key={course.id}
                  to={`/courses/${course.id}`}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-3.5 first:pt-1 last:pb-1 hover:opacity-90 transition-opacity"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-btn bg-accent-lavender/15 border border-accent-lavender/20 flex items-center justify-center shrink-0 text-xs font-bold text-accent-lavender">
                      {getCourseAbbr(course.title)}
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-white truncate">{course.title}</div>
                      <div className="text-xs text-text-secondary mt-0.5">
                        {course.instructor_name} · No lessons yet
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 sm:w-44 shrink-0">
                    <div className="flex-1 h-1.5 rounded-full bg-elevated overflow-hidden">
                      <div
                        className="h-full rounded-full bg-accent-lavender"
                        style={{ width: `${course.progress_pct}%` }}
                      />
                    </div>
                    <span className="text-xs font-semibold text-text-secondary w-10 text-right">
                      {course.progress_pct}%
                    </span>
                    <ChevronRight size={14} className="text-text-muted shrink-0" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Join Session Modal */}
      {sessionModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="w-full max-w-md rounded-card bg-surface border border-border-subtle p-6 shadow-auth-card">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-white font-semibold">
                <Video size={18} className="text-brand-blue" />
                <span>Join Live Session</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSessionJoined(false);
                  setSearchParams({});
                }}
                className="p-1 rounded-btn text-text-secondary hover:text-white hover:bg-elevated"
              >
                <X size={17} />
              </button>
            </div>
            {sessionJoined ? (
              <div className="py-4 space-y-3 text-sm text-text-secondary">
                <p className="text-accent-green font-medium">
                  Connected to session room <span className="font-mono text-white">{sessionCode || 'CCO-LIVE'}</span>.
                </p>
                <p className="text-xs">No instructor broadcast is currently active in this local demo.</p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSessionJoined(true);
                }}
                className="space-y-4"
              >
                <div>
                  <label className="block text-xs text-text-secondary mb-1.5">Session / Room Code</label>
                  <input
                    value={sessionCode}
                    onChange={(e) => setSessionCode(e.target.value)}
                    placeholder="e.g. CIE3-LIVE"
                    className="w-full px-3.5 py-2 rounded-btn bg-canvas border border-border-subtle text-sm text-white focus:outline-none focus:border-brand-blue"
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setSearchParams({})}
                    className="px-4 py-2 rounded-btn border border-border-subtle text-xs text-text-secondary hover:text-white"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-btn bg-brand-blue text-slate-950 font-semibold text-xs"
                  >
                    Join Room
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </AppLayout>
  );
}

