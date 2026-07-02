(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.AudioManager = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {

class AudioManager {
  constructor() {
    this.ctx = null;
    this.ready = false;
    this.sfxEnabled = true;
    this.bgmEnabled = true;
    this.masterGain = null;
    this.noiseBuffer = null;
    this.poolSize = 16;
    this.oscPool = [];
    this.noisePool = [];
    this.bgmInterval = null;
  }

  _createAudioContext() {
    try {
      if (typeof wx !== 'undefined' && wx.createWebAudioContext) {
        return wx.createWebAudioContext();
      }
    } catch (e) {}
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) return new AC();
    } catch (e) {}
    return null;
  }

  init() {
    if (this.ready) return;
    try {
      this.ctx = this._createAudioContext();
      if (!this.ctx) return;

      const sr = this.ctx.sampleRate || 44100;
      this.noiseBuffer = this.ctx.createBuffer(1, sr * 0.5, sr);
      const data = this.noiseBuffer.getChannelData(0);
      for (let i = 0; i < data.length; i++) {
        data[i] = (Math.random() * 2 - 1);
      }

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 1.0;
      this.masterGain.connect(this.ctx.destination);

      for (let i = 0; i < this.poolSize; i++) {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        gain.gain.value = 0;
        osc.connect(gain);
        gain.connect(this.masterGain);
        try { osc.start(0); } catch (e) {}
        this.oscPool.push({ osc, gain, busy: false });
      }

      for (let i = 0; i < this.poolSize; i++) {
        const src = this.ctx.createBufferSource();
        src.buffer = this.noiseBuffer;
        src.loop = true;
        const gain = this.ctx.createGain();
        gain.gain.value = 0;
        const filter = this.ctx.createBiquadFilter();
        filter.type = 'highpass';
        filter.frequency.value = 2000;
        filter.Q.value = 0.7;
        src.connect(filter);
        filter.connect(gain);
        gain.connect(this.masterGain);
        try { src.start(0); } catch (e) {}
        this.noisePool.push({ src, gain, filter, busy: false });
      }

      this.ready = true;

      const tryResume = () => {
        if (this.ctx && this.ctx.state === 'suspended') {
          try {
            const p = this.ctx.resume();
            if (p && p.then) p.catch(() => {});
          } catch (e) {}
        }
      };
      tryResume();
      setTimeout(tryResume, 100);
      setTimeout(tryResume, 500);
    } catch (e) {
      console.warn('音频系统初始化失败:', e);
    }
  }

  prime() {
    if (!this.ready) this.init();
    if (!this.ready) return;
    if (this.ctx && this.ctx.state === 'suspended') {
      try {
        const p = this.ctx.resume();
        if (p && p.then) p.catch(() => {});
      } catch (e) {}
    }
    try {
      if (this.ctx && this.ctx.currentTime < 1) {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        g.gain.value = 0.0001;
        osc.connect(g);
        g.connect(this.masterGain);
        osc.start();
        osc.stop(this.ctx.currentTime + 0.03);
      }
    } catch (e) {}
  }

  setSfxEnabled(enabled) {
    this.sfxEnabled = enabled;
  }

  setBgmEnabled(enabled) {
    this.bgmEnabled = enabled;
    if (!enabled) this.stopBgm();
  }

  _now() {
    return this.ready && this.ctx ? this.ctx.currentTime : 0;
  }

  _acquireOsc() {
    const now = this._now();
    for (let i = 0; i < this.oscPool.length; i++) {
      if (!this.oscPool[i].busy) {
        const slot = this.oscPool[i];
        slot.busy = true;
        try { slot.gain.gain.cancelScheduledValues(now); } catch (e) {}
        try { slot.osc.frequency.cancelScheduledValues(now); } catch (e) {}
        try { slot.gain.gain.value = 0; } catch (e) {}
        return slot;
      }
    }
    const slot = this.oscPool[0];
    try { slot.gain.gain.cancelScheduledValues(now); } catch (e) {}
    try { slot.osc.frequency.cancelScheduledValues(now); } catch (e) {}
    try { slot.gain.gain.value = 0; } catch (e) {}
    return slot;
  }

  _releaseOsc(slot, when) {
    const self = this;
    const delay = Math.max(20, Math.ceil((when - this._now()) * 1000) + 20);
    setTimeout(() => {
      try { slot.gain.gain.value = 0; } catch (e) {}
      slot.busy = false;
    }, delay);
  }

  _acquireNoise() {
    const now = this._now();
    for (let i = 0; i < this.noisePool.length; i++) {
      if (!this.noisePool[i].busy) {
        const slot = this.noisePool[i];
        slot.busy = true;
        try { slot.gain.gain.cancelScheduledValues(now); } catch (e) {}
        try { slot.filter.frequency.cancelScheduledValues(now); } catch (e) {}
        try { slot.filter.Q.cancelScheduledValues(now); } catch (e) {}
        try { slot.gain.gain.value = 0; } catch (e) {}
        return slot;
      }
    }
    const slot = this.noisePool[0];
    try { slot.gain.gain.cancelScheduledValues(now); } catch (e) {}
    try { slot.filter.frequency.cancelScheduledValues(now); } catch (e) {}
    try { slot.gain.gain.value = 0; } catch (e) {}
    return slot;
  }

  _releaseNoise(slot, when) {
    const self = this;
    const delay = Math.max(20, Math.ceil((when - this._now()) * 1000) + 20);
    setTimeout(() => {
      try { slot.gain.gain.value = 0; } catch (e) {}
      slot.busy = false;
    }, delay);
  }

  playClick() {
    if (!this.sfxEnabled) return;
    if (!this.ready) { this.init(); if (!this.ready) return; }
    try {
      const t0 = this._now();
      const tend = t0 + 0.08;

      const n = this._acquireNoise();
      n.filter.type = 'bandpass';
      n.filter.Q.value = 5;
      n.filter.frequency.value = 2000;
      n.filter.frequency.exponentialRampToValueAtTime(600, tend);
      n.gain.gain.value = 0.5;
      n.gain.gain.exponentialRampToValueAtTime(0.0001, tend);
      this._releaseNoise(n, tend);

      const o = this._acquireOsc();
      o.osc.type = 'square';
      o.osc.frequency.value = 1200;
      o.osc.frequency.exponentialRampToValueAtTime(450, t0 + 0.025);
      o.gain.gain.value = 0.22;
      o.gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.05);
      this._releaseOsc(o, t0 + 0.06);
    } catch (e) {}
  }

  playSnap() {
    if (!this.sfxEnabled) return;
    if (!this.ready) { this.init(); if (!this.ready) return; }
    try {
      const t0 = this._now();
      const tend = t0 + 0.12;

      const n = this._acquireNoise();
      n.filter.type = 'highpass';
      n.filter.frequency.value = 3800;
      n.filter.Q.value = 1;
      n.gain.gain.value = 0.55;
      n.gain.gain.exponentialRampToValueAtTime(0.0001, tend);
      this._releaseNoise(n, tend);

      const o1 = this._acquireOsc();
      o1.osc.type = 'triangle';
      o1.osc.frequency.value = 650;
      o1.osc.frequency.exponentialRampToValueAtTime(1050, t0 + 0.04);
      o1.gain.gain.value = 0.28;
      o1.gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.10);
      this._releaseOsc(o1, t0 + 0.11);

      const o2 = this._acquireOsc();
      o2.osc.type = 'sine';
      o2.osc.frequency.value = 1600;
      o2.gain.gain.value = 0.16;
      o2.gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.06);
      this._releaseOsc(o2, t0 + 0.07);
    } catch (e) {}
  }

  playRotate() {
    if (!this.sfxEnabled) return;
    if (!this.ready) { this.init(); if (!this.ready) return; }
    try {
      const t0 = this._now();
      const o = this._acquireOsc();
      o.osc.type = 'sine';
      o.osc.frequency.value = 520;
      o.osc.frequency.linearRampToValueAtTime(780, t0 + 0.04);
      o.gain.gain.value = 0.22;
      o.gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.08);
      this._releaseOsc(o, t0 + 0.09);
    } catch (e) {}
  }

  playError() {
    if (!this.sfxEnabled) return;
    if (!this.ready) { this.init(); if (!this.ready) return; }
    try {
      const t0 = this._now();
      const o = this._acquireOsc();
      o.osc.type = 'sawtooth';
      o.osc.frequency.value = 260;
      o.osc.frequency.linearRampToValueAtTime(130, t0 + 0.10);
      o.gain.gain.value = 0.26;
      o.gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.16);
      this._releaseOsc(o, t0 + 0.17);
    } catch (e) {}
  }

  playWin() {
    if (!this.sfxEnabled) return;
    if (!this.ready) { this.init(); if (!this.ready) return; }
    try {
      const t0 = this._now();
      const melody = [
        [523.25, 0],    [659.25, 0.09], [783.99, 0.18],
        [1046.50, 0.27],[1318.51, 0.40]
      ];
      melody.forEach(([f, dt]) => {
        const start = t0 + dt;
        const end = start + 0.35;
        const o = this._acquireOsc();
        o.osc.type = 'triangle';
        o.osc.frequency.setValueAtTime(f, start);
        o.gain.gain.setValueAtTime(0.32, start);
        o.gain.gain.exponentialRampToValueAtTime(0.0001, end);
        this._releaseOsc(o, end);
      });

      for (let i = 0; i < 3; i++) {
        const s = t0 + 0.40 + i * 0.05;
        const end = s + 0.25;
        const shim = this._acquireOsc();
        shim.osc.type = 'sine';
        shim.osc.frequency.setValueAtTime(1568 + i * 330, s);
        shim.gain.gain.setValueAtTime(0.14, s);
        shim.gain.gain.exponentialRampToValueAtTime(0.0001, end);
        this._releaseOsc(shim, end);
      }

      const ns = t0 + 0.40;
      const nend = ns + 0.22;
      const hitNoise = this._acquireNoise();
      hitNoise.filter.type = 'bandpass';
      hitNoise.filter.frequency.setValueAtTime(2800, ns);
      hitNoise.filter.Q.setValueAtTime(2, ns);
      hitNoise.gain.gain.setValueAtTime(0.30, ns);
      hitNoise.gain.gain.exponentialRampToValueAtTime(0.0001, nend);
      this._releaseNoise(hitNoise, nend);
    } catch (e) {}
  }

  startBgm() {
    if (!this.bgmEnabled) return;
    if (!this.ready) { this.init(); if (!this.ready) return; }
    this.stopBgm();

    const melody = [
      523.25, 587.33, 659.25, 698.46, 783.99, 698.46, 659.25, 587.33,
      523.25, 659.25, 783.99, 880.00, 783.99, 659.25, 523.25, 440.00
    ];
    let idx = 0;
    const self = this;
    const playNote = () => {
      if (!self.bgmEnabled) return;
      if (!self.ready) return;
      const f = melody[idx % melody.length];
      idx++;
      const t0 = self._now();
      const tend = t0 + 0.22;
      const o = self._acquireOsc();
      o.osc.type = 'sine';
      o.osc.frequency.setValueAtTime(f, t0);
      o.gain.gain.setValueAtTime(0.06, t0);
      o.gain.gain.exponentialRampToValueAtTime(0.0001, tend);
      self._releaseOsc(o, tend);

      const o2 = self._acquireOsc();
      o2.osc.type = 'triangle';
      o2.osc.frequency.setValueAtTime(f / 2, t0);
      o2.gain.gain.setValueAtTime(0.03, t0);
      o2.gain.gain.exponentialRampToValueAtTime(0.0001, tend);
      self._releaseOsc(o2, tend);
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
return audioManager;

}));
