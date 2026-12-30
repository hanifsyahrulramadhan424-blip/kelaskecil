/* ==========================================================================
   Audio & Indonesian Speech Helper (Web Audio API + Web Speech API)
   Zero external audio files needed — works 100% offline.
   ========================================================================== */

(function (global) {
  let audioCtx = null;
  let soundEnabled = true;
  let activeHighlightTimer = null;

  function getContext() {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        audioCtx = new AudioContextClass();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freq, startOffset, duration, type = 'sine', gainVal = 0.12) {
    if (!soundEnabled) return;
    const ctx = getContext();
    if (!ctx) return;

    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playClick() {
    playTone(540, 0, 0.07, 'sine', 0.07);
  }

  function playCorrect() {
    playTone(523.25, 0, 0.14, 'triangle', 0.13); // C5
    playTone(659.25, 0.09, 0.14, 'triangle', 0.13); // E5
    playTone(783.99, 0.18, 0.24, 'triangle', 0.15); // G5
  }

  function playWrong() {
    playTone(300, 0, 0.16, 'sine', 0.1);
    playTone(250, 0.13, 0.22, 'sine', 0.1);
  }

  function playCelebration() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      playTone(n, idx * 0.1, 0.26, 'triangle', 0.14);
    });
  }

  function pickVoiceByLang(lang = 'id-ID') {
    if (!('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    const target = lang.toLowerCase();
    const prefix = target.split('-')[0];
    return (
      voices.find((v) => v.lang && v.lang.toLowerCase() === target) ||
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(prefix)) ||
      (prefix === 'id' ? voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('ms')) : null) ||
      null
    );
  }

  function stopSpeaking() {
    if (activeHighlightTimer) {
      clearInterval(activeHighlightTimer);
      activeHighlightTimer = null;
    }
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  function speakText(text, options = {}) {
    const { lang = 'id-ID', rate = 0.92, wordsCount = 0, onWordIndex = null, onEnd = null } = options;
    stopSpeaking();

    if (!('speechSynthesis' in window)) {
      if (onEnd) onEnd();
      return false;
    }

    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = lang;
    utter.rate = rate;
    utter.pitch = 1.08;

    const voice = pickVoiceByLang(lang);
    if (voice) {
      utter.voice = voice;
    }

    let boundaryFired = false;

    if (wordsCount > 0 && typeof onWordIndex === 'function') {
      // Precompute character offsets of each word
      const tokens = text.split(/\s+/);
      const offsets = [];
      let cursor = 0;
      tokens.forEach((tok) => {
        const idx = text.indexOf(tok, cursor);
        offsets.push(idx);
        cursor = idx + tok.length;
      });

      utter.onboundary = (ev) => {
        if (ev.name === 'word' || typeof ev.charIndex === 'number') {
          boundaryFired = true;
          let matched = 0;
          for (let i = 0; i < offsets.length; i++) {
            if (ev.charIndex >= offsets[i]) matched = i;
          }
          onWordIndex(matched);
        }
      };

      // Fallback timer in case browser doesn't emit onboundary for id-ID voices
      const msPerWord = Math.round((rate < 0.75 ? 680 : 420));
      let fallbackIdx = 0;
      onWordIndex(0);
      activeHighlightTimer = setInterval(() => {
        if (boundaryFired) {
          clearInterval(activeHighlightTimer);
          activeHighlightTimer = null;
          return;
        }
        fallbackIdx += 1;
        if (fallbackIdx < wordsCount) {
          onWordIndex(fallbackIdx);
        } else {
          clearInterval(activeHighlightTimer);
          activeHighlightTimer = null;
        }
      }, msPerWord);
    }

    utter.onend = () => {
      if (activeHighlightTimer) {
        clearInterval(activeHighlightTimer);
        activeHighlightTimer = null;
      }
      if (onEnd) onEnd();
    };

    utter.onerror = () => {
      if (activeHighlightTimer) {
        clearInterval(activeHighlightTimer);
        activeHighlightTimer = null;
      }
      if (onEnd) onEnd();
    };

    window.speechSynthesis.speak(utter);
    return true;
  }

  function isSpeechRecognitionSupported() {
    return Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
  }

  function createRecognizer(handlers = {}) {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) return null;
    const rec = new SpeechRec();
    rec.lang = 'id-ID';
    rec.interimResults = true;
    rec.maxAlternatives = 2;

    rec.onresult = (ev) => {
      let transcript = '';
      for (let i = 0; i < ev.results.length; i++) {
        transcript += ev.results[i][0].transcript + ' ';
      }
      const isFinal = ev.results[ev.results.length - 1].isFinal;
      if (handlers.onResult) handlers.onResult(transcript.trim(), isFinal);
    };
    rec.onerror = (ev) => {
      if (handlers.onError) handlers.onError(ev.error || 'error');
    };
    rec.onend = () => {
      if (handlers.onEnd) handlers.onEnd();
    };
    return rec;
  }

  // Trigger voice loading early in Chrome/Edge
  if ('speechSynthesis' in window) {
    window.speechSynthesis.getVoices();
    window.speechSynthesis.onvoiceschanged = () => {
      window.speechSynthesis.getVoices();
    };
  }

  global.KelasAudio = {
    setEnabled(val) {
      soundEnabled = Boolean(val);
    },
    isEnabled() {
      return soundEnabled;
    },
    playClick,
    playCorrect,
    playWrong,
    playCelebration,
    speakText,
    stopSpeaking,
    isSpeechRecognitionSupported,
    createRecognizer,
  };
})(window);
