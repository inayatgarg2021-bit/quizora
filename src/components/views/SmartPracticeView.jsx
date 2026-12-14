import React, { useMemo } from 'react';
import { Sparkles, Brain } from 'lucide-react';

export default function SmartPracticeView({ userData, quizzes, onStartSession }) {
  const questionPool = useMemo(() => {
    const attemptsByCategory = new Map();
    userData.attempts.forEach(attempt => {
      const item = attemptsByCategory.get(attempt.category) || { score: 0, count: 0 };
      item.score += Number(attempt.score) || 0; item.count += 1;
      attemptsByCategory.set(attempt.category, item);
    });
    const mistakeIds = new Set(userData.mistakes.map(m => m.questionId));
    return quizzes.flatMap(quiz => quiz.questions.map(question => {
      const history = attemptsByCategory.get(quiz.category);
      const accuracy = history?.count ? history.score / history.count : null;
      const weakness = accuracy === null ? 0.5 : (100 - accuracy) / 100;
      return { ...question, _quiz: quiz, _priority: (mistakeIds.has(question.id) ? 2 : 0) + weakness };
    })).sort((a,b) => b._priority - a._priority).slice(0,5);
  }, [quizzes, userData.attempts, userData.mistakes]);

  const handleGenerateSession = () => {
    if (!questionPool.length) return;
    const questions = questionPool.map(({ _quiz, _priority, ...question }) => question);
    onStartSession({ id: `adaptive-${Date.now()}`, title: 'Personalised Practice', category: 'Adaptive Practice', difficulty: 'Adaptive', duration: Math.max(5, questions.length * 2), description: 'Questions prioritised using your recorded mistakes and category performance.', questions });
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 text-center">
      <div className="p-8 rounded-2xl bg-white dark:bg-[#1E1F35] border border-slate-200 dark:border-slate-800 space-y-6 shadow-xl">
        <div className="w-16 h-16 rounded-2xl bg-indigo-600 text-white flex items-center justify-center mx-auto"><Brain className="w-8 h-8" /></div>
        <div className="space-y-2"><h2 className="text-2xl font-extrabold text-slate-800 dark:text-slate-100">Adaptive Practice</h2><p className="text-sm text-slate-500 max-w-md mx-auto">This version prioritises questions you've previously answered incorrectly, then favours categories where your recorded quiz accuracy is lower. It is a rule-based algorithm, not an AI model.</p></div>
        {questionPool.length ? <><p className="text-xs text-slate-500">{questionPool.length} question{questionPool.length===1?'':'s'} available from your quiz library.</p><button onClick={handleGenerateSession} className="px-8 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm shadow-lg inline-flex items-center gap-2 mx-auto"><Sparkles size={16}/> Start personalised practice</button></> : <div className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 p-6"><p className="font-semibold">Your question pool is empty</p><p className="mt-1 text-sm text-slate-500">Create a quiz with questions first. Smart Practice will use that question bank and your results.</p></div>}
      </div>
    </div>
  );
}
