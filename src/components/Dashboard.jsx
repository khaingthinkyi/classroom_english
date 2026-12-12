import { useState } from 'react';
import { UNITS, TOTAL_DAYS } from '../data/expressions.js';
import { countCompleted, currentStreak, totalStars } from '../lib/progress.js';
import { byId, daySession, nextDay, pad, unitOf, unitSession } from '../sessions.js';
import { C } from '../theme.js';
import Illustration from './Illustration.jsx';

export default function Dashboard({ p, updateProgress, onReset, openSession }) {
  const [editingName, setEditingName] = useState(false);
  const [nameDraft, setNameDraft] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);

  const today = nextDay(p);
  const todayS = daySession(today ?? TOTAL_DAYS);
  const todayDone = countCompleted(p, todayS.ids);
  const firstUnit = unitOf(byId(todayS.ids[0]));
  const doneTotal = Object.keys(p.completed).length;
  const streak = currentStreak(p);

  const saveName = () => {
    const name = nameDraft.trim().slice(0, 12);
    updateProgress((prev) => ({ ...prev, name }));
    setEditingName(false);
  };

  const continueLearning = () => {
    if (today == null) return openSession(daySession(1));
    const session = daySession(today);
    const resumeIdx = p.last && p.last.key === session.key
      ? p.last.idx
      : session.ids.findIndex((id) => !p.completed[id]);
    openSession(session, Math.max(0, resumeIdx));
  };

  return (
    <section className="dash" data-screen-label="Dashboard">
      <div className="col" style={{ gap: 8 }}>
        <div className="row wrap" style={{ gap: 12 }}>
          {editingName ? (
            <>
              <label className="row wrap" style={{ gap: 10 }}>
                <span style={{ fontSize: 18, fontWeight: 800 }}>내 이름</span>
                <input
                  className="name-input"
                  value={nameDraft}
                  onChange={(e) => setNameDraft(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && saveName()}
                  maxLength={12}
                  placeholder="이름을 써 주세요"
                  autoFocus
                />
              </label>
              <button className="btn" onClick={saveName}
                style={{ background: C.navy, color: '#fff', padding: '12px 18px', borderRadius: 14, fontSize: 16, fontWeight: 800 }}>
                저장
              </button>
            </>
          ) : (
            <>
              <h1 className="hello">{`안녕, ${p.name || '친구'}!`}</h1>
              <button className="btn-chip" onClick={() => { setNameDraft(p.name); setEditingName(true); }}>이름 바꾸기</button>
            </>
          )}
        </div>
        <p className="tagline">Practice classroom English. Build confidence. Speak up in class.</p>
      </div>

      {/* Today */}
      <div className="today">
        <div className="col" style={{ gap: 12 }}>
          <span className="today-chip">{today == null ? '모두 완료!' : '오늘의 학습'}</span>
          <span className="today-title">{today == null ? '50개 표현 완료' : `DAY ${today}`}</span>
          <span className="today-sub">
            {today == null ? '처음부터 다시 복습해 볼까요?' : `${todayS.subtitle} · UNIT ${pad(firstUnit.id)} ${firstUnit.en}`}
          </span>
          <div className="row" style={{ gap: 12, marginTop: 4 }}>
            <div className="bar" style={{ flex: 1, maxWidth: 220, background: '#46519A' }}>
              <div style={{ width: `${(todayDone / 5) * 100}%` }} />
            </div>
            <span style={{ fontSize: 16, fontWeight: 800 }}>{`${todayDone} / 5 완료`}</span>
          </div>
          <button className="today-cta lift" onClick={continueLearning}>
            {`${today == null ? '복습하기' : todayDone ? '이어서 학습하기' : '오늘 학습 시작'} →`}
          </button>
        </div>
        <div className="row wrap" style={{ gap: 10, justifyContent: 'center' }}>
          {todayS.ids.map((id) => {
            const done = p.completed[id];
            return (
              <div key={id} className="today-tile">
                <Illustration item={byId(id)} size={58} />
                <span className="today-tile-badge"
                  style={{ background: done ? C.teal : C.white, color: done ? '#10224A' : C.navy }}>
                  {done ? '✓' : id}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Stats */}
      <div className="stats">
        <div className="stat card">
          <span className="stat-label">전체 진도</span>
          <span className="stat-value"><span>{doneTotal}</span><span className="stat-unit"> / 50 표현</span></span>
          <div className="bar" style={{ background: C.tealTint }}><div style={{ width: `${(doneTotal / 50) * 100}%` }} /></div>
        </div>
        <div className="stat card">
          <span className="stat-label">모은 별</span>
          <span className="stat-value"><span style={{ color: C.star }}>★</span><span>{` ${totalStars(p)}`}</span></span>
          <span className="stat-note">퀴즈를 맞히면 별을 받아요</span>
        </div>
        <div className="stat card">
          <span className="stat-label">연속 학습</span>
          <span className="stat-value"><span>{streak}</span><span className="stat-unit"> 일째</span></span>
          <span className="stat-note">{streak ? '내일도 이어서 해 봐요!' : '오늘 학습하면 1일째!'}</span>
        </div>
      </div>

      {/* 10-day journey */}
      <div className="col" style={{ gap: 14 }}>
        <h2 className="h2">10일 학습 여정</h2>
        <div className="days card">
          {Array.from({ length: TOTAL_DAYS }, (_, i) => i + 1).map((n) => {
            const ses = daySession(n);
            const done = countCompleted(p, ses.ids);
            const complete = done === ses.ids.length;
            const isToday = n === today;
            return (
              <button key={n} className="day lift" onClick={() => openSession(ses)} aria-label={`DAY ${n}, ${ses.subtitle}, ${done}/5 완료`}>
                <span className="day-circle" style={{
                  background: complete ? C.teal : isToday ? C.navy : C.white,
                  color: complete ? '#10224A' : isToday ? C.white : C.muted,
                  borderColor: complete ? C.teal : isToday ? C.navy : C.grey,
                }}>
                  {complete ? '✓' : n}
                </span>
                <span style={{ fontSize: 15, fontWeight: 900 }}>{`DAY ${n}`}</span>
                <span className="muted" style={{ fontSize: 13, fontWeight: 700 }}>
                  {complete ? '완료' : isToday ? '오늘' : done ? `${done}/5` : ses.subtitle.replace('표현 ', '')}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Units */}
      <div className="col" style={{ gap: 14 }}>
        <h2 className="h2">7개 단원</h2>
        <div className="units">
          {UNITS.map((u) => {
            const ses = unitSession(u);
            const done = countCompleted(p, ses.ids);
            return (
              <button key={u.id} className="unit" onClick={() => openSession(ses)}>
                <span className="unit-icon"><Illustration item={byId(ses.ids[0])} size={42} /></span>
                <span className="col" style={{ gap: 4, minWidth: 0, flex: 1 }}>
                  <span style={{ fontSize: 13, fontWeight: 900, color: C.navy }}>{`UNIT ${pad(u.id)}`}</span>
                  <span style={{ fontSize: 17, fontWeight: 900, lineHeight: 1.2 }}>{u.en}</span>
                  <span className="muted" style={{ fontSize: 14, fontWeight: 600, lineHeight: 1.3 }}>{u.ko}</span>
                  <span className="row" style={{ gap: 8, marginTop: 4 }}>
                    <span className="unit-bar"><span style={{ width: `${(done / ses.ids.length) * 100}%` }} /></span>
                    <span className="muted" style={{ fontSize: 13, fontWeight: 800 }}>{`${done}/${ses.ids.length}`}</span>
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="row wrap" style={{ justifyContent: 'flex-end', gap: 10 }}>
        {confirmReset ? (
          <>
            <span style={{ fontSize: 15, fontWeight: 800, color: '#8F3D22' }}>모든 진도와 별이 지워져요. 정말 초기화할까요?</span>
            <button className="btn" onClick={() => { onReset(); setConfirmReset(false); }}
              style={{ background: '#C4472A', color: '#fff', padding: '10px 16px', borderRadius: 12, fontSize: 15, fontWeight: 800 }}>
              초기화
            </button>
            <button className="btn-ghost" onClick={() => setConfirmReset(false)}
              style={{ padding: '10px 16px', borderRadius: 12, fontSize: 15, fontWeight: 800 }}>
              취소
            </button>
          </>
        ) : (
          <button className="btn-link" onClick={() => setConfirmReset(true)}>학습 기록 초기화</button>
        )}
      </div>
    </section>
  );
}
