import { canListen } from '../lib/speech.js';
import { pad, unitOf } from '../sessions.js';
import { C } from '../theme.js';
import Illustration from './Illustration.jsx';
import { MicNote, PrevNext } from './ItemFooter.jsx';
import { lineView } from './lineView.js';

// B. Learn — one expression: illustration, both lines, Korean toggle, recall mode, 3× repeat.
export default function Learn({
  item, isFirst, prevItem, nextItem, nextLabel, lineState, revealed,
  showKo, toggleKo, recall, toggleRecall, repeats, completed, repeating, listenRepeat, markComplete,
}) {
  const unit = unitOf(item);

  return (
    <div className="col" data-screen-label="Learn" style={{ gap: 18 }}>
      <div className="panel card learn-grid">
        <div className="picture">
          <div className="row wrap" style={{ gap: 8, justifyContent: 'center' }}>
            <span className="tag-navy">{`#${pad(item.id)}`}</span>
            <span className="tag-white">{`UNIT ${pad(unit.id)} · ${unit.en}`}</span>
          </div>
          <Illustration item={item} size={150} alt={`표현 ${item.id} 그림`} />
          {recall && (
            <span style={{ fontSize: 16, fontWeight: 800, color: C.tealDark, textAlign: 'center' }}>그림을 보고 영어로 말해 보세요</span>
          )}
        </div>

        <div className="col" style={{ gap: 14 }}>
          {item.lines.map((line, i) => {
            const l = lineView(line, i, 'learn', lineState);
            const showEn = !recall || revealed[i];
            return (
              <div key={i} className="line-card" style={{ background: l.tint }}>
                <div className="row" style={{ justifyContent: 'space-between', gap: 10 }}>
                  <span className="row" style={{ gap: 8, fontSize: 15, fontWeight: 900, color: l.accent }}>
                    <span className="role-dot" style={{ background: l.accent }}>{l.role}</span>
                    {l.roleLabel}
                  </span>
                  <button className="play-btn" onClick={l.play} aria-label={l.playAria} style={{ color: l.accent }}>{l.playLabel}</button>
                </div>
                {showEn ? <span className="line-en">{l.en}</span> : <span className="line-hint">{l.hint}</span>}
                {showKo && showEn && <span className="line-ko">{l.ko}</span>}
                {l.feedback && (
                  <div className="heard">
                    <span style={{ fontSize: 15, fontWeight: 900, color: l.feedback.color }}>{l.feedback.text}</span>
                    <span className="muted" style={{ fontSize: 14 }}>{l.feedback.heard}</span>
                  </div>
                )}
                {recall && !revealed[i] && (
                  <div className="row wrap" style={{ gap: 8 }}>
                    {canListen && (
                      <button className="action" onClick={l.check} disabled={l.micBusy} style={{ background: l.accent, color: '#fff' }}>{l.micLabel}</button>
                    )}
                    <button className="action" onClick={l.reveal} style={{ background: '#fff', color: C.text }}>정답 보기</button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="row wrap" style={{ gap: 10 }}>
        <button className="toggle" onClick={toggleKo} aria-pressed={!showKo}
          style={{ borderColor: showKo ? C.line : C.teal, background: showKo ? C.white : C.tealTint }}>
          {showKo ? '한국어 숨기기' : '한국어 보이기'}
        </button>
        <button className="toggle" onClick={toggleRecall} aria-pressed={recall}
          style={{ borderColor: recall ? C.teal : C.line, background: recall ? C.tealTint : C.white }}>
          {recall ? '기억하기 모드 끄기' : '기억하기 모드 (영어 가리기)'}
        </button>
      </div>
      {recall && <MicNote />}

      <div className="repeat-bar card">
        <div className="row wrap" style={{ gap: 16 }}>
          <button className="repeat-btn lift" onClick={listenRepeat}>{repeating ? '■ 멈추기' : '▶ 듣고 따라 말하기'}</button>
          <div className="col" style={{ gap: 6 }}>
            <div className="row" style={{ gap: 8 }}>
              {[0, 1, 2].map((i) => (
                <span key={i} className="repeat-dot"
                  style={{ background: i < repeats ? C.teal : C.white, borderColor: i < repeats ? C.teal : C.grey }} />
              ))}
              <span style={{ fontSize: 18, fontWeight: 900, marginLeft: 4 }}>{`${Math.min(repeats, 3)}/3`}</span>
            </div>
            <span className="muted" style={{ fontSize: 14, fontWeight: 700 }}>듣고 소리 내어 따라 말해요</span>
          </div>
        </div>
        {completed ? (
          <span className="done-chip">✓ 완료한 표현이에요</span>
        ) : repeats >= 3 ? (
          <button className="complete-btn" onClick={markComplete}>완료 표시하기 ✓</button>
        ) : (
          <span className="locked-chip">3번 따라 말하면 완료할 수 있어요</span>
        )}
      </div>

      <PrevNext isFirst={isFirst} prevItem={prevItem} nextItem={nextItem} nextLabel={nextLabel} />
    </div>
  );
}
