/**
 * AudioManager 音频管理
 *
 * - SFX (音效): WebAudio Oscillator 实时合成，零资源依赖
 * - BGM (背景音乐): BackgroundAudioManager，跨页面、跨后台无缝播放
 *
 * 注意事项:
 *   BackgroundAudioManager 必须有真实音频 URL;
 *   如果 src 为空，会优雅降级为定时器循环 WebAudio 合成 (作为兜底).
 */
class AudioManager {
  constructor() {
    this.audioCtx = null;
    this.initialized = false;
    this.primed = false;
    this.sfxEnabled = true;
    this.bgmEnabled = true;
    this.bgmSrc = '';                 // BackgroundAudioManager 音频源
    this.bgmTitle = '转转思维卡 BGM'; // 系统通知显示的标题
    this.bgmCover = '';               // 封面图 (可选)

    // 兜底方案: WebAudio 合成循环 (当 src 为空时使用)
    this.fallbackInterval = null;
    this.fallbackBgmNode = null;
    this.fallbackCurrentNode = null;
    this.fallbackNoteIndex = 0;
    this.fallbackVariantIndex = 0;
    this.fallbackTempoTimer = null;
  }

  // ================= 初始化 =================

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

  // 解锁 WebAudio (iOS 必须在用户触摸事件中调用)
  prime() {
    if (this.primed) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    try {
      if (ctx.state === 'suspended') {
        const p = ctx.resume();
        if (p && p.then) {
          p.then(() => { this.primed = true; }).catch(() => {});
        }
      } else {
        this.primed = true;
      }
    } catch (e) {}
    // 播放一段不可闻的测试音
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
    } catch (e) {}
  }

  ensureContext() {
    if (!this.audioCtx) this.init();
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

  // ================= SFX 开关 =================

  setSfxEnabled(enabled) {
    this.sfxEnabled = enabled;
  }

  // ================= BGM 核心 =================

  /**
   * 配置 BGM 源 (必须在 startBgm 前调用)
   * @param {string} src - 音频文件 URL (云存储/网络/项目内路径均可)
   * @param {string} [title] - 系统通知标题
   * @param {string} [cover] - 封面图 URL
   */
  setBgmSource(src, title, cover) {
    this.bgmSrc = src || '';
    this.bgmTitle = title || '转转思维卡 BGM';
    this.bgmCover = cover || '';
  }

  setBgmEnabled(enabled) {
    this.bgmEnabled = enabled;
    if (!enabled) this.stopBgm();
  }

  /**
   * 启动 BGM:
   *   1) 优先使用 BackgroundAudioManager (跨页面/后台无缝)
   *   2) src 为空时降级为 WebAudio 实时合成循环
   */
  startBgm() {
    if (!this.bgmEnabled) return;
    this.stopBgm();

    if (this.bgmSrc) {
      this._startBackgroundAudio();
    } else {
      this._startFallbackBgm();
    }
  }

  /**
   * 使用 wx.getBackgroundAudioManager 启动
   * - 自动处理锁屏/后台/页面切换
   * - 配合 src + title + cover 走系统通知
   */
  _startBackgroundAudio() {
    try {
      if (!wx.getBackgroundAudioManager) {
        console.warn('getBackgroundAudioManager 不可用，降级到 WebAudio');
        this._startFallbackBgm();
        return;
      }
      if (!this._bgmManager) {
        this._bgmManager = wx.getBackgroundAudioManager();
        this._bgmManager.onEnded(() => {
          // 单曲结束后自动循环
          if (this.bgmEnabled && this._bgmManager) {
            this._bgmManager.src = this.bgmSrc;
            this._bgmManager.title = this.bgmTitle;
            if (this.bgmCover) this._bgmManager.coverImgUrl = this.bgmCover;
            this._bgmManager.play();
          }
        });
        this._bgmManager.onError((err) => {
          console.warn('[BGM] BackgroundAudioManager 错误，降级到 WebAudio:', err);
          this._startFallbackBgm();
        });
        // 监听暂停/停止事件，保持 enabled 状态一致
        this._bgmManager.onPause(() => {});
        this._bgmManager.onStop(() => {});
      }
      this._bgmManager.src = this.bgmSrc;
      this._bgmManager.title = this.bgmTitle;
      if (this.bgmCover) this._bgmManager.coverImgUrl = this.bgmCover;
      this._bgmManager.play();
    } catch (e) {
      console.warn('[BGM] 启动 BackgroundAudioManager 失败:', e);
      this._startFallbackBgm();
    }
  }

  /**
   * 兜底方案: WebAudio 实时合成 BGM
   * - 3-4 个旋律段，每段 ~16 音符
   * - 每 4 小节随机切换变奏
   * - 260ms / 音符
   */
  _startFallbackBgm() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.prime();

    // 4 个旋律变奏 (五声音阶 C-D-E-G-A, 每段 16 步, 包含休止符)
    // 频率: C4=261.63  D4=293.66  E4=329.63  G4=392.00  A4=440.00
    //       C5=523.25  D5=587.33  E5=659.25  G5=783.99  A5=880.00
    // 风格: 鸟鸣般跳跃 + 八度回声 + 流水般休止
    this.fallbackVariants = [
      // 变奏 1: 林间晨曦 (C 大调上行, 鸟鸣感)
      [392.00, 440.00, 523.25, null, 440.00, 392.00, null, 329.63,
       392.00, 523.25, 587.33, null, 523.25, 440.00, 392.00, null],

      // 变奏 2: 溪水流淌 (波浪起伏, 悠扬)
      [329.63, 392.00, 440.00, 523.25, 440.00, 392.00, 329.63, null,
       440.00, 523.25, 587.33, 523.25, 440.00, 392.00, null, 329.63],

      // 变奏 3: 鸟语花香 (高音跳跃, 短促装饰)
      [523.25, 587.33, 783.99, 659.25, 523.25, null, 587.33, 523.25,
       392.00, 440.00, 523.25, 659.25, 783.99, null, 587.33, 440.00],

      // 变奏 4: 草原微风 (低八度起, 开阔舒展)
      [261.63, 329.63, 392.00, 329.63, 261.63, null, 293.66, 329.63,
       392.00, 440.00, 523.25, null, 440.00, 392.00, 329.63, 261.63]
    ];
    this.fallbackVariantIndex = Math.floor(Math.random() * this.fallbackVariants.length);
    this.fallbackNoteIndex = 0;

    this._scheduleNextNote(ctx);
  }

  _scheduleNextNote(ctx) {
    if (!this.bgmEnabled) return;
    const variant = this.fallbackVariants[this.fallbackVariantIndex];
    const freq = variant[this.fallbackNoteIndex % variant.length];
    this.fallbackNoteIndex++;
    // 休止符不发声,但仍占一个时值 (让节奏更自然)
    if (freq !== null && freq !== undefined) {
      this._playFallbackNote(ctx, freq);
    }

    // 每 16 音符 (约 1 段) 切换到下一个变奏
    if (this.fallbackNoteIndex % variant.length === 0) {
      // 30% 概率切换，70% 保持原旋律
      if (Math.random() < 0.3) {
        let next = this.fallbackVariantIndex;
        while (next === this.fallbackVariantIndex) {
          next = Math.floor(Math.random() * this.fallbackVariants.length);
        }
        this.fallbackVariantIndex = next;
      }
    }
    // 节奏: 360ms/音符 (比之前 260ms 更舒缓, 接近人类心跳的安静状态)
    this.fallbackTempoTimer = setTimeout(() => this._scheduleNextNote(ctx), 360);
  }

  _playFallbackNote(ctx, freq) {
    try {
      const t0 = ctx.currentTime;
      const dur = 0.32;
      // 主旋律 - 三角波比 sine 更温暖, 像木管乐器
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t0);
      // ADSR 包络: 慢起音 (像拨弦乐器), 缓慢衰减
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.exponentialRampToValueAtTime(0.08, t0 + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + dur + 0.02);
      // 八度和声 - 极低音量, 像远处的回声
      const osc2 = ctx.createOscillator();
      const gain2 = ctx.createGain();
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(freq / 2, t0);
      gain2.gain.setValueAtTime(0.0001, t0);
      gain2.gain.exponentialRampToValueAtTime(0.025, t0 + 0.06);
      gain2.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc2.connect(gain2);
      gain2.connect(ctx.destination);
      osc2.start(t0);
      osc2.stop(t0 + dur + 0.02);
    } catch (e) {}
  }

  stopBgm() {
    // 1) 停止 BackgroundAudioManager
    if (this._bgmManager) {
      try { this._bgmManager.stop(); } catch (e) {}
    }
    // 2) 停止兜底定时器
    if (this.fallbackTempoTimer) {
      clearTimeout(this.fallbackTempoTimer);
      this.fallbackTempoTimer = null;
    }
  }

  pauseBgm() {
    if (this._bgmManager) {
      try { this._bgmManager.pause(); } catch (e) {}
    }
    if (this.fallbackTempoTimer) {
      clearTimeout(this.fallbackTempoTimer);
      this.fallbackTempoTimer = null;
    }
  }

  resumeBgm() {
    if (!this.bgmEnabled) return;
    if (this._bgmManager && this.bgmSrc) {
      try { this._bgmManager.play(); } catch (e) {}
    } else if (!this._bgmManager) {
      // 兜底方案
      this._startFallbackBgm();
    }
  }

  // ================= SFX 音效 =================

  _playTone(frequency, duration, type = 'sine', volume = 0.3) {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    try {
      const t0 = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(frequency, t0);
      gain.gain.setValueAtTime(volume, t0);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + duration + 0.02);
    } catch (e) {}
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
    } catch (e) {}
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
    } catch (e) {}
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
    } catch (e) {}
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
    } catch (e) {}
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
    } catch (e) {}
  }
}

const audioManager = new AudioManager();
module.exports = audioManager;
