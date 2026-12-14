import React, { useState } from 'react';
import { Plus, Trash2, Save, ChevronUp, ChevronDown } from 'lucide-react';

const blankQuestion = () => ({
  id: crypto.randomUUID(),
  text: '',
  options: ['', '', '', ''],
  correctIndex: 0,
  explanation: ''
});

export default function CustomQuizBuilderView({ onSave }) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Data Structures & Algorithms');
  const [difficulty, setDifficulty] = useState('Intermediate');
  const [duration, setDuration] = useState(10);
  const [description, setDescription] = useState('');
  const [questions, setQuestions] = useState([blankQuestion()]);
  const [error, setError] = useState('');

  const updateQuestion = (id, patch) => setQuestions(current => current.map(q => q.id === id ? { ...q, ...patch } : q));
  const updateOption = (id, index, value) => setQuestions(current => current.map(q => q.id === id ? { ...q, options: q.options.map((option, i) => i === index ? value : option) } : q));

  const handleSaveQuiz = (event) => {
    event.preventDefault();
    setError('');
    if (!title.trim()) return setError('Enter a title for this quiz.');
    if (!questions.length) return setError('Add at least one question.');
    const invalidIndex = questions.findIndex(q => !q.text.trim() || q.options.some(option => !option.trim()));
    if (invalidIndex !== -1) return setError(`Complete the question and all four options for Question ${invalidIndex + 1}.`);
    const cleanedQuestions = questions.map(q => ({ ...q, text: q.text.trim(), options: q.options.map(o => o.trim()), explanation: q.explanation.trim() }));
    onSave({ id: crypto.randomUUID(), title: title.trim(), category, difficulty, duration: Number(duration), description: description.trim(), questions: cleanedQuestions, createdAt: new Date().toISOString(), source: 'user' });
    setTitle(''); setDescription(''); setQuestions([blankQuestion()]);
  };

  return (
    <form onSubmit={handleSaveQuiz} className="max-w-4xl mx-auto space-y-6">
      <header><h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">Create a quiz</h2><p className="text-sm text-slate-500 mt-1">Build your own question bank. Published quizzes are saved in this browser in the current version.</p></header>
      <section className="p-6 rounded-2xl bg-white dark:bg-[#1E1F35] border border-slate-200 dark:border-slate-800 space-y-4">
        <h3 className="font-bold">Quiz details</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <label className="text-sm font-medium">Quiz title<input required maxLength={90} value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. Database Normalization" className="mt-2 w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent p-3 text-sm" /></label>
          <label className="text-sm font-medium">Category<select value={category} onChange={e => setCategory(e.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent p-3 text-sm"><option>Data Structures & Algorithms</option><option>Web Development</option><option>Computer Science</option><option>Database Management</option><option>Programming</option><option>Aptitude</option><option>Other</option></select></label>
          <label className="text-sm font-medium">Difficulty<select value={difficulty} onChange={e => setDifficulty(e.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent p-3 text-sm"><option>Beginner</option><option>Intermediate</option><option>Advanced</option></select></label>
          <label className="text-sm font-medium">Time limit (minutes)<input type="number" min="1" max="180" required value={duration} onChange={e => setDuration(e.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent p-3 text-sm" /></label>
        </div>
        <label className="block text-sm font-medium">Description<textarea maxLength={300} value={description} onChange={e => setDescription(e.target.value)} placeholder="What will learners practise?" rows={2} className="mt-2 w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent p-3 text-sm" /></label>
      </section>
      <div className="flex items-center justify-between"><div><h3 className="font-bold text-slate-800 dark:text-slate-100">Questions ({questions.length})</h3><p className="text-xs text-slate-500">Each question has four options and one correct answer.</p></div><button type="button" onClick={() => setQuestions(qs => [...qs, blankQuestion()])} className="inline-flex items-center gap-2 rounded-xl bg-indigo-50 text-indigo-700 px-4 py-2 text-sm font-bold"><Plus size={16}/> Add question</button></div>
      {questions.map((q, index) => (
        <section key={q.id} className="p-5 rounded-2xl bg-white dark:bg-[#1E1F35] border border-slate-200 dark:border-slate-800 space-y-4">
          <div className="flex justify-between items-center"><h4 className="font-bold">Question {index + 1}</h4><div className="flex gap-2"><button type="button" disabled={index === 0} onClick={() => setQuestions(qs => { const next=[...qs]; [next[index-1],next[index]]=[next[index],next[index-1]]; return next; })} className="p-2 rounded-lg hover:bg-slate-100 disabled:opacity-30" aria-label="Move question up"><ChevronUp size={16}/></button><button type="button" disabled={questions.length === 1} onClick={() => setQuestions(qs => qs.filter(item => item.id !== q.id))} className="p-2 rounded-lg text-rose-500 hover:bg-rose-50 disabled:opacity-30" aria-label="Delete question"><Trash2 size={16}/></button></div></div>
          <textarea value={q.text} onChange={e => updateQuestion(q.id,{text:e.target.value})} required rows={2} placeholder="Write your question" className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent p-3 text-sm" />
          <div className="grid md:grid-cols-2 gap-3">{q.options.map((option, optionIndex) => <label key={optionIndex} className={`flex items-center gap-2 rounded-xl border p-3 ${q.correctIndex === optionIndex ? 'border-emerald-500 bg-emerald-50/60 dark:bg-emerald-900/10' : 'border-slate-200 dark:border-slate-700'}`}><input type="radio" name={`correct-${q.id}`} checked={q.correctIndex === optionIndex} onChange={() => updateQuestion(q.id,{correctIndex:optionIndex})} aria-label={`Mark option ${optionIndex+1} correct`} /><input value={option} onChange={e => updateOption(q.id,optionIndex,e.target.value)} required placeholder={`Option ${optionIndex+1}`} className="w-full bg-transparent text-sm outline-none" /></label>)}</div>
          <p className="text-xs text-slate-500">Select the radio button beside the correct answer.</p>
          <label className="block text-sm font-medium">Explanation (optional)<textarea value={q.explanation} onChange={e => updateQuestion(q.id,{explanation:e.target.value})} rows={2} placeholder="Explain why this answer is correct" className="mt-2 w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent p-3 text-sm" /></label>
        </section>
      ))}
      {error && <p role="alert" className="rounded-xl bg-rose-50 text-rose-700 p-3 text-sm">{error}</p>}
      <button type="submit" className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white py-3.5 font-bold"><Save size={17}/> Save & publish quiz</button>
    </form>
  );
}
