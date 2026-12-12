import { useRef, useState } from 'react';
import * as speechLib from '../lib/speech.js';
import { markStudied } from '../lib/progress.js';
import { PASS_SCORE } from '../config.js';
import { byId, setAt } from '../sessions.js';
import { C, STAGES } from '../theme.js';
import Learn from './Learn.jsx';
import RolePlay from './RolePlay.jsx';
import Quiz from './Quiz.jsx';
import Summary from './Summary.jsx';

const FRESH = { revealed: [false, false], heard: [null, null] };

// One study session (a DAY or a UNIT): Learn → Role-play → Quiz → Summary.
export default function Session({
  session, p, updateProgress, speech, showKo, setShowKo, role, setRole, goDashboard, openSession,
}) {
  const ids = session.ids;
  const [stage, setStageState] = useState('learn');
  const [idx, setIdx] = useState(session.startIdx);
  const [visited, setVisited] = useState({ [ids[session.startIdx]]: true });
  const [recall, setRecall] = useState(false);
  const [revealed, setRevealed] = useState(FRESH.revealed);
  const [heard, setHeard] = useState(FRESH.heard);
  const [listeningIdx, setListeningIdx] = useState(null);
  const [quizRun, setQuizRun] = useState(0);
  // Which expression is on screen right now, so a late mic result can't land on the wrong one.
  const currentRef = useRef(null);
  const micBusyRef = useRef(false);

  const item = byId(ids[idx]);
  currentRef.current = `${stage}-${item.id}`;
  const isLast = idx === ids.length - 1;

  const freshItem = () => {
    setRevealed(FRESH.revealed);
    setHeard(FRESH.heard);
    setListeningIdx(null);
  };

  // Role-play: a partner line that comes first is shown and spoken right away.
  const rolePlayStart = (it, myRole) => {
    const first = it.lines[0];
    if (first.role !== myRole) {
      setRevealed([true, false]);
      speech.play('rp-0', first.en);
    }
  };

  const goItem = (i) => {
    speech.stop();
    setIdx(i);
    setVisited((v) => ({ ...v, [ids[i]]: true }));
    freshItem();
    if (stage === 'roleplay') rolePlayStart(byId(ids[i]), role);
    updateProgress((prev) => ({ ...prev, last: { key: session.key, idx: i } }));
  };

  const setStage = (next) => {
    // Clicking the tab you're already on shouldn't throw away your place.
    // (From the summary, the quiz tab still starts a fresh quiz.)
    if (next === stage) return;
    speech.stop();
    setStageState(next);
    if (next === 'quiz') return setQuizRun((n) => n + 1);
    setIdx(0);
    freshItem();
    if (next === 'roleplay') rolePlayStart(byId(ids[0]), role);
  };

  const prevItem = () => idx > 0 && goItem(idx - 1);
  const nextItem = () => (isLast ? setStage(stage === 'learn' ? 'roleplay' : 'quiz') : goItem(idx + 1));

  const reveal = (i) => setRevealed((r) => setAt(r, i, true));

  // Mic check: count how many words of the target sentence were recognised.
  const check = async (i) => {
    // The browser can only listen once at a time, even if the learner has moved on.
    if (micBusyRef.current) return;
    micBusyRef.current = true;
    const owner = currentRef.current;
    const target = item.lines[i].en;
    setListeningIdx(i);
    let text = '';
    let blocked = false;
    try {
      text = await speechLib.listen();
    } catch (err) {
      blocked = speechLib.MIC_BLOCKED.includes(err.message);
    } finally {
      micBusyRef.current = false;
    }
    if (currentRef.current !== owner) return;
    setListeningIdx(null);
    if (blocked) return setHeard((h) => setAt(h, i, { blocked: true }));
    const { hits, total, score } = speechLib.matchDetail(target, text);
    const passed = score >= PASS_SCORE;
    setHeard((h) => setAt(h, i, { text, hits, total, passed }));
    if (passed) reveal(i);
  };

  const listenRepeat = async () => {
    const id = item.id;
    const finished = await speech.play('repeat', item.lines.map((l) => l.en));
    if (!finished) return;
    updateProgress((prev) => markStudied({ ...prev, repeats: { ...prev.repeats, [id]: (prev.repeats[id] || 0) + 1 } }));
  };

  const markComplete = () => {
    const id = item.id;
    updateProgress((prev) => markStudied({ ...prev, completed: { ...prev.completed, [id]: true } }));
  };

  const changeRole = (r) => {
    speech.stop();
    setRole(r);
    freshItem();
    rolePlayStart(item, r);
  };

  const revealPartner = (i) => {
    reveal(i);
    speech.play(`rp-${i}`, item.lines[i].en);
  };

  const showItemNav = stage === 'learn' || stage === 'roleplay';
  const lineState = { speakingKey: speech.speakingKey, listeningIdx, heard, play: speech.play, check, reveal };
  const itemNav = {
    item, isFirst: idx === 0, prevItem, nextItem,
    nextLabel: isLast ? (stage === 'learn' ? '역할 놀이 시작' : '퀴즈 풀기') : '다음',
  };

  return (
    <section className="session">
      <div className="row wrap" style={{ gap: '14px 20px' }}>
        <button className="btn-ghost" onClick={goDashboard} style={{ padding: '10px 16px', borderRadius: 14, fontSize: 16, fontWeight: 800 }}>← 홈</button>
        <div className="col" style={{ marginRight: 'auto' }}>
          <span style={{ fontSize: 22, fontWeight: 900 }}>{session.title}</span>
          <span className="muted" style={{ fontSize: 15, fontWeight: 700 }}>{session.subtitle}</span>
        </div>
        <nav className="stage-nav" aria-label="학습 단계">
          {STAGES.map((st, i) => {
            const active = st.id === stage || (stage === 'summary' && st.id === 'quiz');
            return (
              <button key={st.id} className="stage-tab" onClick={() => setStage(st.id)} aria-current={active ? 'step' : undefined}
                style={{ background: active ? C.navy : 'transparent', color: active ? C.white : C.text }}>
                <span className="stage-num" style={{ background: active ? C.teal : C.tealTint, color: active ? '#10224A' : C.tealDark }}>{i + 1}</span>
                {st.label}
              </button>
            );
          })}
        </nav>
      </div>

      {showItemNav && (
        <div className="row" style={{ gap: 14 }}>
          <span className="muted" style={{ fontSize: 16, fontWeight: 800, whiteSpace: 'nowrap' }}>{`표현 ${idx + 1} / ${ids.length}`}</span>
          <div style={{ flex: 1, display: 'flex', gap: 6 }}>
            {ids.map((id, i) => (
              <button key={id} className="dot" onClick={() => goItem(i)} aria-label={`표현 ${id}로 이동`}
                style={{ background: i === idx ? C.navy : p.completed[id] ? C.teal : C.grey }} />
            ))}
          </div>
        </div>
      )}

      {stage === 'learn' && (
        <Learn
          {...itemNav}
          lineState={lineState}
          revealed={revealed}
          showKo={showKo}
          toggleKo={() => setShowKo((v) => !v)}
          recall={recall}
          toggleRecall={() => { setRecall((v) => !v); freshItem(); }}
          repeats={p.repeats[item.id] || 0}
          completed={!!p.completed[item.id]}
          repeating={speech.speakingKey === 'repeat'}
          listenRepeat={listenRepeat}
          markComplete={markComplete}
        />
      )}

      {stage === 'roleplay' && (
        <RolePlay
          {...itemNav}
          lineState={lineState}
          revealed={revealed}
          role={role}
          changeRole={changeRole}
          revealPartner={revealPartner}
          showKo={showKo}
        />
      )}

      {stage === 'quiz' && (
        <Quiz
          key={quizRun}
          items={ids.map(byId)}
          sessionKey={session.key}
          updateProgress={updateProgress}
          retry={() => setQuizRun((n) => n + 1)}
          goSummary={() => setStageState('summary')}
        />
      )}

      {stage === 'summary' && (
        <Summary session={session} p={p} visited={visited} goDashboard={goDashboard} openSession={openSession} />
      )}
    </section>
  );
}
