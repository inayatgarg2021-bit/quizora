// QUIZORA starts with an empty workspace. All quizzes, attempts, goals and
// achievements are created from real user activity; no demo records are seeded.
export const SYSTEM_THEME_KEY = 'quizora_theme';
export const LOCAL_DATA_KEY = 'quizora_app_state_v3';

import { INITIAL_QUIZZES } from './questionBank';
export { INITIAL_QUIZZES };

export const INITIAL_USER_STATE = {
  profile: {
    name: 'Learner',
    email: '',
    avatar: null,
    targetDailyQuizzes: 1,
    preferredCategory: '',
    examDate: ''
  },
  stats: {
    xp: 0,
    streak: 0,
    lastActiveDate: null
  },
  attempts: [],
  mistakes: [],
  bookmarks: [],
  studyPlan: [],
  achievements: [
    { id: 'first-quiz', title: 'First Steps', desc: 'Complete your first quiz attempt', icon: 'Zap', unlocked: false },
    { id: 'perfect-score', title: 'Perfectionist', desc: 'Score 100% on a quiz', icon: 'Trophy', unlocked: false },
    { id: 'quiz-creator', title: 'Quiz Creator', desc: 'Publish your first custom quiz', icon: 'Plus', unlocked: false },
    { id: 'streak-7', title: 'Streak Master 7D', desc: 'Maintain a 7-day learning streak', icon: 'Flame', unlocked: false },
    { id: 'speed-demon', title: 'Speed Demon', desc: 'Finish a quiz in under half its time', icon: 'Clock', unlocked: false }
  ]
};
