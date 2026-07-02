class AudioManager {
  constructor() {
    this.audioCtx = null;
    this.initialized = false;
    this.primed = false;
    this.sfxEnabled = true;
    this.bgmEnabled = true;
    this.bgmInterval = null;
  }

  init() {
    if (this.initialized) return;
    try {
      if (wx.createWebAudioContext) {
        this.audioCtx = wx.createWebAudioContext();
      }
      this.initialized = true;
    } catch (e) {
      console.warn('音频上下文初始化失败:', e);
    }
  }

  prime() {
    if (this.primed) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, ctx.currentTime);
      gain.gain.setValueAtTime(0.0001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.05);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.05);
      this.primed = true;
    } catch (e) {}
  }

  ensureContext() {
    if (!this.audioCtx) {
      this.init();
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      try {
        const p = this.audioCtx.resume();
        if (p && p.then) {
          p.then(() => { this.primed = false; }).catch(() => {});
        }
      } catch (e) {}
    }
    return this.audioCtx;
  }

  setSfxEnabled(enabled) {
    this.sfxEnabled = enabled;
  }

  setBgmEnabled(enabled) {
    this.bgmEnabled = enabled;
    if (!enabled) {
      this.stopBgm();
    }
  }

  playTone(frequency, duration, type = 'sine', volume = 0.3, attack = 0.001, decay = 0.05) {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    try {
      const t0 = ctx.currentTime;
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();

      oscillator.type = type;
      oscillator.frequency.setValueAtTime(frequency, t0);

      gainNode.gain.setValueAtTime(volume, t0);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);

      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);

      oscillator.start(t0);
      oscillator.stop(t0 + duration + 0.02);
    } catch (e) {
      console.warn('播放音效失败:', e);
    }
  }

  playClick() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.prime();

    try {
      const t0 = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'square';
      osc.frequency.setValueAtTime(960, t0);
      osc.frequency.exponentialRampToValueAtTime(620, t0 + 0.03);

      gain.gain.setValueAtTime(0.22, t0);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.07);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.08);
    } catch (e) {
      console.warn('点击音效失败:', e);
    }
  }

  playSnap() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.prime();

    try {
      const t0 = ctx.currentTime;
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();

      osc1.type = 'triangle';
      osc1.frequency.setValueAtTime(580, t0);
      osc1.frequency.exponentialRampToValueAtTime(920, t0 + 0.04);

      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(1400, t0);
      osc2.frequency.exponentialRampToValueAtTime(1800, t0 + 0.05);

      gain.gain.setValueAtTime(0.32, t0);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.12);

      osc1.connect(gain);
      osc2.connect(gain);
      gain.connect(ctx.destination);

      osc1.start(t0);
      osc2.start(t0);
      osc1.stop(t0 + 0.13);
      osc2.stop(t0 + 0.13);
    } catch (e) {
      console.warn('吸附音效失败:', e);
    }
  }

  playWin() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.prime();

    try {
      const t0 = ctx.currentTime;
      const notes = [
        { f: 523.25, t: 0 },
        { f: 659.25, t: 0.10 },
        { f: 783.99, t: 0.20 },
        { f: 1046.50, t: 0.30 },
        { f: 1318.51, t: 0.46 }
      ];

      notes.forEach(note => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const start = t0 + note.t;

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(note.f, start);

        gain.gain.setValueAtTime(0.30, start);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.35);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.40);
      });

      for (let i = 0; i < 3; i++) {
        const shimmer = ctx.createOscillator();
        const shimmerGain = ctx.createGain();
        const s = t0 + 0.46 + i * 0.06;
        shimmer.type = 'sine';
        shimmer.frequency.setValueAtTime(1567.98 + i * 300, s);
        shimmerGain.gain.setValueAtTime(0.12, s);
        shimmerGain.gain.exponentialRampToValueAtTime(0.0001, s + 0.25);
        shimmer.connect(shimmerGain);
        shimmerGain.connect(ctx.destination);
        shimmer.start(s);
        shimmer.stop(s + 0.30);
      }
    } catch (e) {
      console.warn('胜利音效失败:', e);
    }
  }

  playRotate() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.prime();

    try {
      const t0 = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(480, t0);
      osc.frequency.linearRampToValueAtTime(700, t0 + 0.04);

      gain.gain.setValueAtTime(0.22, t0);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.08);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.09);
    } catch (e) {
      console.warn('旋转音效失败:', e);
    }
  }

  playError() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.prime();

    try {
      const t0 = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(240, t0);
      osc.frequency.linearRampToValueAtTime(150, t0 + 0.09);

      gain.gain.setValueAtTime(0.22, t0);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.16);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.17);
    } catch (e) {
      console.warn('错误音效失败:', e);
    }
  }

  startBgm() {
    if (!this.bgmEnabled) return;
    this.stopBgm();

    const ctx = this.ensureContext();
    if (!ctx) return;
    this.prime();

    const melody = [
      523.25, 587.33, 659.25, 698.46, 783.99, 698.46, 659.25, 587.33,
      523.25, 659.25, 783.99, 880.00, 783.99, 659.25, 523.25, 440.00
    ];

    let noteIndex = 0;
    const playNote = () => {
      if (!this.bgmEnabled) return;
      const freq = melody[noteIndex % melody.length];
      noteIndex++;
      this.playTone(freq, 0.20, 'sine', 0.06, 0.001, 0.06);
      this.playTone(freq / 2, 0.20, 'triangle', 0.03, 0.001, 0.06);
    };

    playNote();
    this.bgmInterval = setInterval(playNote, 260);
  }

  stopBgm() {
    if (this.bgmInterval) {
      clearInterval(this.bgmInterval);
      this.bgmInterval = null;
    }
  }
}

const audioManager = new AudioManager();
module.exports = audioManager;
