# ScholarsVista – Classroom English (React)

Practice classroom English. Build confidence. Speak up in class.

A practice app for Grade 6 students, built from the ScholarsVista G6 Classroom English workbook (50 expressions, 7 units, 10-day plan). It's a React port of the `Classroom English App v2` design.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

Needs Node.js 20.19 or newer.

## Deploy to Vercel

The project is ready for Vercel as it is. `vercel.json` sets the build command (`npm run build`) and the output folder (`dist`).

**From the Vercel website**
1. Push this folder to a GitHub, GitLab or Bitbucket repository.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Vercel detects **Vite** and fills in the settings. Click **Deploy**.

**From the command line**
```bash
npm install -g vercel
vercel          # preview deployment
vercel --prod   # production deployment
```

There are no environment variables or backend to set up. Vercel serves the site over HTTPS, which the microphone check needs.

## Illustrations

The 50 workbook pictures are in `public/assets/illustrations/` (`01.png` … `50.png`), copied from the design project. If one fails to load, the app shows the expression number in its place.

## Features
- **Dashboard**: shows today's target, overall progress, stars, study streak, the 10-day journey and the 7 units. Progress can be reset after a confirmation.
- **Learn**: one expression at a time, with its illustration. Separate play buttons for the teacher and student lines, a show/hide toggle for Korean, a recall mode that hides the English, and a 3-repeat counter. The "complete" button unlocks after 3 repeats.
- **Role-play**: Student mode or Teacher mode. The app speaks the other role, and you can swap roles.
- **Quiz**: 3 questions (choose the reply, match pairs, fill the blank) with instant feedback, an explanation, a score, retry, and stars.
- **Summary**: expressions practised and completed, repeats, quiz score, stars, and the recommended next session.

## Structure
- `src/App.jsx`: top-level state (saved progress, dashboard or session)
- `src/components/`: `Header`, `Dashboard`, `Session` (stage tabs and expression navigation), `Learn`, `RolePlay`, `Quiz`, `Summary`
- `src/data/expressions.js`: all 50 workbook exchanges, the units, and the 10-day plan
- `src/lib/speech.js`: text-to-speech, speech recognition and word matching (Web Speech API)
- `src/lib/progress.js`: saves progress in localStorage (key `sv-classroom-english-v3`)
- `src/lib/quiz.js`: builds quizzes only from workbook sentences
- `src/hooks/useSpeech.js`: tracks which button is speaking and lets a second press stop it
- `src/config.js`: speech rate, mic pass score, first-letter hints
- `src/theme.js`, `src/styles.css`: colours and styles

## Notes
- There's no backend, login or external AI. Everything runs in the browser.
- The mic check counts the recognised words of the target sentence. It does not score pronunciation.
- Speech recognition works in Chrome, Edge and Safari. Other browsers fall back to self-check ("정답 보기").
