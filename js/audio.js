/* Subtle synthesized arrival chime (zero external audio files needed) */
(function () {
  let ctx = null;

  function ensureCtx() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playArrivalChime() {
    const audioCtx = ensureCtx();
    if (!audioCtx) return;
    try {
      const now = audioCtx.currentTime;
      // Clean two-note gentle ping reminiscent of modern desktop mail arrival
      const notes = [
        { freq: 880, start: 0, dur: 0.22, gain: 0.08 },
        { freq: 1174.66, start: 0.09, dur: 0.38, gain: 0.065 },
      ];
      notes.forEach((n) => {
        const osc = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(n.freq, now + n.start);
        g.gain.setValueAtTime(0.0001, now + n.start);
        g.gain.exponentialRampToValueAtTime(n.gain, now + n.start + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, now + n.start + n.dur);
        osc.connect(g);
        g.connect(audioCtx.destination);
        osc.start(now + n.start);
        osc.stop(now + n.start + n.dur + 0.02);
      });
    } catch (_) {
      // Ignore autoplay errors gracefully
    }
    if (navigator.vibrate) {
      try { navigator.vibrate([45, 35, 65]); } catch (_) {}
    }
  }

  function unlockAudio() {
    ensureCtx();
  }

  window.OfferAudio = { playArrivalChime, unlockAudio };
})();
