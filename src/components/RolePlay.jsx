import { canListen } from '../lib/speech.js';
import { pad, unitOf } from '../sessions.js';
import { C, ROLE } from '../theme.js';
import Illustration from './Illustration.jsx';
import { MicNote, PrevNext } from './ItemFooter.jsx';
import { lineView } from './lineView.js';

// C. Role-play — the learner plays one role, the app speaks the other.
export default function RolePlay({
  item, isFirst, prevItem, nextItem, nextLabel, lineState, revealed, role: me, changeRole, revealPartner, showKo,
}) {
  const unit = unitOf(item);
  const firstIsMine = item.lines[0].role === me;

  const lines = item.lines
    .map((line, i) => {
      const mine = line.role === me;
      // Student mode hides the student's answer; teacher mode shows the teacher's line.
      const shown = revealed[i] || (mine && me === 'T');
      const prevShown = i === 0 || revealed[0] || (firstIsMine && me === 'T');
      return {
        ...lineView(line, i, 'rp', lineState),
        i, mine, shown,
        hiddenMine: mine && !shown,
        hiddenPartner: !mine && !shown && prevShown,
      };
    })
    .filter((l) => l.shown || l.hiddenMine || l.hiddenPartner || l.i === 0);

  const roleCard = (r, title, desc) => {
    const active = me === r;
    const activeBorder = r === 'S' ? C.orange : C.navy;
    const activeBg = r === 'S' ? C.orangeTint : '#ECEEF8';
    return (
      <button className="role-card" onClick={() => changeRole(r)} role="radio" aria-checked={active}
        style={{ borderColor: active ? activeBorder : C.line, background: active ? activeBg : C.white }}>
        <span style={{ fontSize: 20, fontWeight: 900 }}>{title}</span>
        <span className="muted" style={{ fontSize: 14, fontWeight: 700 }}>{desc}</span>
      </button>
    );
  };

  return (
    <div className="col" data-screen-label="Role-play" style={{ gap: 18 }}>
      <div className="role-pick" role="radiogroup" aria-label="역할 선택">
        {roleCard('S', '나는 학생', 'Student mode · 선생님 말에 대답해요')}
        {roleCard('T', '나는 선생님', 'Teacher mode · 선생님 문장을 연습해요')}
      </div>

      <div className="panel card col" style={{ gap: 18 }}>
        <div className="row wrap" style={{ gap: 14 }}>
          <span className="rp-thumb"><Illustration item={item} size={46} alt={`표현 ${item.id} 그림`} /></span>
          <span className="col">
            <span style={{ fontSize: 14, fontWeight: 900, color: C.navy }}>{`#${pad(item.id)} · UNIT ${pad(unit.id)} · ${unit.en}`}</span>
            <span style={{ fontSize: 18, fontWeight: 900, color: ROLE[me].accent }}>
              {me === 'S' ? '지금 너는 학생이에요 · You are the Student' : '지금 너는 선생님이에요 · You are the Teacher'}
            </span>
          </span>
        </div>

        {lines.map((l) => {
          const align = l.mine ? 'flex-end' : 'flex-start';
          return (
            <div key={l.i} className="bubble-wrap" style={{ alignSelf: align, alignItems: align }}>
              <span style={{ fontSize: 14, fontWeight: 900, color: l.accent }}>{l.mine ? `나 · ${l.short}` : l.short}</span>
              <div className="bubble" style={{ background: l.tint, borderColor: l.border }}>
                {l.shown && (
                  <>
                    <span className="bubble-en">{l.en}</span>
                    {showKo && <span style={{ fontSize: 16, color: '#4A5870', lineHeight: 1.5 }}>{l.ko}</span>}
                  </>
                )}
                {l.hiddenMine && (
                  <>
                    <span style={{ fontSize: 17, fontWeight: 700, lineHeight: 1.5 }}>{l.ko}</span>
                    <span style={{ fontSize: 19, fontWeight: 800, letterSpacing: '0.04em', color: '#7A879B', lineHeight: 1.5, wordBreak: 'break-word' }}>{l.hint}</span>
                  </>
                )}
                {l.hiddenPartner && (
                  <span style={{ fontSize: 17, fontWeight: 700, color: '#7A879B' }}>상대방의 대답을 들어 볼까요?</span>
                )}
              </div>
              {l.feedback && (
                <span style={{ fontSize: 14, color: l.feedback.color, fontWeight: 800 }}>
                  <span>{`${l.feedback.text} `}</span><span className="muted" style={{ fontWeight: 600 }}>{l.feedback.heard}</span>
                </span>
              )}
              <div className="row wrap" style={{ gap: 8, justifyContent: align }}>
                {l.shown && (
                  <button className="rp-btn" onClick={l.play} style={{ border: `1px solid ${C.line}`, background: '#fff', color: l.accent }}>{l.playLabel}</button>
                )}
                {l.mine && canListen && (
                  <button className="rp-btn" onClick={l.check} disabled={l.micBusy} style={{ background: l.accent, color: '#fff' }}>{l.micLabel}</button>
                )}
                {l.hiddenMine && (
                  <button className="rp-btn" onClick={l.reveal} style={{ background: C.text, color: '#fff' }}>정답 보기</button>
                )}
                {l.hiddenPartner && (
                  <button className="rp-btn" onClick={() => revealPartner(l.i)} style={{ background: l.accent, color: '#fff' }}>▶ 대답 듣기</button>
                )}
              </div>
            </div>
          );
        })}
      </div>
      <MicNote />

      <PrevNext isFirst={isFirst} prevItem={prevItem} nextItem={nextItem} nextLabel={nextLabel} />
    </div>
  );
}
