const audioManager = require('./utils/audioManager.js');
const { getLevelsData } = require('./utils/gameLogic.js');

const PROGRESS_SNAPSHOT_KEY = 'progress_snapshot_v1';
const PENDING_PROGRESS_QUEUE_KEY = 'pending_progress_queue_v1';
const TROPHY_STATE_KEY = 'trophy_state_v1';
const EARNED_POINTS_KEY = 'earned_points_v1';
const POINTS_PER_LEVEL = 10;

const TROPHY_CONFIG = [
  { id: 1, name: '铜质奖杯', cost: 30, normalImage: '/images/奖杯1.png', getImage: '/images/get奖杯1.png' },
  { id: 2, name: '银质奖杯', cost: 60, normalImage: '/images/奖杯2.png', getImage: '/images/get奖杯2.png' }
];

function getTotalLevels(levelId) {
  if (!levelId || levelId === 0) return Infinity;
  try {
    return getLevelsData(levelId).length;
  } catch (e) {
    return 12;
  }
}

function _progressItemKey(d, l, c) {
  return `${d}_${l}_${c ? 1 : 0}`;
}

function _readStorageSafe(key, defaultVal) {
  try {
    const v = wx.getStorageSync(key);
    if (v === '' || v === undefined || v === null) return defaultVal;
    return v;
  } catch (e) {
    console.warn('[storage] read fail', key, e);
    return defaultVal;
  }
}

function _writeStorageSafe(key, val) {
  try {
    wx.setStorageSync(key, val);
  } catch (e) {
    console.warn('[storage] write fail', key, e);
  }
}

function _removeStorageSafe(key) {
  try {
    wx.removeStorageSync(key);
  } catch (e) {
    console.warn('[storage] remove fail', key, e);
  }
}

function _mergeProgressObjects(progresses) {
  const merged = {};
  const allDiffs = new Set();
  progresses.forEach(p => {
    if (!p || typeof p !== 'object') return;
    Object.keys(p).forEach(k => allDiffs.add(Number(k)));
  });
  allDiffs.forEach(diff => {
    const set = new Set();
    progresses.forEach(p => {
      const arr = Array.isArray(p[diff]) ? p[diff] : [];
      arr.forEach(v => set.add(Number(v)));
    });
    merged[diff] = Array.from(set).sort((a, b) => a - b);
  });
  return merged;
}

