import { useCallback, useEffect, useState } from 'react';
import { loadProgress, saveProgress, resetProgress, totalStars, currentStreak } from './lib/progress.js';
import { canSpeak } from './lib/speech.js';
import { useSpeech } from './hooks/useSpeech.js';
import Header from './components/Header.jsx';
import Dashboard from './components/Dashboard.jsx';
import Session from './components/Session.jsx';

// Top level: which screen is showing (dashboard or a study session) and the saved progress.
export default function App() {
  const [p, setP] = useState(loadProgress);
  const [screen, setScreen] = useState('dashboard');
  const [session, setSession] = useState(null);
  // These two survive between sessions, as in the design.
  const [showKo, setShowKo] = useState(true);
  const [role, setRole] = useState('S');
  const speech = useSpeech();

  useEffect(() => saveProgress(p), [p]);

  const updateProgress = useCallback((change) => setP((prev) => change(prev)), []);

  const goDashboard = useCallback(() => {
    speech.stop();
    setScreen('dashboard');
  }, [speech]);

  const openSession = useCallback((ses, idx = 0) => {
    speech.stop();
    // `run` makes every open a fresh session, even when reopening the same day.
    setSession({ ...ses, startIdx: idx, run: Date.now() });
    setScreen('session');
    updateProgress((prev) => ({ ...prev, last: { key: ses.key, idx } }));
    window.scrollTo(0, 0);
  }, [speech, updateProgress]);

  const doReset = useCallback(() => setP(resetProgress()), []);

  return (
    <div className="app">
      <Header onHome={goDashboard} stars={totalStars(p)} streak={currentStreak(p)} />
      <main className="main">
        {!canSpeak && (
          <div role="status" className="notice">
            이 브라우저에서는 소리 듣기가 지원되지 않아요. Chrome, Edge, Safari에서 열어 주세요.
          </div>
        )}
        {screen === 'dashboard' || !session ? (
          <Dashboard p={p} updateProgress={updateProgress} onReset={doReset} openSession={openSession} />
        ) : (
          <Session
            key={`${session.key}-${session.run}`}
            session={session}
            p={p}
            updateProgress={updateProgress}
            speech={speech}
            showKo={showKo}
            setShowKo={setShowKo}
            role={role}
            setRole={setRole}
            goDashboard={goDashboard}
            openSession={openSession}
          />
        )}
      </main>
    </div>
  );
}
