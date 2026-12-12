import { countCompleted } from '../lib/progress.js';
import { byId, daySession, nextDay } from '../sessions.js';
import { C } from '../theme.js';
import Illustration from './Illustration.jsx';

// E. Summary — what was practised this session and what to study next.
export default function Summary({ session, p, visited, goDashboard, openSession }) {
  const ids = session.ids;
  const completed = countCompleted(p, ids);
  const repeatSum = ids.reduce((sum, id) => sum + Math.min(p.repeats[id] || 0, 3), 0);
  const quiz = p.quiz[session.key];
  const score = quiz ? quiz.last : null;
  const next = nextDay(p);
  const allDone = completed === ids.length;
  const name = p.name || '친구';

  const stats = [
    { label: '연습한 표현', value: `${Object.keys(visited).length}개`, color: C.text },
    { label: '완료한 표현', value: `${completed} / ${ids.length}`, color: C.tealDark },
    { label: '따라 말하기', value: `${repeatSum} / ${ids.length * 3}`, color: C.text },
    { label: '퀴즈 점수', value: score == null ? '–' : `${score} / 3`, color: C.navy },
    { label: '받은 별', value: score == null ? '–' : '★'.repeat(score) + '☆'.repeat(3 - score), color: C.star },
  ];

  return (
    <div className="summary" data-screen-label="Summary">
      <div className="summary-hero">
        <span style={{ fontSize: 16, fontWeight: 900, color: '#9FE3EE' }}>{`${session.title} 학습 결과`}</span>
        <span style={{ fontSize: 'clamp(28px, 4.5vw, 38px)', fontWeight: 900, lineHeight: 1.2 }}>
          {allDone ? `${name}, 정말 잘했어요!` : `${name}, 좋은 출발이에요!`}
        </span>
        <span style={{ fontSize: 18, fontWeight: 600, color: '#D3D8F2' }}>
          {allDone
            ? '오늘의 표현을 모두 완료했어요. 수업 시간에 자신 있게 말해 봐요!'
            : `아직 완료하지 않은 표현이 ${ids.length - completed}개 있어요. 3번 따라 말하고 완료해 봐요.`}
        </span>
      </div>

      <div className="summary-stats">
        {stats.map((s) => (
          <div key={s.label} className="card col" style={{ borderRadius: 20, padding: 16, gap: 6 }}>
            <span className="muted" style={{ fontSize: 14, fontWeight: 800 }}>{s.label}</span>
            <span style={{ fontSize: 26, fontWeight: 900, color: s.color }}>{s.value}</span>
          </div>
        ))}
      </div>

      <div className="card" style={{ borderRadius: 24, padding: '8px 18px' }}>
        {ids.map((id) => {
          const item = byId(id);
          const done = p.completed[id];
          return (
            <div key={id} className="summary-row">
              <Illustration item={item} size={40} />
              <span style={{ fontSize: 16, fontWeight: 700, lineHeight: 1.4, flex: 1 }}>{item.lines[0].en}</span>
              <span className="pill" style={{
                flex: 'none', fontSize: 14, fontWeight: 900, padding: '6px 12px',
                background: done ? C.tealTint : '#EEF2F5', color: done ? C.tealDark : C.muted,
              }}>
                {done ? '완료' : '연습 중'}
              </span>
            </div>
          );
        })}
      </div>

      <div className="next-rec">
        <span className="col" style={{ gap: 4 }}>
          <span style={{ fontSize: 14, fontWeight: 900, color: C.tealDark }}>다음 추천 학습</span>
          <span style={{ fontSize: 20, fontWeight: 900 }}>
            {next == null ? '모두 완료! DAY 1부터 복습해요' : `DAY ${next} · ${daySession(next).subtitle}`}
          </span>
        </span>
        <div className="row wrap" style={{ gap: 10 }}>
          <button className="btn-ghost" onClick={goDashboard}>대시보드로</button>
          <button className="btn-primary" onClick={() => openSession(daySession(next ?? 1))}>시작하기 →</button>
        </div>
      </div>
    </div>
  );
}