App({
  onLaunch() {
    if (!wx.cloud) {
      console.error('请使用 2.2.3 或以上的基础库以使用云能力');
    } else {
      wx.cloud.init({
        env: 'cloud1-d9gcsv1u07500e71a',//开发环境
        //env: 'animalpuzzle-prod-d7dsr13d1d0c8e',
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
        { id: 1, name: '草原新手', icon: '初', animal: '/images/LION.png', color: '#7EC850', page: 'pages/game/game' },
        { id: 2, name: '丛林探索', icon: '探', animal: '/images/TIGER.png', color: '#3A7D44', page: 'pages/game/game' },
        { id: 3, name: '沼泽挑战', icon: '挑', animal: '/images/RHINO.png', color: '#C4823E', page: 'pages/game/game' },
        { id: 4, name: '荒野大师', icon: '野', animal: '/images/ELEPHANT.png', color: '#A13D3D', page: 'pages/game/game' },
        { id: 5, name: '巅峰对决', icon: '巅', animal: '/images/EAGLES.png', color: '#7E4DC8', page: 'pages/game/game' }
      ],
      trophyState: { redeemed: [], spent: 0 },
      _flushingProgress: false
    };

    this.globalData.userProgress = this._buildLocalCompositeProgress();
    this._loadTrophyState();
    this._loadEarnedPoints();

    // 初始化数据库集合（不阻塞登录）
    this.initCollections().catch(err => {
      console.warn('集合初始化失败（可能集合已存在或权限受限）:', err);
    });

    this.login();
  },

  _buildLocalCompositeProgress() {
    try {
      const snapshot = _readStorageSafe(PROGRESS_SNAPSHOT_KEY, null) || {};
      const pending = _readStorageSafe(PENDING_PROGRESS_QUEUE_KEY, []) || [];
      const fromPending = {};
      pending.forEach(item => {
        if (!item || !item.completed) return;
        const d = Number(item.difficulty);
        const l = Number(item.levelIndex);
        if (!d || !l) return;
        if (!fromPending[d]) fromPending[d] = [];
        fromPending[d].push(l);
      });
      return _mergeProgressObjects([snapshot, fromPending]);
    } catch (e) {
      console.warn('[progress] build local composite fail:', e);
      return {};
    }
  },

  _persistProgressSnapshot() {
    _writeStorageSafe(PROGRESS_SNAPSHOT_KEY, this.globalData.userProgress || {});
  },

  _enqueuePendingProgress(difficulty, levelIndex, completed) {
    const list = _readStorageSafe(PENDING_PROGRESS_QUEUE_KEY, []) || [];
    const seen = new Set(list.map(it => _progressItemKey(it.difficulty, it.levelIndex, it.completed)));
    const k = _progressItemKey(difficulty, levelIndex, completed);
    if (!seen.has(k)) {
      list.push({
        difficulty: Number(difficulty),
        levelIndex: Number(levelIndex),
        completed: !!completed,
        ts: Date.now()
      });
    }
    _writeStorageSafe(PENDING_PROGRESS_QUEUE_KEY, list);
  },

  async flushPendingProgress(depth = 0) {
    if (!this.globalData.openid) return;
    if (this.globalData._flushingProgress) return;
    this.globalData._flushingProgress = true;
    try {
      let list = _readStorageSafe(PENDING_PROGRESS_QUEUE_KEY, []) || [];
      if (list.length === 0) return;
      const successKeys = new Set();
      const remainingThisRound = [];
      for (const item of list) {
        try {
          const res = await wx.cloud.callFunction({
            name: 'saveProgress',
            data: {
              openid: this.globalData.openid,
              difficulty: item.difficulty,
              levelIndex: item.levelIndex,
              completed: item.completed
            }
          });
          if (res && res.result && res.result.success) {
            successKeys.add(_progressItemKey(item.difficulty, item.levelIndex, item.completed));
          } else {
            remainingThisRound.push(item);
          }
        } catch (e) {
          remainingThisRound.push(item);
        }
      }
      // 关键：不能直接写 remainingThisRound 覆盖 Storage！必须和当前 Storage 最新的 pending 合并，
      // 移除只是本轮成功的那些 key，保留中途新入队的条目（否则跨难度中途新增的巅峰数据会被覆盖清空！）
      const latestList = _readStorageSafe(PENDING_PROGRESS_QUEUE_KEY, []) || [];
      const finalPending = latestList.filter(it => !successKeys.has(_progressItemKey(it.difficulty, it.levelIndex, it.completed)));
      // 再把 remainingThisRound（失败但可能被其他逻辑动过的）补进去，去重
      const finalKeys = new Set(finalPending.map(it => _progressItemKey(it.difficulty, it.levelIndex, it.completed)));
      remainingThisRound.forEach(it => {
        const k = _progressItemKey(it.difficulty, it.levelIndex, it.completed);
        if (!finalKeys.has(k)) { finalPending.push(it); finalKeys.add(k); }
      });
      _writeStorageSafe(PENDING_PROGRESS_QUEUE_KEY, finalPending);
      if (finalPending.length > 0 && depth < 3) {
        await new Promise(r => setTimeout(r, 1200));
        return this.flushPendingProgress(depth + 1);
      }
    } catch (err) {
      console.warn('[progress] flushPendingProgress error:', err);
    } finally {
      this.globalData._flushingProgress = false;
      const after = _readStorageSafe(PENDING_PROGRESS_QUEUE_KEY, []) || [];
      if (after.length > 0 && depth < 3 && !this.globalData._flushRetryTimer) {
        this.globalData._flushRetryTimer = setTimeout(() => {
          this.globalData._flushRetryTimer = null;
          this.flushPendingProgress(depth + 1);
        }, 1800);
      }
    }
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
          this.globalData.userInfo = null;
          await this.loadProgress();
          this._syncTrophyStateFromCloud();
          this.flushPendingProgress();
        }
      } else {
        console.error('登录失败:', res.errMsg);
      }
    } catch (error) {
      console.error('云函数调用失败:', error);
    }
  },

  async loadProgress() {
    const localComposite = this._buildLocalCompositeProgress();
    const inMemory = this.globalData.userProgress || {};
    let cloudProgress = {};
    if (this.globalData.openid) {
      try {
        const result = await wx.cloud.callFunction({
          name: 'getProgress',
          data: { openid: this.globalData.openid }
        });
        cloudProgress = result.result || {};
      } catch (error) {
        console.warn('[progress] 云端加载进度失败，使用本地进度:', error);
      }
    }
    const merged = _mergeProgressObjects([inMemory, localComposite, cloudProgress]);
    this.globalData.userProgress = merged;
    this._persistProgressSnapshot();
  },

  saveProgress(difficulty, levelIndex, completed) {
    if (!this.globalData.userProgress[difficulty]) {
      this.globalData.userProgress[difficulty] = [];
    }
    if (completed && !this.globalData.userProgress[difficulty].includes(levelIndex)) {
      this.globalData.userProgress[difficulty].push(levelIndex);
      // 每通关一个新关卡累计积分（与 userProgress 解耦，重置进度不影响）
      this.globalData.earnedPoints = (this.globalData.earnedPoints || 0) + POINTS_PER_LEVEL;
      this._persistEarnedPoints();
    }
    this._persistProgressSnapshot();
    this._enqueuePendingProgress(difficulty, levelIndex, completed);
    if (this.globalData.openid) {
      // 同步积分到云端（确保清除缓存后积分不丢失）
      this._syncTrophyStateToCloud();
      if (this.globalData._flushingProgress) {
        if (!this.globalData._flushScheduledAfterUnlock) {
          this.globalData._flushScheduledAfterUnlock = setTimeout(() => {
            this.globalData._flushScheduledAfterUnlock = null;
            this.flushPendingProgress(0);
          }, 1500);
        }
      } else {
        this.flushPendingProgress(0);
      }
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
        // 不清空积分和奖杯（积分独立于 userProgress 持久化）
        wx.removeStorageSync('allLevelsCleared');
        wx.removeStorageSync('endlessUsedHashes');
        _removeStorageSafe(PROGRESS_SNAPSHOT_KEY);
        _removeStorageSafe(PENDING_PROGRESS_QUEUE_KEY);
        await this.loadProgress();
        // 从云端恢复奖杯状态（积分不受影响）
        await this._syncTrophyStateFromCloud();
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
    const prevTotal = getTotalLevels(difficulty - 1);
    return prevCompleted >= prevTotal;
  },

  getCurrentLevel(difficulty) {
    if (!this.isLevelUnlocked(difficulty)) return null;
    const completed = this.getCompletedCount(difficulty);
    const totalLvs = getTotalLevels(difficulty);
    return Math.min(completed + 1, totalLvs);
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

  calculatePoints() {
    return this.globalData.earnedPoints || 0;
  },

  getAvailablePoints() {
    const total = this.calculatePoints();
    const spent = (this.globalData.trophyState && this.globalData.trophyState.spent) || 0;
    return Math.max(0, total - spent);
  },

  getTrophyConfig() {
    return TROPHY_CONFIG;
  },

  getRedeemedTrophies() {
    return (this.globalData.trophyState && this.globalData.trophyState.redeemed) || [];
  },

  isTrophyRedeemed(trophyId) {
    return this.getRedeemedTrophies().includes(Number(trophyId));
  },

  redeemTrophy(trophyId) {
    const trophy = TROPHY_CONFIG.find(t => t.id === Number(trophyId));
    if (!trophy) return { success: false, error: '奖杯不存在' };
    if (this.isTrophyRedeemed(trophy.id)) return { success: false, error: '已兑换过该奖杯' };

    const available = this.getAvailablePoints();
    if (available < trophy.cost) return { success: false, error: '积分不足' };

    this.globalData.trophyState.redeemed.push(trophy.id);
    this.globalData.trophyState.spent += trophy.cost;
    this._persistTrophyState();
    this._syncTrophyStateToCloud();
    return { success: true, trophy };
  },

  _loadTrophyState() {
    const saved = _readStorageSafe(TROPHY_STATE_KEY, null);
    if (saved && Array.isArray(saved.redeemed) && typeof saved.spent === 'number') {
      this.globalData.trophyState = {
        redeemed: saved.redeemed.map(id => Number(id)),
        spent: saved.spent
      };
    } else {
      this.globalData.trophyState = { redeemed: [], spent: 0 };
    }
  },

  _persistTrophyState() {
    _writeStorageSafe(TROPHY_STATE_KEY, this.globalData.trophyState || { redeemed: [], spent: 0 });
  },

  _loadEarnedPoints() {
    const saved = _readStorageSafe(EARNED_POINTS_KEY, null);
    if (typeof saved === 'number') {
      this.globalData.earnedPoints = saved;
    } else {
      // 首次启动：从当前进度初始化
      this.globalData.earnedPoints = this._countCompletedLevels() * POINTS_PER_LEVEL;
    }
  },

  _persistEarnedPoints() {
    _writeStorageSafe(EARNED_POINTS_KEY, this.globalData.earnedPoints || 0);
  },

  _countCompletedLevels() {
    const progress = this.globalData.userProgress || {};
    let total = 0;
    Object.keys(progress).forEach(d => {
      if (Array.isArray(progress[d])) total += progress[d].length;
    });
    return total;
  },

  _reconcileEarnedPoints() {
    // 确保积分不低于当前通关进度应得的数值（云端恢复了更多关卡时自动补足）
    const computed = this._countCompletedLevels() * POINTS_PER_LEVEL;
    if (computed > (this.globalData.earnedPoints || 0)) {
      this.globalData.earnedPoints = computed;
    }
    this._persistEarnedPoints();
  },

  async _syncTrophyStateFromCloud() {
    if (!this.globalData.openid) return;
    try {
      const result = await wx.cloud.callFunction({
        name: 'getTrophyState',
        data: { openid: this.globalData.openid }
      });
      if (result && result.result && result.result.success && result.result.state) {
        const cloudState = result.result.state;
        const cloudRedeemed = Array.isArray(cloudState.redeemed) ? cloudState.redeemed.map(id => Number(id)) : [];
        const cloudSpent = typeof cloudState.spent === 'number' ? cloudState.spent : 0;
        const cloudEarned = typeof cloudState.earnedPoints === 'number' ? cloudState.earnedPoints : 0;
        const localRedeemed = this.globalData.trophyState.redeemed || [];
        const mergedRedeemed = Array.from(new Set([...localRedeemed, ...cloudRedeemed])).sort((a, b) => a - b);
        const mergedSpent = Math.max(cloudSpent, this.globalData.trophyState.spent || 0);
        this.globalData.trophyState = { redeemed: mergedRedeemed, spent: mergedSpent };
        this._persistTrophyState();
        // 同步积分：取云端和本地的较大值
        if (cloudEarned > (this.globalData.earnedPoints || 0)) {
          this.globalData.earnedPoints = cloudEarned;
        }
        this._reconcileEarnedPoints();
      }
    } catch (error) {
      console.warn('[trophy] 云端同步奖杯状态失败:', error);
    }
  },

  async _syncTrophyStateToCloud() {
    if (!this.globalData.openid) return;
    try {
      await wx.cloud.callFunction({
        name: 'saveTrophyState',
        data: {
          openid: this.globalData.openid,
          state: {
            ...(this.globalData.trophyState || { redeemed: [], spent: 0 }),
            earnedPoints: this.globalData.earnedPoints || 0
          }
        }
      });
    } catch (error) {
      console.warn('[trophy] 上传奖杯状态失败:', error);
    }
  },

  isAllLevelsCleared() {
    const totalDiffs = this.globalData.difficultyLevels.length;
    for (let i = 1; i <= totalDiffs; i++) {
      const totalLvs = getTotalLevels(i);
      if (this.getCompletedCount(i) < totalLvs) {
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