# QUIZORA — Learn & Perform

A React + Vite quiz-learning application with a curated starter question bank, quiz attempts, mistake review, adaptive practice, analytics, study planning and custom quiz creation.

## Quick start

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. For a production build, run `npm run build`.

## Project structure

```text
src/
├── App.jsx
├── data/
│   ├── initialData.js
│   └── questionBank.js
└── components/
    ├── layout/
    ├── ui/
    └── views/
```

`questionBank.js` contains 17 curated quizzes with 170 questions. Learner-specific activity and custom quizzes are stored separately in browser storage. See `SETUP.md` for the complete topic list, data shape and limitations.
