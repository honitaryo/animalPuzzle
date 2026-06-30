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

    this.globalData = {
      openid: null,
      userInfo: null,
      userProgress: {},
      difficultyLevels: [
        { id: 1, name: '草原新手', icon: '🌱', animal: '🦁', color: '#7EC850', page: 'pages/game/game' },
        { id: 2, name: '丛林探索', icon: '🌿', animal: '🐅', color: '#3A7D44', page: 'pages/game/game' },
        { id: 3, name: '沼泽挑战', icon: '🍂', animal: '🦏', color: '#C4823E', page: 'pages/game/game' },
        { id: 4, name: '荒野大师', icon: '🔥', animal: '🐘', color: '#A13D3D', page: 'pages/game/game' }
      ],
      TOTAL_LEVELS: 20
    };

    this.login();
  },

  async login() {
    try {
      const res = await wx.login({ timeout: 10000 });
      if (res.code) {
        const result = await wx.cloud.callFunction({
          name: 'login',
          data: { code: res.code }
        });
        this.globalData.openid = result.result.openid;
        this.globalData.userInfo = result.result.userInfo;
        await this.loadProgress();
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

  globalData: {}
});