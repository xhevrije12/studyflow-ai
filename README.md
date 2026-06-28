# StudyFlow AI

StudyFlow AI is an intelligent study management web application for students. It helps users organize subjects, generate smart study plans, manage tasks and notes, track Pomodoro focus sessions, and analyze progress through a polished SaaS-style dashboard.

## Tech Stack

- React + Vite
- TypeScript
- Tailwind CSS
- React Router
- Recharts
- Lucide React
- LocalStorage persistence

## Features

### Landing Page
- Modern hero section
- SaaS-style feature cards
- Clear call-to-action buttons

### Dashboard
- Total subjects
- Pending and completed tasks
- Upcoming exams
- Study streak
- Weekly study hours
- Recommended study plan
- Recent notes
- Progress charts

### Subjects
- Add, edit and delete subjects
- Difficulty level: Easy, Medium, Hard
- Exam date
- Weekly study goal
- Progress percentage
- Subject color labels

### AI Study Planner
- Generates a simulated AI study plan
- Uses subject difficulty, exam date, weak topics and available hours
- Prioritizes hard subjects and closer exams
- Creates day-by-day study blocks with methods and estimated time

### Tasks
- Add and delete tasks
- Mark tasks as completed
- Filter by all, pending, completed or high priority
- Assign tasks to subjects
- Due dates and priority labels

### Notes
- Create study notes
- Add subject and tags
- Search notes
- Generate AI-like summaries locally

### Pomodoro Timer
- 25 minute focus session
- 5 minute short break
- 15 minute long break
- Start, pause and reset
- Saves completed sessions to localStorage

### Analytics
- Weekly study hours chart
- Task completion chart
- Subject progress chart
- Pomodoro sessions chart
- Insights: most studied subject, lowest progress, completion rate, next focus subject

### Settings
- Dark mode / light mode
- Change username
- Set daily study goal
- Clear local data

## Installation

```bash
npm install
npm run dev
```

Open the local URL shown in the terminal.

## Build for Production

```bash
npm run build
```

The production files will be created in the `dist` folder.

## Deploy on Netlify

1. Push this project to GitHub.
2. Go to Netlify and choose **Add new site**.
3. Connect your GitHub repository.
4. Build command:

```bash
npm run build
```

5. Publish directory:

```bash
dist
```

## Portfolio Explanation

StudyFlow AI demonstrates practical front-end development skills through a real student productivity use case. The project includes reusable components, TypeScript data models, localStorage persistence, dashboards, charts, dynamic forms, AI-like local logic, responsive design and dark mode support.

## Future Improvements

- Add Supabase authentication
- Store data in a real database
- Add real AI summaries with OpenAI or Gemini API
- Add calendar sync
- Add PDF note export
- Add collaborative study groups

## Professor Side Extension

This branch adds the first structure for the professor side of StudyFlow AI.

Planned professor features:

- Teacher Dashboard
- Create Quiz page
- Quiz Results page
- Create Dictation page
- Dictation Results page
- Public Quiz link page for students
- Public Dictation link page for students
- Firebase service placeholders for the next phase
- TypeScript models for quizzes, dictations and submissions

Planned Firebase collections:

- `quizzes`
- `quizSubmissions`
- `dictations`
- `dictationSubmissions`

Next development steps:

1. Connect Firebase Authentication for professor login.
2. Connect Cloud Firestore for quizzes and submissions.
3. Add manual quiz creation and result saving.
4. Add shareable quiz links.
5. Add dictation audio upload/recording.
6. Add AI quiz generation and AI dictation checking.
