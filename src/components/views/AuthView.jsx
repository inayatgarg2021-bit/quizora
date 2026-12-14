import React, { useState } from 'react';
import {
  ArrowLeft, BookOpen, Eye, EyeOff, LockKeyhole, Mail, UserRound,
  Sparkles, GraduationCap, ShieldCheck, CheckCircle2, Zap
} from 'lucide-react';

export default function AuthView({ mode, onSwitchMode, onBack, onSuccess }) {
  const isSignup = mode === 'signup';
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    setError('');
    const normalizedEmail = email.trim().toLowerCase();
    if (!normalizedEmail || !password) return setError('Please enter your email and password.');
    if (isSignup && !name.trim()) return setError('Please enter your name.');
    if (isSignup && password.length < 6) return setError('Password must be at least 6 characters.');
    if (isSignup && password !== confirmPassword) return setError('Passwords do not match.');

    let users = [];
    try { users = JSON.parse(localStorage.getItem('quizora_demo_users') || '[]'); } catch { users = []; }

    if (isSignup) {
      if (users.some((user) => user.email === normalizedEmail)) return setError('An account with this email already exists. Please sign in.');
      const user = { name: name.trim(), email: normalizedEmail, password };
      localStorage.setItem('quizora_demo_users', JSON.stringify([...users, user]));
      onSuccess({ name: user.name, email: user.email });
    } else {
      const user = users.find((item) => item.email === normalizedEmail && item.password === password);
      if (!user) return setError('Email or password is incorrect. Create an account first if you are new.');
      onSuccess({ name: user.name, email: user.email });
    }
  };

  const fieldClass = "w-full bg-transparent py-3.5 text-sm text-slate-800 outline-none placeholder:text-slate-400";
  const shellClass = "flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 transition focus-within:border-violet-400 focus-within:ring-4 focus-within:ring-violet-100";

  return (
    <div className="auth-page min-h-screen flex items-center justify-center px-4 py-6 sm:px-8">
      <div className="auth-frame w-full max-w-6xl overflow-hidden rounded-[28px] bg-white shadow-2xl shadow-violet-950/10">
        <section className="auth-visual relative hidden min-h-[700px] flex-col justify-between overflow-hidden p-10 text-white lg:flex xl:p-14">
          <div className="auth-orb auth-orb-one" />
          <div className="auth-orb auth-orb-two" />
          <button onClick={onBack} className="relative z-10 inline-flex w-fit items-center gap-2 text-sm font-semibold text-white/75 transition hover:text-white">
            <ArrowLeft className="h-4 w-4" /> Back to home
          </button>

          <div className="relative z-10 max-w-lg">
            <div className="mb-8 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-white/15 shadow-lg backdrop-blur">
                <BookOpen className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xl font-extrabold tracking-tight">QUIZORA</p>
                <p className="text-[10px] font-bold tracking-[.24em] text-white/65">LEARN & PERFORM</p>
              </div>
            </div>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-violet-100 backdrop-blur">
              <Sparkles className="h-3.5 w-3.5" /> Your next chapter starts here
            </p>
            <h1 className="text-4xl font-extrabold leading-[1.12] tracking-tight xl:text-5xl">
              Turn curiosity<br />into <span className="text-violet-200">confidence.</span>
            </h1>
            <p className="mt-6 max-w-md text-base leading-7 text-white/75">
              A smarter space to practise, understand your progress, and build learning habits that last.
            </p>

            <div className="mt-10 grid max-w-md grid-cols-2 gap-3">
              <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur">
                <GraduationCap className="mb-3 h-5 w-5 text-violet-200" />
                <p className="font-bold">Learn actively</p>
                <p className="mt-1 text-xs text-white/65">Practice with purpose</p>
              </div>
              <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur">
                <Zap className="mb-3 h-5 w-5 text-amber-200" />
                <p className="font-bold">Grow steadily</p>
                <p className="mt-1 text-xs text-white/65">See your progress</p>
              </div>
            </div>
          </div>

          <div className="relative z-10 flex items-center gap-2 text-xs text-white/55">
            <ShieldCheck className="h-4 w-4" /> A focused learning experience, built around you.
          </div>
        </section>

        <section className="auth-form-panel flex min-h-[680px] items-center justify-center px-6 py-10 sm:px-12 lg:px-14 xl:px-20">
          <div className="w-full max-w-md">
            <button onClick={onBack} className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-violet-700 lg:hidden">
              <ArrowLeft className="h-4 w-4" /> Back to home
            </button>

            <div className="mb-9">
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-200 lg:hidden">
                <BookOpen className="h-6 w-6" />
              </div>
              <p className="mb-2 text-xs font-extrabold uppercase tracking-[.2em] text-violet-600">
                {isSignup ? 'Create your account' : 'Welcome to Quizora'}
              </p>
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">
                {isSignup ? 'Start learning smarter.' : 'Welcome back.'}
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                {isSignup ? 'Set up your account and make every practice session count.' : 'Sign in to pick up where your learning journey left off.'}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {isSignup && (
                <label className="block">
                  <span className="mb-2 block text-sm font-semibold text-slate-700">Full name</span>
                  <span className={shellClass}>
                    <UserRound className="h-4 w-4 shrink-0 text-slate-400" />
                    <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="e.g. Alex Morgan" className={fieldClass} />
                  </span>
                </label>
              )}
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-slate-700">Email address</span>
                <span className={shellClass}>
                  <Mail className="h-4 w-4 shrink-0 text-slate-400" />
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" placeholder="you@example.com" className={fieldClass} />
                </span>
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-slate-700">Password</span>
                <span className={shellClass}>
                  <LockKeyhole className="h-4 w-4 shrink-0 text-slate-400" />
                  <input type={showPassword ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} autoComplete={isSignup ? 'new-password' : 'current-password'} placeholder={isSignup ? 'At least 6 characters' : 'Enter your password'} className={fieldClass} />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="text-slate-400 transition hover:text-violet-700" aria-label={showPassword ? 'Hide password' : 'Show password'}>
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </span>
              </label>
              {isSignup && (
                <label className="block">
                  <span className="mb-2 block text-sm font-semibold text-slate-700">Confirm password</span>
                  <span className={shellClass}>
                    <LockKeyhole className="h-4 w-4 shrink-0 text-slate-400" />
                    <input type={showPassword ? 'text' : 'password'} value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} autoComplete="new-password" placeholder="Re-enter your password" className={fieldClass} />
                  </span>
                </label>
              )}

              {error && <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">{error}</p>}

              <button type="submit" className="auth-submit flex w-full items-center justify-center gap-2 rounded-xl py-4 text-sm font-bold text-white transition">
                {isSignup ? 'Create account' : 'Sign in to Quizora'} <CheckCircle2 className="h-4 w-4" />
              </button>
            </form>

            <div className="my-7 flex items-center gap-3">
              <span className="h-px flex-1 bg-slate-200" />
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Your learning space</span>
              <span className="h-px flex-1 bg-slate-200" />
            </div>

            <p className="text-center text-sm text-slate-500">
              {isSignup ? 'Already have an account?' : "Don't have an account?"}{' '}
              <button onClick={onSwitchMode} className="font-bold text-violet-700 transition hover:text-indigo-700">
                {isSignup ? 'Sign in' : 'Create an account'}
              </button>
            </p>
            <p className="mt-7 text-center text-[11px] leading-5 text-slate-400">
              Demo authentication only. Account details are stored in this browser; do not use a real or reused password.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
