import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import * as speech from '../lib/speech.js';
import { SPEECH_RATE } from '../config.js';

// Plays one or more sentences under a "key" so the UI knows which button is speaking.
// Pressing the same key again stops it. play() resolves true only if it finished uninterrupted.
export function useSpeech() {
  const [speakingKey, setSpeakingKey] = useState(null);
  const token = useRef(null);

  const stop = useCallback(() => {
    token.current = null;
    speech.stop();
    setSpeakingKey(null);
  }, []);

  const play = useCallback(async (key, texts) => {
    if (token.current?.key === key) {
      stop();
      return false;
    }
    const t = { key };
    token.current = t;
    setSpeakingKey(key);
    for (const text of [].concat(texts)) {
      if (token.current !== t) return false;
      await speech.speak(text, SPEECH_RATE);
    }
    if (token.current !== t) return false;
    token.current = null;
    setSpeakingKey(null);
    return true;
  }, [stop]);

  useEffect(() => () => speech.stop(), []);

  return useMemo(() => ({ speakingKey, play, stop }), [speakingKey, play, stop]);
}
