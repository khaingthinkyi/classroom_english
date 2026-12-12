import { canListen } from '../lib/speech.js';
import { C } from '../theme.js';

export function MicNote() {
  return (
    <p className="mic-note">
      {canListen
        ? '* 마이크 확인은 알아들은 단어 수를 세는 기능이에요. 발음 점수는 아니에요.'
        : '* 이 브라우저에서는 마이크 확인이 안 돼요. 소리 내어 말한 뒤 ‘정답 보기’를 눌러요.'}
    </p>
  );
}

export function PrevNext({ isFirst, prevItem, nextItem, nextLabel }) {
  return (
    <div className="row" style={{ justifyContent: 'space-between', gap: 10 }}>
      <button className="nav-prev" onClick={prevItem} disabled={isFirst} style={{ color: isFirst ? '#B5C0CC' : C.text }}>← 이전</button>
      <button className="nav-next" onClick={nextItem}>{`${nextLabel} →`}</button>
    </div>
  );
}
