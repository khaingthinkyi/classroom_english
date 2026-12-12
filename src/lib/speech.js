// Browser speech helpers. Uses only built-in Web Speech APIs — no server, no keys.
//   speak()  → text-to-speech (works in all modern browsers)
//   listen() → speech-to-text (Chrome / Edge / Safari; others fall back to self-check)

const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
export const canListen = Boolean(Recognition);
export const canSpeak = 'speechSynthesis' in window;

export function stop() {
  if (canSpeak) window.speechSynthesis.cancel();
}

export function speak(text, rate = 0.9) {
  return new Promise((resolve) => {
    if (!canSpeak) return resolve();
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = rate;
    utterance.onend = resolve;
    utterance.onerror = resolve;
    window.speechSynthesis.speak(utterance);
  });
}

// Resolves with what was heard ('' if nothing). Rejects with the browser's error code,
// e.g. 'not-allowed' (mic permission denied) or 'audio-capture' (no microphone).
export function listen() {
  return new Promise((resolve, reject) => {
    if (!canListen) return reject(new Error('not-supported'));
    const rec = new Recognition();
    rec.lang = 'en-US';
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    rec.onresult = (e) => resolve(e.results[0][0].transcript);
    rec.onerror = (e) => reject(new Error(e.error));
    rec.onend = () => resolve(''); // nothing heard
    try {
      rec.start();
    } catch (err) {
      reject(err);
    }
  });
}

// Error codes that mean the microphone can't be used at all (vs. simply not hearing anything).
export const MIC_BLOCKED = ['not-allowed', 'service-not-allowed', 'audio-capture'];

const SMALL = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten',
  'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];

// Speech recognition writes numbers as digits ("25", "68%"), but the workbook spells them out
// ("twenty-five", "sixty-eight percent"). Turn number words into digits so both compare equal.
function numbersToDigits(list) {
  const out = [];
  for (let i = 0; i < list.length; i++) {
    const w = list[i];
    const tens = TENS.indexOf(w);
    const small = SMALL.indexOf(w);
    if (tens >= 2) {
      const unit = SMALL.indexOf(list[i + 1]);
      if (unit >= 1 && unit <= 9) {
        out.push(String(tens * 10 + unit));
        i++;
      } else {
        out.push(String(tens * 10));
      }
    } else if (small >= 0) {
      out.push(String(small));
    } else {
      out.push(w);
    }
  }
  return out;
}

// Lowercase, straighten apostrophes, drop punctuation, numbers as digits → array of words.
function words(sentence) {
  return numbersToDigits(
    sentence
      .toLowerCase()
      .replace(/[’‘]/g, "'")
      .replace(/%/g, ' percent ')
      .replace(/[^a-z0-9' ]/g, ' ')
      .split(/\s+/)
      .filter(Boolean),
  );
}

// Share of the target sentence's words that the learner actually said (0–1).
// Simple on purpose: easy to explain, forgiving of word order and small slips.
// This measures recognised words, NOT pronunciation quality.
export function matchDetail(target, heard) {
  const goal = words(target);
  const said = new Set(words(heard));
  const hits = goal.filter((w) => said.has(w)).length;
  return { hits, total: goal.length, score: goal.length ? hits / goal.length : 0 };
}

export function matchScore(target, heard) {
  return matchDetail(target, heard).score;
}

// "Good morning! What’s up?" → "G___ m______! W___’_ u_?"  (first-letter hint for recall practice)
// Apostrophes stay visible; every letter after the first is hidden.
export function firstLetterHint(sentence) {
  return sentence.replace(/[A-Za-z][A-Za-z'’]*/g, (w) => w[0] + w.slice(1).replace(/[A-Za-z]/g, '_'));
}
