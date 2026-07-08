const audioManager = require('./utils/audioManager.js');

App({
  onLaunch() {
    if (!wx.cloud) {
      console.error('请使用 2.2.3 或以上的基础库以使用云能力');
    } else {
      wx.cloud.init({
        env: 'cloud1-d9gcsv1u07500e71a',
        traceUser: true
      });
    }

    audioManager.init();
    const savedSfx = wx.getStorageSync('sfxOn');
    const savedBgm = wx.getStorageSync('bgmOn');
    audioManager.setSfxEnabled(savedSfx !== false);
    audioManager.setBgmEnabled(savedBgm !== false);

    const allCleared = wx.getStorageSync('allLevelsCleared') === true;

    this.globalData = {
      openid: null,
      userInfo: null,
      userProgress: {},
      sfxOn: savedSfx !== false,
      bgmOn: savedBgm !== false,
      allLevelsCleared: allCleared,
      endlessUnlocked: allCleared,
      difficultyLevels: [
        { id: 1, name: '草原新手', icon: '🌱', animal: '🦁', color: '#7EC850', page: 'pages/game/game' },
        { id: 2, name: '丛林探索', icon: '🌿', animal: '🐅', color: '#3A7D44', page: 'pages/game/game' },
        { id: 3, name: '沼泽挑战', icon: '🍂', animal: '🦏', color: '#C4823E', page: 'pages/game/game' },
        { id: 4, name: '荒野大师', icon: '🔥', animal: '🐘', color: '#A13D3D', page: 'pages/game/game' },
        { id: 5, name: '巅峰对决', icon: '⚡', animal: '🦅', color: '#7E4DC8', page: 'pages/game/game' }
      ],
      TOTAL_LEVELS: 12
    };

    // 初始化数据库集合（不阻塞登录）
    this.initCollections().catch(err => {
      console.warn('集合初始化失败（可能集合已存在或权限受限）:', err);
    });

    this.login();
  },

  async initCollections() {
    try {
      const result = await wx.cloud.callFunction({
        name: 'initCollection'
      });
      console.log('[initCollections] result:', result.result);
      return result.result;
    } catch (err) {
      console.error('[initCollections] 调用失败:', err);
      throw err;
    }
  },

  async login() {
    try {
      const res = await wx.login({ timeout: 10000 });
      if (res.code) {
        const result = await wx.cloud.callFunction({
          name: 'login',
          data: { code: res.code }
        });
        if (result.result && result.result.success) {
          this.globalData.openid = result.result.openid;
          // userInfo 需要通过 wx.getUserProfile 主动获取，不在登录阶段
          this.globalData.userInfo = null;
          await this.loadProgress();
        }
      } else {
        console.error('登录失败:', res.errMsg);
      }
    } catch (error) {
      console.error('云函数调用失败:', error);
    }
  },

  async loadProgress() {
    if (!this.globalData.openid) return;
    try {
      const result = await wx.cloud.callFunction({
        name: 'getProgress',
        data: { openid: this.globalData.openid }
      });
      this.globalData.userProgress = result.result || {};
    } catch (error) {
      console.error('加载进度失败:', error);
    }
  },

  async saveProgress(difficulty, levelIndex, completed) {
    if (!this.globalData.openid) return;
    try {
      await wx.cloud.callFunction({
        name: 'saveProgress',
        data: {
          openid: this.globalData.openid,
          difficulty,
          levelIndex,
          completed
        }
      });
      if (!this.globalData.userProgress[difficulty]) {
        this.globalData.userProgress[difficulty] = [];
      }
      if (completed && !this.globalData.userProgress[difficulty].includes(levelIndex)) {
        this.globalData.userProgress[difficulty].push(levelIndex);
      }
    } catch (error) {
      console.error('保存进度失败:', error);
    }
  },

  async resetProgress() {
    if (!this.globalData.openid) return { success: false, error: '未登录' };
    try {
      const result = await wx.cloud.callFunction({
        name: 'resetProgress',
        data: {
          openid: this.globalData.openid
        }
      });
      if (result.result && result.result.success) {
        this.globalData.userProgress = {};
        this.globalData.allLevelsCleared = false;
        this.globalData.endlessUnlocked = false;
        wx.removeStorageSync('allLevelsCleared');
        wx.removeStorageSync('endlessUsedHashes');
        await this.loadProgress();
      }
      return result.result || { success: false };
    } catch (error) {
      console.error('重置进度失败:', error);
      return {
        success: false,
        error: error.message
      };
    }
  },

  getCompletedCount(difficulty) {
    return this.globalData.userProgress[difficulty] ? 
      this.globalData.userProgress[difficulty].length : 0;
  },

  isLevelUnlocked(difficulty) {
    if (difficulty === 1) return true;
    const prevCompleted = this.getCompletedCount(difficulty - 1);
    return prevCompleted >= this.globalData.TOTAL_LEVELS;
  },

  getCurrentLevel(difficulty) {
    if (!this.isLevelUnlocked(difficulty)) return null;
    const completed = this.getCompletedCount(difficulty);
    return Math.min(completed + 1, this.globalData.TOTAL_LEVELS);
  },

  setSfxOn(on) {
    this.globalData.sfxOn = on;
    wx.setStorageSync('sfxOn', on);
    audioManager.setSfxEnabled(on);
  },

  setBgmOn(on) {
    this.globalData.bgmOn = on;
    wx.setStorageSync('bgmOn', on);
    audioManager.setBgmEnabled(on);
    if (on) {
      audioManager.startBgm();
    } else {
      audioManager.stopBgm();
    }
  },

  /**
   * 设置 BGM 源 (用于 BackgroundAudioManager)
   * 建议在 onLaunch 调用,之后 BGM 才能跨页面无缝播放
   */
  setBgmSource(src, title, cover) {
    audioManager.setBgmSource(src, title, cover);
  },

  playSfxClick() {
    audioManager.playClick();
  },

  playSfxSnap() {
    audioManager.playSnap();
  },

  playSfxWin() {
    audioManager.playWin();
  },

  playSfxRotate() {
    audioManager.playRotate();
  },

  playSfxError() {
    audioManager.playError();
  },

  startBgm() {
    audioManager.startBgm();
  },

  stopBgm() {
    audioManager.stopBgm();
  },

  primeAudio() {
    audioManager.prime();
  },

  pauseBgm() {
    audioManager.pauseBgm();
  },

  resumeBgm() {
    audioManager.resumeBgm();
  },

  isAllLevelsCleared() {
    const totalDiffs = this.globalData.difficultyLevels.length;
    for (let i = 1; i <= totalDiffs; i++) {
      if (this.getCompletedCount(i) < this.globalData.TOTAL_LEVELS) {
        return false;
      }
    }
    return true;
  },

  checkAndSetAllCleared() {
    if (this.isAllLevelsCleared() && !this.globalData.allLevelsCleared) {
      this.globalData.allLevelsCleared = true;
      this.globalData.endlessUnlocked = true;
      wx.setStorageSync('allLevelsCleared', true);
      return true;
    }
    return false;
  },

  globalData: {}
});