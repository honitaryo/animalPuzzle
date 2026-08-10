const app = getApp();
const { getLevelsData } = require('../../utils/gameLogic.js');

function getTotalLevels(levelId) {
  if (levelId === 0) return Infinity;
  try {
    return getLevelsData(levelId).length;
  } catch (e) {
    return 12;
  }
}

const levelConfig = [
  { id: 1, name: '草原新手', icon: '初', animal: '/images/LION.png', colorClass: 'grass',
    badgeClass: 'badge-grass', progressClass: 'progress-grass',
    iconBgColor: '#E8F5E0', desc: '入门引导·1-2种目标动物' },
  { id: 2, name: '丛林探索', icon: '探', animal: '/images/TIGER.png', colorClass: 'jungle',
    badgeClass: 'badge-jungle', progressClass: 'progress-jungle',
    iconBgColor: '#D9EDDB', desc: '策略初显·2-5种目标动物' },
  { id: 3, name: '沼泽挑战', icon: '挑', animal: '/images/RHINO.png', colorClass: 'swamp',
    badgeClass: 'badge-swamp', progressClass: 'progress-swamp',
    iconBgColor: '#F5EDE0', desc: '多动物组合·空格干扰' },
  { id: 4, name: '荒野大师', icon: '野', animal: '/images/ELEPHANT.png', colorClass: 'wild',
    badgeClass: 'badge-wild', progressClass: 'progress-wild',
    iconBgColor: '#F5E0E0', desc: '高难组合·极限挑战' },
  { id: 5, name: '巅峰对决', icon: '巅', animal: '/images/EAGLES.png', colorClass: 'peak',
    badgeClass: 'badge-peak', progressClass: 'progress-peak',
    iconBgColor: '#E8E0F5', desc: '终极难题·大师试炼' }
];

