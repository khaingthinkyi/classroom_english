// Shared display values for one line of an exchange (used by Learn and Role-play).
import { firstLetterHint } from '../lib/speech.js';
import { SHOW_HINTS } from '../config.js';
import { C, ROLE } from '../theme.js';

export function lineView(line, i, keyPrefix, { speakingKey, listeningIdx, heard, play, check, reveal }) {
  const r = ROLE[line.role];
  const key = `${keyPrefix}-${i}`;
  const playing = speakingKey === key;
  const h = heard[i];
  return {
    role: line.role, roleLabel: r.label, short: r.short, accent: r.accent, tint: r.tint, border: r.border,
    en: line.en, ko: line.ko,
    hint: SHOW_HINTS ? firstLetterHint(line.en) : '· · ·',
    play: () => play(key, line.en),
    playLabel: playing ? '■ 멈추기' : '▶ 듣기',
    playAria: playing ? '멈추기' : `${r.short} 문장 듣기`,
    check: () => check(i),
    micLabel: listeningIdx === i ? '듣는 중…' : '말해 보기',
    micBusy: listeningIdx !== null, // only one mic check at a time
    reveal: () => reveal(i),
    feedback: h && feedback(h),
  };
}

function feedback(h) {
  if (h.blocked) {
    return {
      text: '마이크를 사용할 수 없어요.',
      color: C.orangeDark,
      heard: '브라우저에서 마이크 사용을 허용해 주세요. 소리 내어 말한 뒤 ‘정답 보기’를 눌러도 돼요.',
    };
  }
  return {
    text: h.passed ? `잘했어요! 알아들은 단어 ${h.hits}/${h.total}` : `다시 해 볼까요? 알아들은 단어 ${h.hits}/${h.total}`,
    color: h.passed ? C.tealDark : C.orangeDark,
    heard: h.text ? `“${h.text}”` : '목소리가 잘 들리지 않았어요.',
  };
}
