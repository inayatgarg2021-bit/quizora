import React, { useMemo } from 'react';
import {
  Trophy, Target, Clock, CheckCircle2, AlertCircle, Flame, Calendar,
  Brain, Play, HelpCircle, ArrowUpRight, BookOpen, Sparkles,
  TrendingUp, ChevronRight, ListChecks, Activity, Zap
} from 'lucide-react';
import MetricCard from '../ui/MetricCard';

const dayKey = (date) => {
  const d = new Date(date);
  return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
};

export default function DashboardView({ userData, quizzes, onNavigate, onStartQuiz }) {
  const attempts = userData.attempts || [];
  const mistakes = userData.mistakes || [];
  const studyPlan = userData.studyPlan || [];
  const totalAttempts = attempts.length;
  const avgAccuracy = useMemo(() => totalAttempts
    ? Math.round(attempts.reduce((sum, item) => sum + (Number(item.score) || 0), 0) / totalAttempts)
    : 0, [attempts]);
  const level = Math.floor((userData.stats?.xp || 0) / 250) + 1;
  const xpIntoLevel = (userData.stats?.xp || 0) % 250;
  const xpProgress = Math.min(100, (xpIntoLevel / 250) * 100);

  const lastAttempt = attempts[0];
  const lastAttemptQuiz = lastAttempt ? quizzes.find((quiz) => quiz.id === lastAttempt.quizId) : null;
  const weakCategory = mistakes[0]?.category;
  const recommendedQuiz = (weakCategory && quizzes.find((quiz) => quiz.category === weakCategory))
    || (lastAttemptQuiz && quizzes.find((quiz) => quiz.id !== lastAttemptQuiz.id))
    || quizzes[0];

  const weeklyActivity = useMemo(() => {
    const today = new Date();
    return Array.from({ length: 7 }, (_, index) => {
      const date = new Date(today);
      date.setDate(today.getDate() - (6 - index));
      const count = attempts.filter((attempt) => attempt.completedAt && dayKey(attempt.completedAt) === dayKey(date)).length;
      return {
        label: date.toLocaleDateString('en-US', { weekday: 'short' }),
        count,
        today: index === 6
      };
    });
  }, [attempts]);
  const maxActivity = Math.max(1, ...weeklyActivity.map((day) => day.count));
  const completedGoals = studyPlan.filter((item) => item.completed).length;
  const pendingGoals = studyPlan.length - completedGoals;
  const recentAttempts = attempts.slice(0, 4);
  const categoryPerformance = useMemo(() => {
    const grouped = {};
    attempts.forEach((attempt) => {
      const category = attempt.category || 'Other';
      if (!grouped[category]) grouped[category] = { total: 0, count: 0 };
      grouped[category].total += Number(attempt.score) || 0;
      grouped[category].count += 1;
    });
    return Object.entries(grouped)
      .map(([category, value]) => ({ category, score: Math.round(value.total / value.count), count: value.count }))
      .sort((a, b) => a.score - b.score)
      .slice(0, 3);
  }, [attempts]);

  const greeting = (() => {
    const hour = new Date().getHours();
    return hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
  })();

  return (
    <div className="dashboard-page space-y-7">
      {/* Welcome / action hero */}
      <section className="dashboard-hero relative overflow-hidden rounded-[28px] p-6 text-white md:p-8 xl:p-10">
        <div className="dashboard-hero-orb dashboard-hero-orb-a" />
        <div className="dashboard-hero-orb dashboard-hero-orb-b" />
        <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-violet-100 backdrop-blur">
              <Sparkles className="h-3.5 w-3.5" />
              {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
            </div>
            <p className="mb-2 text-sm font-semibold text-violet-100">{greeting}, {userData.profile.name || 'Learner'}</p>
            <h2 className="max-w-xl text-3xl font-extrabold leading-tight tracking-tight md:text-4xl">
              Make today a little smarter. <span className="inline-block">✦</span>
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-white/75 md:text-base">
              {totalAttempts
                ? `You've completed ${totalAttempts} quiz ${totalAttempts === 1 ? 'attempt' : 'attempts'} so far. Keep practising to turn progress into mastery.`
                : 'Build your momentum one question at a time. Choose a curated quiz or try a focused practice session.'}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button onClick={() => recommendedQuiz ? onStartQuiz(recommendedQuiz.id) : onNavigate('explore')}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-violet-700 shadow-lg transition hover:-translate-y-0.5 hover:bg-violet-50">
                <Play className="h-4 w-4 fill-current" />
                {totalAttempts ? 'Practice next' : 'Explore quizzes'}
              </button>
              <button onClick={() => onNavigate('smart-practice')}
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20">
                <Brain className="h-4 w-4" /> Smart practice
              </button>
            </div>
          </div>
          <div className="dashboard-level-card w-full max-w-xs rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-md">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-violet-100">YOUR LEARNING LEVEL</span>
              <Trophy className="h-5 w-5 text-amber-200" />
            </div>
            <div className="mt-2 flex items-end gap-2">
              <span className="text-4xl font-extrabold">Level {level}</span>
              <span className="pb-1 text-xs text-white/65">Scholar</span>
            </div>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-black/20">
              <div className="h-full rounded-full bg-gradient-to-r from-amber-200 to-white transition-all" style={{ width: `${xpProgress}%` }} />
            </div>
            <div className="mt-2 flex justify-between text-[11px] text-violet-100/80">
              <span>{xpIntoLevel} / 250 XP</span><span>{Math.max(0, 250 - xpIntoLevel)} XP to next level</span>
            </div>
          </div>
        </div>
      </section>

      {/* Key metrics */}
      <section className="grid grid-cols-2 gap-3 xl:grid-cols-4 xl:gap-4">
        <MetricCard icon={<Trophy className="text-amber-500" />} label="Total XP" value={`${userData.stats?.xp || 0} XP`} sub={`Level ${level} · ${xpIntoLevel}/250 to next`} />
        <MetricCard icon={<Target className="text-violet-500" />} label="Average accuracy" value={`${avgAccuracy}%`} sub={totalAttempts ? `Across ${totalAttempts} attempts` : 'Your results will appear here'} />
        <MetricCard icon={<CheckCircle2 className="text-emerald-500" />} label="Quizzes completed" value={totalAttempts} sub="Total completed attempts" />
        <MetricCard icon={<Flame className="text-orange-500" />} label="Current streak" value={`${userData.stats?.streak || 0} days`} sub="Consecutive active days" />
      </section>

      {/* Main content */}
      <section className="grid gap-6 xl:grid-cols-[minmax(0,1.65fr)_minmax(300px,.85fr)]">
        <div className="space-y-6">
          {/* Activity */}
          <div className="dashboard-panel rounded-2xl border border-slate-200/80 bg-white p-5 md:p-6">
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <Activity className="h-4 w-4 text-violet-600" />
                  <h3 className="font-extrabold text-slate-800 dark:text-slate-100">Your activity</h3>
                </div>
                <p className="mt-1 text-xs text-slate-400">Completed quiz attempts over the last seven days</p>
              </div>
              <button onClick={() => onNavigate('analytics')} className="inline-flex items-center gap-1 text-xs font-bold text-violet-600 hover:text-violet-800">
                Analytics <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="flex h-36 items-end justify-between gap-3 sm:gap-5">
              {weeklyActivity.map((day) => (
                <div key={day.label} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                  <span className={`text-[11px] font-bold ${day.count ? 'text-slate-600' : 'text-slate-300'}`}>{day.count || ''}</span>
                  <div className="flex h-24 w-full items-end justify-center rounded-lg bg-slate-50 dark:bg-slate-800/60">
                    <div className={`w-full max-w-10 rounded-t-lg transition-all ${day.today ? 'bg-gradient-to-t from-violet-600 to-fuchsia-400' : 'bg-gradient-to-t from-indigo-500 to-violet-300'}`}
                      style={{ height: `${day.count ? Math.max(12, (day.count / maxActivity) * 100) : 4}%`, opacity: day.count ? 1 : .18 }} />
                  </div>
                  <span className={`text-[11px] font-semibold ${day.today ? 'text-violet-700' : 'text-slate-400'}`}>{day.label}</span>
                </div>
              ))}
            </div>
            {!totalAttempts && <p className="mt-4 rounded-xl bg-violet-50 px-4 py-3 text-xs text-violet-700">Your activity chart will grow as you complete quizzes. Start with a short practice set.</p>}
          </div>

          {/* Recommended quizzes */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-extrabold text-slate-800 dark:text-slate-100">Picked for your next session</h3>
                <p className="mt-1 text-xs text-slate-400">Explore curated quizzes and keep your skills moving</p>
              </div>
              <button onClick={() => onNavigate('explore')} className="inline-flex items-center gap-1 text-xs font-bold text-violet-600 hover:text-violet-800">
                Browse all <ChevronRight className="h-4 w-4" />
              </button>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {quizzes.length === 0 ? (
                <div className="dashboard-panel md:col-span-2 rounded-2xl border border-dashed border-slate-300 p-8 text-center">
                  <BookOpen className="mx-auto h-8 w-8 text-violet-400" />
                  <p className="mt-3 font-bold text-slate-700 dark:text-slate-200">Your quiz library is waiting</p>
                  <p className="mt-1 text-sm text-slate-500">Browse the catalogue or create a quiz of your own.</p>
                  <button onClick={() => onNavigate('explore')} className="mt-4 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-bold text-white">Explore quizzes</button>
                </div>
              ) : quizzes.slice(0, 2).map((quiz, index) => (
                <article key={quiz.id} className="dashboard-quiz-card rounded-2xl border border-slate-200/80 bg-white p-5 transition hover:-translate-y-1">
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <span className="rounded-lg bg-violet-50 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide text-violet-700">{quiz.category}</span>
                    <span className="text-[10px] font-bold text-slate-400">{index === 0 ? 'SUGGESTED' : 'EXPLORE'}</span>
                  </div>
                  <h4 className="min-h-10 font-extrabold leading-5 text-slate-800 dark:text-slate-100">{quiz.title}</h4>
                  <div className="mt-3 flex items-center gap-4 text-xs text-slate-400">
                    <span className="flex items-center gap-1"><HelpCircle className="h-3.5 w-3.5" /> {quiz.questions?.length || 0} questions</span>
                    <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {quiz.duration} min</span>
                  </div>
                  <button onClick={() => onStartQuiz(quiz.id)} className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-slate-100 py-2.5 text-xs font-extrabold text-slate-700 transition hover:bg-violet-600 hover:text-white dark:bg-slate-800 dark:text-slate-200">
                    Start quiz <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </article>
              ))}
            </div>
          </div>

          {/* Recent attempts */}
          <div className="dashboard-panel rounded-2xl border border-slate-200/80 bg-white p-5 md:p-6">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="font-extrabold text-slate-800 dark:text-slate-100">Recent attempts</h3>
                <p className="mt-1 text-xs text-slate-400">Your latest completed quizzes</p>
              </div>
              <button onClick={() => onNavigate('analytics')} className="text-xs font-bold text-violet-600 hover:underline">View analytics</button>
            </div>
            {recentAttempts.length ? (
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {recentAttempts.map((attempt) => (
                  <div key={attempt.id} className="flex items-center justify-between gap-3 py-3">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-slate-700 dark:text-slate-200">{attempt.quizTitle || 'Quiz attempt'}</p>
                      <p className="mt-1 text-xs text-slate-400">{attempt.category || 'General'} · {attempt.completedAt ? new Date(attempt.completedAt).toLocaleDateString() : 'Date unavailable'}</p>
                    </div>
                    <span className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-extrabold ${attempt.score >= 70 ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>{attempt.score}%</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-xl bg-slate-50 px-4 py-5 text-center dark:bg-slate-800/50">
                <Target className="mx-auto h-6 w-6 text-slate-300" />
                <p className="mt-2 text-sm font-semibold text-slate-600 dark:text-slate-300">No attempts yet</p>
                <p className="mt-1 text-xs text-slate-400">Your completed quizzes will appear here.</p>
              </div>
            )}
          </div>
        </div>

        {/* Right rail */}
        <aside className="space-y-5">
          <div className="dashboard-panel rounded-2xl border border-slate-200/80 bg-white p-5">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-violet-600" />
                <h3 className="text-sm font-extrabold text-slate-800 dark:text-slate-100">Study planner</h3>
              </div>
              <button onClick={() => onNavigate('planner')} className="text-xs font-bold text-violet-600 hover:underline">Manage</button>
            </div>
            {studyPlan.length ? (
              <>
                <div className="mb-4 flex items-center justify-between text-xs">
                  <span className="text-slate-500">{completedGoals} of {studyPlan.length} goals complete</span>
                  <span className="font-extrabold text-violet-700">{Math.round((completedGoals / studyPlan.length) * 100)}%</span>
                </div>
                <div className="mb-4 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div className="h-full rounded-full bg-gradient-to-r from-violet-500 to-teal-400" style={{ width: `${(completedGoals / studyPlan.length) * 100}%` }} />
                </div>
                <div className="space-y-2">
                  {studyPlan.slice(0, 4).map((item) => (
                    <div key={item.id} className="flex items-start gap-2.5 rounded-xl bg-slate-50 p-3 dark:bg-slate-800/50">
                      <span className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${item.completed ? 'bg-emerald-500 text-white' : 'border border-slate-300'}`}>
                        {item.completed && <CheckCircle2 className="h-3 w-3" />}
                      </span>
                      <span className={`text-xs font-medium ${item.completed ? 'text-slate-400 line-through' : 'text-slate-700 dark:text-slate-200'}`}>{item.title}</span>
                    </div>
                  ))}
                </div>
                {pendingGoals > 0 && <p className="mt-3 text-[11px] text-slate-400">{pendingGoals} goal{pendingGoals === 1 ? '' : 's'} left to complete</p>}
              </>
            ) : (
              <div className="rounded-xl bg-violet-50/80 p-4 text-center">
                <ListChecks className="mx-auto h-7 w-7 text-violet-400" />
                <p className="mt-2 text-sm font-bold text-slate-700">Plan a focused session</p>
                <p className="mt-1 text-xs leading-5 text-slate-500">Add a study goal and keep your next steps clear.</p>
                <button onClick={() => onNavigate('planner')} className="mt-3 text-xs font-extrabold text-violet-700">Create a study goal <ArrowUpRight className="inline h-3 w-3" /></button>
              </div>
            )}
          </div>

          {mistakes.length > 0 && (
            <div className="dashboard-focus-card rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50 to-orange-50 p-5">
              <div className="flex items-start gap-3">
                <div className="rounded-xl bg-amber-400 p-2.5 text-white"><AlertCircle className="h-5 w-5" /></div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-extrabold text-amber-950">Revision needs attention</p>
                  <p className="mt-1 text-xs leading-5 text-amber-800/80">{mistakes.length} question{mistakes.length === 1 ? '' : 's'} saved in your Mistake Notebook.</p>
                </div>
              </div>
              <button onClick={() => onNavigate('mistakes')} className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 py-2.5 text-xs font-extrabold text-white transition hover:bg-amber-600">
                Review mistakes <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}

          <div className="dashboard-panel rounded-2xl border border-slate-200/80 bg-white p-5">
            <div className="mb-4 flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-teal-600" />
              <h3 className="text-sm font-extrabold text-slate-800 dark:text-slate-100">Topic snapshot</h3>
            </div>
            {categoryPerformance.length ? (
              <div className="space-y-4">
                {categoryPerformance.map((item) => (
                  <div key={item.category}>
                    <div className="mb-1.5 flex items-center justify-between gap-2 text-xs">
                      <span className="truncate font-semibold text-slate-600 dark:text-slate-300">{item.category}</span>
                      <span className="font-extrabold text-slate-700 dark:text-slate-200">{item.score}%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                      <div className={`h-full rounded-full ${item.score >= 75 ? 'bg-teal-500' : item.score >= 50 ? 'bg-amber-400' : 'bg-rose-400'}`} style={{ width: `${item.score}%` }} />
                    </div>
                    <p className="mt-1 text-[10px] text-slate-400">{item.count} attempt{item.count === 1 ? '' : 's'}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="rounded-xl bg-slate-50 p-4 text-xs leading-5 text-slate-500 dark:bg-slate-800/50">Complete quizzes to see how you're performing across different subjects.</p>
            )}
          </div>

          <button onClick={() => onNavigate('achievements')} className="flex w-full items-center justify-between rounded-2xl border border-violet-100 bg-gradient-to-r from-violet-50 to-indigo-50 p-4 text-left transition hover:border-violet-200 hover:shadow-md">
            <span className="flex items-center gap-3">
              <span className="rounded-xl bg-white p-2 text-violet-600 shadow-sm"><Trophy className="h-5 w-5" /></span>
              <span><span className="block text-sm font-extrabold text-slate-800">Your achievements</span><span className="mt-0.5 block text-[11px] text-slate-500">See milestones you've unlocked</span></span>
            </span>
            <ChevronRight className="h-4 w-4 text-violet-500" />
          </button>
        </aside>
      </section>
    </div>
  );
}