Page({
  data: {
    levelCardsData: [],
    showLevelModal: false,
    showSettings: false,
    showToast: false,
    toastMsg: '',
    toastIcon: '',
    currentModalLevelId: null,
    currentLevelConfig: {},
    modalHint: '',
    levelCells: [],
    sfxOn: app.globalData.sfxOn !== false,
    bgmOn: app.globalData.bgmOn !== false,
    resetConfirmPhase: false,
    isLoading: true,
    loadingText: '正在进入游戏...',
    showCelebrateModal: false,
    confettiParticles: [],
    endlessUnlocked: app.globalData.endlessUnlocked || false,
    userPoints: 0
  },

  onLoad() {
    this.loadProgress();
  },

  onShow() {
    app.primeAudio();
    this.setData({
      sfxOn: app.globalData.sfxOn !== false,
      bgmOn: app.globalData.bgmOn !== false,
      userPoints: app.getAvailablePoints()
    });
    if (this._firstLoadCompleted) {
      if (app.globalData.userProgress && Object.keys(app.globalData.userProgress).length > 0) {
        // ✅ 必须先调 checkAndSetAllCleared，再刷无尽模式状态：只有 check 才能拿到 justCleared=true 并生成纸屑庆祝弹窗
        //    （不能像之前那样反过来，checkAndSetAllCleared 的结果会把 allLevelsCleared 写 true，只有一次返回 true 的机会）
        this.checkAllClearedAndCelebrate();
        this.buildLevelCardsData();
      }
      // ✅ 最后刷一次，确保 endlessUnlocked 是最新值（全通关后也能显示无尽模式卡片）
      this.setData({ endlessUnlocked: app.globalData.endlessUnlocked || false });
    }
    this.syncProgressFromCloud();
    if (typeof app.flushPendingProgress === 'function') app.flushPendingProgress();
    if (app.globalData.bgmOn !== false) {
      app.resumeBgm();
    }
  },

  checkAllClearedAndCelebrate() {
    const justCleared = app.checkAndSetAllCleared();
    if (justCleared) {
      this.setData({ endlessUnlocked: true });
      this.generateConfetti();
      setTimeout(() => {
        this.setData({ showCelebrateModal: true });
      }, 300);
    }
  },

  generateConfetti() {
    const particles = [];
    const colors = ['#FF6B6B', '#4ECDC4', '#FFE66D', '#95E1D3', '#F38181', '#AA96DA', '#FCBAD3', '#A8D8EA'];
    for (let i = 0; i < 40; i++) {
      particles.push({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 1.5,
        duration: 2.5 + Math.random() * 2,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: 16 + Math.floor(Math.random() * 20),
        rotate: Math.floor(Math.random() * 360),
        isCircle: Math.random() > 0.5
      });
    }
    this.setData({ confettiParticles: particles });
  },

  closeCelebrateModal() {
    app.playSfxClick();
    this.setData({ showCelebrateModal: false, confettiParticles: [] });
  },

  handleStartEndless() {
    app.playSfxClick();
    wx.navigateTo({
      url: '/pages/game/game?difficulty=0'
    });
    this.setData({ showCelebrateModal: false, confettiParticles: [] });
  },

  handleEndlessEntry() {
    app.playSfxClick();
    wx.navigateTo({
      url: '/pages/game/game?difficulty=0'
    });
  },

  onPageTouchStart() {
    app.primeAudio();
  },

  onHide() {
    // 切到其他页面时只暂停,不停止;回到页面时 onShow 再 resume
    app.pauseBgm();
  },

  async loadProgress() {
    const loadStart = Date.now();
    const MIN_LOADING_MS = 600;
    // 如果 openid 还没拿到（比如 app.onLaunch 还在登录中），先等待登录完成
    if (!app.globalData.openid) {
      this.setData({ loadingText: '正在登录中...' });
      await app.login();
    }
    this.setData({ loadingText: '正在加载进度...' });
    await app.loadProgress();
    this.buildLevelCardsData();
    // 保证 loading 最少展示 600ms，避免一闪而过
    const elapsed = Date.now() - loadStart;
    if (elapsed < MIN_LOADING_MS) {
      await new Promise(r => setTimeout(r, MIN_LOADING_MS - elapsed));
    }
    this._firstLoadCompleted = true;
    this.setData({ 
      isLoading: false,
      endlessUnlocked: app.globalData.endlessUnlocked || false,
      userPoints: app.getAvailablePoints()
    });
    this.checkAllClearedAndCelebrate();
  },

  onShareAppMessage() {
    return {
      title: '转转思维卡',
      desc: '超好玩的动物遮板推理小游戏，5 大模式 72 关卡等你来挑战！',
      path: '/pages/index/index',
      imageUrl: '/images/newLogo.png'
    };
  },

  onShareTimeline() {
    return {
      title: '转转思维卡 | 烧脑动物推理，你能闯到第几关？',
      query: '',
      imageUrl: '/images/newLogo.png'
    };
  },

  // 后台静默同步云数据（不阻塞 UI）
  async syncProgressFromCloud() {
    if (!app.globalData.openid) return;
    await app.loadProgress();
    this.buildLevelCardsData();
    this.checkAllClearedAndCelebrate();
  },

  buildLevelCardsData() {
    const cards = levelConfig.map(lv => {
      const unlocked = this.isLevelUnlocked(lv.id);
      const completed = this.getCompletedCount(lv.id);
      const currentLvl = this.getCurrentLevel(lv.id);
      const unlockedCount = this.getUnlockedCount(lv.id);
      const totalLvs = getTotalLevels(lv.id);
      const progressPercent = unlocked ? Math.round((completed / totalLvs) * 100) : 0;
      const prevLv = levelConfig.find(l => l.id === lv.id - 1);
      
      let badgeText = '';
      let badgeClass = '';
      let progressText = '';
      let statsText = '';
      
      if (unlocked) {
        badgeText = completed >= totalLvs ? '已通关' : '进行中';
        badgeClass = completed >= totalLvs ? 'badge-completed' : 'badge-progressing';
        progressText = `${completed}/${totalLvs}`;
        statsText = completed >= totalLvs 
          ? '全部通关！' 
          : `已解锁 ${unlockedCount} 关 · 已通关 ${completed} 关 · 当前第 ${currentLvl} 关`;
      } else {
        badgeText = '未解锁';
        badgeClass = 'badge-locked';
        progressText = '--';
        const prevTotalLvs = prevLv ? getTotalLevels(prevLv.id) : 0;
        statsText = prevLv ? `通关「${prevLv.name}」全部${prevTotalLvs}关后解锁` : '';
      }
      
      return {
        ...lv,
        unlocked,
        completed,
        currentLvl,
        progressPercent,
        badgeText,
        badgeClass,
        progressText,
        statsText
      };
    });

    if (app.globalData.endlessUnlocked) {
      cards.push({
        id: 0,
        name: '无尽模式',
        icon: '∞',
        animal: '∞',
        colorClass: 'endless',
        badgeClass: 'badge-endless',
        progressClass: 'progress-endless',
        iconBgColor: '#FFF5E6',
        desc: '随机关卡·挑战无限',
        unlocked: true,
        completed: 0,
        currentLvl: 1,
        progressPercent: 100,
        badgeText: '无限挑战',
        badgeClass: 'badge-endless',
        progressText: '∞',
        statsText: '挑战无极限！',
        isEndless: true
      });
    }
    
    this.setData({ levelCardsData: cards });
  },

  isLevelUnlocked(levelId) {
    if (levelId === 1) return true;
    const prevCompleted = this.getCompletedCount(levelId - 1);
    const prevTotalLvs = getTotalLevels(levelId - 1);
    return prevCompleted >= prevTotalLvs;
  },

  getCompletedCount(levelId) {
    const progress = app.globalData.userProgress[levelId];
    return progress ? progress.length : 0;
  },

  getUnlockedCount(levelId) {
    if (!this.isLevelUnlocked(levelId)) return 0;
    const completed = this.getCompletedCount(levelId);
    const totalLvs = getTotalLevels(levelId);
    return Math.min(completed + 1, totalLvs);
  },

  getCurrentLevel(levelId) {
    if (!this.isLevelUnlocked(levelId)) return null;
    const completed = this.getCompletedCount(levelId);
    const totalLvs = getTotalLevels(levelId);
    return Math.min(completed + 1, totalLvs);
  },

  showToast(message, icon = '') {
    this.setData({ toastMsg: message, toastIcon: icon, showToast: true });
    setTimeout(() => {
      this.setData({ showToast: false });
    }, 2200);
  },

  handleLevelCardTap(e) {
    const levelId = parseInt(e.currentTarget.dataset.levelId);
    if (levelId === 0) {
      this.handleEndlessEntry();
      return;
    }
    if (this.isLevelUnlocked(levelId)) {
      app.playSfxClick();
      this.openLevelModal(levelId);
    } else {
      app.playSfxError();
      const prevLv = levelConfig.find(l => l.id === levelId - 1);
      const prevTotalLvs = prevLv ? getTotalLevels(prevLv.id) : 0;
      const lockMsg = prevLv ? `需通关「${prevLv.name}」全部${prevTotalLvs}关后解锁` : '未解锁';
      this.showToast(lockMsg, '');
    }
  },

  openLevelModal(levelId) {
    const lv = levelConfig.find(l => l.id === levelId);
    const completed = this.getCompletedCount(levelId);
    const currentLvl = this.getCurrentLevel(levelId);
    const totalLvs = getTotalLevels(levelId);
    
    const cells = [];
    for (let i = 1; i <= totalLvs; i++) {
      let cellClass = '';
      let cellContent = i;
      let cellState = '';
      
      if (i <= completed) {
        cellClass = 'cell-completed';
        cellState = 'completed';
      } else if (i === currentLvl) {
        cellClass = 'cell-current';
        cellState = 'current';
      } else {
        cellClass = 'cell-locked';
        cellContent = '?';
        cellState = 'locked';
      }
      
      cells.push({ num: i, class: cellClass, content: cellContent, state: cellState });
    }
    
    const modalHint = currentLvl 
      ? `点击关卡编号进入游戏 · 当前第 ${currentLvl} 关` 
      : '全部通关！可重玩任意关卡';
    
    this.setData({
      showLevelModal: true,
      currentModalLevelId: levelId,
      currentLevelConfig: lv,
      modalHint,
      levelCells: cells
    });
  },

  closeLevelModal() {
    this.setData({ showLevelModal: false, currentModalLevelId: null });
  },

  stopPropagation() {},

  handleLevelCellTap(e) {
    const state = e.currentTarget.dataset.cellState;
    const lvlNum = parseInt(e.currentTarget.dataset.levelNum);
    
    if (state === 'locked') {
      app.playSfxError();
      this.showToast(`第${lvlNum}关尚未解锁`, '');
      return;
    }
    
    app.playSfxClick();
    wx.navigateTo({
      url: `/pages/game/game?difficulty=${this.data.currentModalLevelId}&level=${lvlNum}`
    });
    this.setData({ showLevelModal: false, currentModalLevelId: null });
  },

  handleContinue() {
    app.playSfxClick();
    let targetLevelId = null;
    let targetLevelNum = null;
    
    for (const lv of levelConfig) {
      if (this.isLevelUnlocked(lv.id)) {
        const current = this.getCurrentLevel(lv.id);
        const totalLvs = getTotalLevels(lv.id);
        if (current && this.getCompletedCount(lv.id) < totalLvs) {
          targetLevelId = lv.id;
          targetLevelNum = current;
          break;
        }
      }
    }
    
    if (targetLevelId && targetLevelNum) {
      const lvName = levelConfig.find(l => l.id === targetLevelId).name;
      this.showToast(` 继续「${lvName}」第 ${targetLevelNum} 关`, '');
      setTimeout(() => {
        wx.navigateTo({
          url: `/pages/game/game?difficulty=${targetLevelId}&level=${targetLevelNum}`
        });
      }, 1000);
    } else if (app.globalData.endlessUnlocked) {
      this.showToast(' 进入无尽模式挑战！', '');
      setTimeout(() => {
        wx.navigateTo({
          url: '/pages/game/game?difficulty=0'
        });
      }, 1000);
    } else {
      this.showToast(' 太厉害了！所有关卡已全部通关！', '');
    }
  },

  goToTrophy() {
    app.playSfxClick();
    wx.navigateTo({
      url: '/pages/trophy/trophy'
    });
  },

  handleSettings() {
    app.playSfxClick();
    this.setData({ showSettings: true, resetConfirmPhase: false });
  },

  closeSettings() {
    app.playSfxClick();
    this.setData({ showSettings: false, resetConfirmPhase: false });
  },

  toggleSfx() {
    const newVal = !this.data.sfxOn;
    app.setSfxOn(newVal);
    this.setData({ sfxOn: newVal });
    if (newVal) {
      app.playSfxClick();
    }
    this.showToast(newVal ? ' 音效已开启' : ' 音效已关闭', '');
  },

  toggleBgm() {
    const newVal = !this.data.bgmOn;
    app.setBgmOn(newVal);
    this.setData({ bgmOn: newVal });
    if (newVal) {
      app.playSfxClick();
    }
    this.showToast(newVal ? ' 背景音乐已开启' : ' 背景音乐已关闭', '');
  },

  handleReset() {
    app.playSfxClick();
    this.setData({ resetConfirmPhase: true });
    this.showToast(' 请再次确认重置操作', '');
  },

  cancelReset() {
    app.playSfxClick();
    this.setData({ resetConfirmPhase: false });
  },

  async confirmReset() {
    app.playSfxClick();
    try {
      const result = await app.resetProgress();
      if (result && result.success) {
        this.buildLevelCardsData();
        this.setData({ 
          resetConfirmPhase: false,
          showSettings: false 
        });
        this.showToast(' 所有进度已重置', '');
      } else {
        app.playSfxError();
        console.error('重置失败:', result && result.error);
        this.showToast('重置失败，请重试', '');
      }
    } catch (error) {
      app.playSfxError();
      console.error('重置失败:', error);
      this.showToast('重置失败，请重试', '');
    }
  },

  closeLevelModal() {
    app.playSfxClick();
    this.setData({ showLevelModal: false, currentModalLevelId: null });
  }
});