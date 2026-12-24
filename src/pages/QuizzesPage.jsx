import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ClipboardList, Clock, EyeOff, Search, SlidersHorizontal, Trophy } from 'lucide-react';
import AppLayout from '../components/AppLayout';

const QUIZZES = [
  {
    id: 'cco-cie3-quiz-2',
    title: 'CCO CSE CIE 3 DEC 2026-BATCH Quiz 2',
    course: 'Competitive Coding',
    topic: 'Algorithms & Arrays',
    status: 'Awaiting results',
    graded: true,
    questions: 10,
    duration: '20 min',
    xp: 20,
    to: '/contests/cie-3-c-section/quiz',
  },
  {
    id: 'cco-cie3-quiz-1',
    title: 'CCO CSE CIE 3 DEC 2026-BATCH Quiz 1',
    course: 'Competitive Coding',
    topic: 'Data Structures',
    status: 'Not started',
    graded: true,
    questions: 10,
    duration: '20 min',
    xp: 20,
    to: '/contests/cie-3-c-section/quiz',
  },
  {
    id: 'see-prep-quiz',
    title: 'SEE Exam Section C — Prep Quiz',
    course: 'Competitive Coding',
    topic: 'DSA & Problem Solving',
    status: 'Not started',
    graded: true,
    questions: 10,
    duration: '20 min',
    xp: 20,
    to: '/contests/see-exam-c-section',
  },
  {
    id: 'practice-quiz-05',
    title: 'Practice Quiz – 05',
    course: 'Environmental Studies',
    topic: 'Sustainability',
    status: 'Passed',
    graded: true,
    questions: 20,
    duration: '20 min',
    xp: 20,
    to: '/courses/environmental-studies',
  },
];

export default function QuizzesPage() {
  const [query, setQuery] = useState('');
  const [progressFilter, setProgressFilter] = useState('all');
  const [courseFilter, setCourseFilter] = useState('all');

  const filtered = QUIZZES.filter((qz) => {
    if (query && !qz.title.toLowerCase().includes(query.toLowerCase()) && !qz.course.toLowerCase().includes(query.toLowerCase())) {
      return false;
    }
    if (progressFilter !== 'all' && qz.status.toLowerCase() !== progressFilter) return false;
    if (courseFilter !== 'all' && qz.course !== courseFilter) return false;
    return true;
  });

  return (
    <AppLayout>
      <div className="space-y-5">
        <div>
          <h1 className="text-page-title text-white">Quizzes</h1>
          <p className="mt-1 text-sm text-text-secondary">Test your knowledge across your enrolled courses</p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative w-full sm:max-w-md">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search quizzes..."
              className="w-full pl-10 pr-4 py-2 rounded-btn bg-surface border border-border-subtle text-sm text-white placeholder:text-text-muted focus:outline-none focus:border-brand-blue"
            />
          </div>
          <span className="text-xs text-text-secondary self-end sm:self-auto">{filtered.length} results</span>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <span className="p-2 text-text-muted">
            <SlidersHorizontal size={15} />
          </span>
          <select
            value={progressFilter}
            onChange={(e) => setProgressFilter(e.target.value)}
            className="px-3 py-1.5 rounded-btn bg-surface border border-border-subtle text-xs text-text-primary focus:outline-none focus:border-brand-blue"
          >
            <option value="all">Progress: All</option>
            <option value="not started">Not started</option>
            <option value="awaiting results">Awaiting results</option>
            <option value="passed">Passed</option>
          </select>
          <select
            value={courseFilter}
            onChange={(e) => setCourseFilter(e.target.value)}
            className="px-3 py-1.5 rounded-btn bg-surface border border-border-subtle text-xs text-text-primary focus:outline-none focus:border-brand-blue"
          >
            <option value="all">Course: All</option>
            <option value="Competitive Coding">Competitive Coding</option>
            <option value="Environmental Studies">Environmental Studies</option>
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filtered.map((qz) => (
            <div
              key={qz.id}
              className="rounded-card bg-surface border border-border-subtle hover:border-border-hover p-5 flex flex-col justify-between shadow-dark-card transition-colors"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <h2 className="text-base font-bold text-white leading-snug">{qz.title}</h2>
                  <div className="flex flex-col items-end gap-1.5 shrink-0">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${
                        qz.status === 'Passed'
                          ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                          : qz.status === 'Awaiting results'
                          ? 'bg-amber-500/10 border-amber-500/30 text-amber-400'
                          : 'bg-elevated border-border-subtle text-text-secondary'
                      }`}
                    >
                      {qz.status === 'Passed' ? (
                        <CheckCircle2 size={11} />
                      ) : qz.status === 'Awaiting results' ? (
                        <EyeOff size={11} />
                      ) : (
                        <ClipboardList size={11} />
                      )}
                      {qz.status}
                    </span>
                    {qz.graded && (
                      <span className="px-2 py-0.5 rounded-full bg-elevated border border-border-subtle text-[10px] font-semibold text-text-secondary">
                        Graded
                      </span>
                    )}
                  </div>
                </div>

                <p className="mt-1 text-xs text-text-muted">
                  {qz.course} · {qz.topic}
                </p>

                <div className="mt-4 flex items-center gap-4 text-xs text-text-secondary">
                  <span className="inline-flex items-center gap-1.5">
                    <ClipboardList size={13} className="text-text-muted" />
                    {qz.questions} questions
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock size={13} className="text-text-muted" />
                    {qz.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Trophy size={13} className="text-text-muted" />
                    {qz.xp} XP
                  </span>
                </div>
              </div>

              <Link
                to={qz.to}
                className={`mt-5 w-full py-2.5 rounded-btn text-center text-xs font-semibold transition-colors ${
                  qz.status === 'Not started'
                    ? 'bg-brand-blue hover:bg-brand-blue-hover text-slate-950'
                    : 'bg-canvas border border-border-subtle hover:border-brand-blue text-white'
                }`}
              >
                {qz.status === 'Not started' ? 'Start quiz' : 'Review answers'}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}

