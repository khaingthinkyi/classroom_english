// Learning progress, saved in the browser (localStorage). No server, no account.

// v3: expressions were renumbered to match the workbook PDF, so v2 progress no longer lines up.
const STORAGE_KEY = 'sv-classroom-english-v3';

export function emptyProgress() {
  return {
    name: '',
    completed: {}, // { [expressionId]: true }  — marked complete after 3 repeats
    repeats: {}, // { [expressionId]: number } — listen & repeat attempts
    quiz: {}, // { [sessionKey]: { best, last } } — scores out of 3
    last: null, // { key, idx } — where the student left off
    streak: { count: 0, lastDate: null },
  };
}

export function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return { ...emptyProgress(), ...saved };
  } catch {
    return emptyProgress();
  }
}

// Some browsers block or limit storage (private browsing, school-managed devices).
// The app still works there; it just can't remember progress between visits.
export function saveProgress(progress) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Storage unavailable or full: keep going without saving.
  }
}

export function resetProgress() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Storage unavailable: nothing saved to remove.
  }
  return emptyProgress();
}

// The student's local calendar date (YYYY-MM-DD), so the day changes at their midnight.
const dateKey = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const yesterdayKey = () => {
  const d = new Date();
  d.setDate(d.getDate() - 1); // calendar-aware, so daylight-saving changes don't skip a day
  return dateKey(d);
};

// Call whenever the student practises. Studying on consecutive days grows the streak.
export function markStudied(progress) {
  const today = dateKey(new Date());
  const yesterday = yesterdayKey();
  const { count, lastDate } = progress.streak;
  if (lastDate === today) return progress;
  return { ...progress, streak: { count: lastDate === yesterday ? count + 1 : 1, lastDate: today } };
}

// A streak only counts if the student studied today or yesterday.
export function currentStreak(progress) {
  const { count, lastDate } = progress.streak;
  const today = dateKey(new Date());
  const yesterday = yesterdayKey();
  return lastDate === today || lastDate === yesterday ? count : 0;
}

// One star per correct quiz answer (best attempt per session).
export function totalStars(progress) {
  return Object.values(progress.quiz).reduce((sum, q) => sum + q.best, 0);
}

export function countCompleted(progress, ids) {
  return ids.filter((id) => progress.completed[id]).length;
}
