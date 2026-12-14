# QUIZORA — curated question-bank release

## What's included

- **17 predefined quizzes and 170 authored multiple-choice questions** across DSA, Web Development, Computer Science and Aptitude.
- Every question includes four options, a correct answer and an explanation.
- Beginner and intermediate difficulty levels, with topic labels for targeted practice.
- Search checks quiz titles, descriptions, categories and question text.
- Category filters and catalogue totals update from the actual bundled question bank.
- Your custom quizzes remain separate from the curated system catalogue and are retained in browser storage.
- Learner activity starts empty: no fake attempts, XP, streaks, mistakes or unlocked achievements are seeded.
- Existing saved custom quizzes from the previous `quizora_app_state_v2` release are migrated when possible; the curated catalogue is restored alongside them.

## Included quiz topics

### Data Structures & Algorithms
1. Arrays & Strings
2. Linked Lists
3. Stacks & Queues
4. Trees & Binary Search Trees
5. Graphs & Traversals
6. Sorting & Searching

### Web Development
7. HTML Foundations
8. CSS Layout & Responsive Design
9. JavaScript Essentials
10. React Fundamentals

### Computer Science
11. DBMS & SQL
12. Operating Systems
13. Computer Networks
14. Object-Oriented Programming

### Aptitude
15. Quantitative Aptitude
16. Logical Reasoning
17. Verbal Ability

## Run on macOS

1. Extract the ZIP file.
2. Open the `quizora-react-project-final` folder in VS Code.
3. Open Terminal in that folder.
4. Run `npm install`.
5. Run `npm run dev`.
6. Open the localhost URL printed by Vite.

## Where the question bank lives

`src/data/questionBank.js` contains the curated quizzes. Each quiz has an ID, title, category, difficulty, duration, description and `questions` array. Each question has an ID, text, four options, `correctIndex`, explanation and topic.

To add content later, follow the same object shape. Do not put learner attempts or personal activity in this file; those belong in the user's data store.

## Data and security limitations

This release bundles learning content in the frontend and stores learner activity/custom quizzes in browser `localStorage`. It is useful as a local project milestone, but it is **not yet a cloud-backed multi-user production app**. Data does not synchronise across browsers or devices. The existing authentication UI is still a prototype; do not use a real or reused password there. Supabase Authentication and PostgreSQL still need to be configured before public deployment.

## Build verification

The source files and question-bank data were inspected, and the bank was checked for valid four-option questions and valid answer indexes. A production Vite build could not be completed in the preparation environment because dependency installation did not finish and the Vite executable was unavailable. Run `npm install` and `npm run build` locally to verify the build on your machine.
