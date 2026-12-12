import { useState } from 'react';
import { EXPRESSIONS } from '../data/expressions.js';
import { buildQuiz } from '../lib/quiz.js';
import { markStudied } from '../lib/progress.js';
import { C, ROLE } from '../theme.js';

const TYPE_LABEL = { choice: '알맞은 대답 고르기', match: '짝 맞추기', blank: '빈칸 채우기' };
const INSTRUCTION = {
  choice: '이 말에 알맞은 대답은 무엇일까요?',
  match: '먼저 하는 말과 알맞은 대답을 짝지어 보세요.',
  blank: '빈칸에 들어갈 단어를 골라 보세요.',
};
const MESSAGES = [
  '괜찮아요! 한 번 더 연습하면 더 잘할 수 있어요.',
  '좋은 시작이에요! 다시 풀어 볼까요?',
  '거의 다 맞혔어요! 멋져요.',
  '완벽해요! 별 3개를 모두 받았어요.',
];
const LETTERS = ['A', 'B', 'C'];

// D. Quiz — 3 questions built from the session's workbook sentences. Remount (new key) to retry.
export default function Quiz({ items, sessionKey, updateProgress, retry, goSummary }) {
  const [quiz] = useState(() => buildQuiz(items, EXPRESSIONS));
  const [qIndex, setQIndex] = useState(0);
  const [choice, setChoice] = useState(null);
  const [checked, setChecked] = useState(false);
  const [results, setResults] = useState([]);
  const [matchSel, setMatchSel] = useState(null);
  const [matchPairs, setMatchPairs] = useState({});
  const [done, setDone] = useState(false);

  const score = results.filter(Boolean).length;

  if (done) {
    return (
      <div className="quiz" data-screen-label="Quiz">
        <div className="score-card card">
          <span className="muted" style={{ fontSize: 16, fontWeight: 900 }}>퀴즈 점수</span>
          <span style={{ fontSize: 64, fontWeight: 900, lineHeight: 1 }}>{`${score} / 3`}</span>
          <div className="row" style={{ gap: 8 }}>
            {[0, 1, 2].map((i) => (
              <span key={i} style={{ fontSize: 48, lineHeight: 1, color: i < score ? C.star : C.grey }}>★</span>
            ))}
          </div>
          <span style={{ fontSize: 19, fontWeight: 800 }}>{MESSAGES[score]}</span>
          <div className="row wrap" style={{ gap: 10, justifyContent: 'center', marginTop: 6 }}>
            <button className="btn-ghost" onClick={retry}>다시 풀기</button>
            <button className="btn-primary" onClick={goSummary}>학습 결과 보기 →</button>
          </div>
        </div>
      </div>
    );
  }

  const q = quiz[qIndex];
  const correct = results[qIndex];

  // Choice and blank questions give feedback on the first tap.
  const chooseOption = (option) => {
    if (checked) return;
    setChoice(option);
    setChecked(true);
    setResults((r) => [...r, option === q.answer]);
  };

  const selectPrompt = (id) => !checked && setMatchSel(id);
  const assignReply = (reply) => {
    if (checked || matchSel == null) return;
    const pairs = {};
    Object.entries(matchPairs).forEach(([k, v]) => { if (v !== reply) pairs[k] = v; });
    pairs[matchSel] = reply;
    const nextOpen = q.pairs.find((pr) => !pairs[pr.id]);
    setMatchPairs(pairs);
    setMatchSel(nextOpen ? nextOpen.id : null);
  };
  const checkMatch = () => {
    setChecked(true);
    setResults((r) => [...r, q.pairs.every((pr) => matchPairs[pr.id] === pr.reply)]);
    setMatchSel(null);
  };

  const nextQuestion = () => {
    if (qIndex < 2) {
      setQIndex(qIndex + 1);
      setChoice(null);
      setChecked(false);
      setMatchSel(null);
      setMatchPairs({});
      return;
    }
    updateProgress((p) => markStudied({
      ...p, quiz: { ...p.quiz, [sessionKey]: { best: Math.max(score, p.quiz[sessionKey]?.best ?? 0), last: score } },
    }));
    setDone(true);
  };

  const fbLines = q.type === 'match'
    ? q.pairs.map((pr, i) => ({ en: `${i + 1}. ${pr.prompt.en} → ${pr.reply}`, ko: '' }))
    : [{ en: q.explain.en, ko: q.explain.ko }];

  return (
    <div className="quiz" data-screen-label="Quiz">
      <div className="row wrap" style={{ gap: 12, justifyContent: 'space-between' }}>
        <span style={{ fontSize: 18, fontWeight: 900 }}>{`문제 ${qIndex + 1} / 3`}</span>
        <span className="quiz-type">{TYPE_LABEL[q.type]}</span>
      </div>

      <div className="quiz-card card">
        <h2 style={{ margin: 0, fontSize: 22, fontWeight: 900, lineHeight: 1.35 }}>{INSTRUCTION[q.type]}</h2>

        {q.type === 'choice' && (
          <div className="col" style={{ background: ROLE[q.prompt.role].tint, borderRadius: 18, padding: '16px 18px', gap: 4 }}>
            <span style={{ fontSize: 14, fontWeight: 900, color: ROLE[q.prompt.role].accent }}>{ROLE[q.prompt.role].short}</span>
            <span style={{ fontSize: 20, fontWeight: 800, lineHeight: 1.4 }}>{q.prompt.en}</span>
          </div>
        )}
        {q.type === 'blank' && (
          <div style={{ background: '#EEF8FB', borderRadius: 18, padding: 18, fontSize: 22, fontWeight: 800, lineHeight: 1.5 }}>{q.sentence}</div>
        )}

        {q.type !== 'match' && (
          <div className="col" style={{ gap: 10 }}>
            {q.options.map((opt, i) => {
              const state = !checked ? 'idle' : opt === q.answer ? 'right' : opt === choice ? 'wrong' : 'idle';
              return (
                <button key={opt} className="option" onClick={() => chooseOption(opt)} style={{
                  borderColor: state === 'right' ? C.teal : state === 'wrong' ? C.orange : C.line,
                  background: state === 'right' ? C.tealTint : state === 'wrong' ? C.orangeTint : C.white,
                }}>
                  <span className="option-letter" style={{
                    background: state === 'right' ? C.teal : state === 'wrong' ? C.orange : '#EEF2F5',
                    color: state === 'idle' ? C.text : '#10224A',
                  }}>
                    {state === 'right' ? '✓' : state === 'wrong' ? '✕' : LETTERS[i]}
                  </span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>
        )}

        {q.type === 'match' && <MatchBoard q={q} checked={checked} matchSel={matchSel} matchPairs={matchPairs}
          selectPrompt={selectPrompt} assignReply={assignReply} />}
        {q.type === 'match' && !checked && q.pairs.every((pr) => matchPairs[pr.id]) && (
          <button className="btn-primary" onClick={checkMatch} style={{ alignSelf: 'flex-start' }}>정답 확인</button>
        )}

        {checked && (
          <>
            <div role="status" className="feedback" style={{ background: correct ? C.tealTint : C.orangeTint }}>
              <span style={{ fontSize: 20, fontWeight: 900, color: correct ? C.tealDark : C.orangeDark }}>
                {correct ? '정답이에요!' : '아쉬워요! 정답을 확인해요.'}
              </span>
              {fbLines.map((fl, i) => (
                <span key={i} className="col" style={{ gap: 2 }}>
                  <span style={{ fontSize: 17, fontWeight: 800, lineHeight: 1.4 }}>{fl.en}</span>
                  {fl.ko && <span style={{ fontSize: 15, color: '#4A5870', lineHeight: 1.4 }}>{fl.ko}</span>}
                </span>
              ))}
            </div>
            <button className="btn-primary" onClick={nextQuestion} style={{ alignSelf: 'flex-end', minHeight: 52 }}>
              {qIndex < 2 ? '다음 문제' : '점수 보기'} →
            </button>
          </>
        )}
      </div>
    </div>
  );
}

function MatchBoard({ q, checked, matchSel, matchPairs, selectPrompt, assignReply }) {
  const numOf = {};
  q.pairs.forEach((pr, i) => { numOf[pr.id] = i + 1; });

  return (
    <div className="match-grid">
      <div className="col" style={{ gap: 10 }}>
        <span className="muted" style={{ fontSize: 14, fontWeight: 900 }}>① 먼저 말하는 문장을 고르고</span>
        {q.pairs.map((pr, i) => {
          const selected = matchSel === pr.id;
          const ok = checked && matchPairs[pr.id] === pr.reply;
          return (
            <button key={pr.id} className="match-btn" onClick={() => selectPrompt(pr.id)} style={{
              borderColor: selected ? C.navy : checked ? (ok ? C.teal : C.orange) : C.line,
              background: selected ? '#ECEEF8' : C.white,
            }}>
              <span className="match-num" style={{ background: C.navy }}>{i + 1}</span>
              <span>{pr.prompt.en}</span>
            </button>
          );
        })}
      </div>
      <div className="col" style={{ gap: 10 }}>
        <span className="muted" style={{ fontSize: 14, fontWeight: 900 }}>② 알맞은 대답을 눌러요</span>
        {q.replies.map((reply) => {
          const owner = q.pairs.find((pr) => matchPairs[pr.id] === reply);
          const ok = owner && owner.reply === reply;
          return (
            <button key={reply} className="match-btn" onClick={() => assignReply(reply)} style={{
              borderColor: checked ? (ok ? C.teal : C.orange) : owner ? C.navy : C.line,
              background: C.white,
            }}>
              <span className="match-num" style={{ background: owner ? C.navy : '#B5C0CC' }}>{owner ? numOf[owner.id] : '?'}</span>
              <span>{reply}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
