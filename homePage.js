(function() {
    // ============ 数据模型 ============
    const TOTAL_LEVELS = 20;

    const levelConfig = [
        { id: 1, name: '草原新手', icon: '🌱', animal: '🦁', colorClass: 'grass',
            badgeClass: 'badge-grass', progressClass: 'progress-grass',
            iconBgColor: '#E8F5E0', desc: '1种目标动物 · 入门引导', page: 'beginner.html' },
        { id: 2, name: '丛林探索', icon: '🌿', animal: '🐅', colorClass: 'jungle',
            badgeClass: 'badge-jungle', progressClass: 'progress-jungle',
            iconBgColor: '#D9EDDB', desc: '1-2种目标动物 · 策略初显', page: 'adept.html' },
        { id: 3, name: '沼泽挑战', icon: '🍂', animal: '🦏', colorClass: 'swamp',
            badgeClass: 'badge-swamp', progressClass: 'progress-swamp',
            iconBgColor: '#F5EDE0', desc: '2-3种目标动物 · 空格干扰', page: 'pro.html' },
        { id: 4, name: '荒野大师', icon: '🔥', animal: '🐘', colorClass: 'wild',
            badgeClass: 'badge-wild', progressClass: 'progress-wild',
            iconBgColor: '#F5E0E0', desc: '3种以上目标动物 · 极限挑战', page: 'expert.html' },
    ];

    function getPageByLevelId(levelId) {
        const cfg = levelConfig.find(c => c.id === levelId);
        return cfg ? cfg.page : 'beginner.html';
    }

    // 模拟用户进度数据
    let userProgress = {
        // levelId -> 已通关关卡数
        1: 16, // 草原新手：已通6关，第7关可玩
        2: 2, // 丛林探索：已通2关，第3关可玩
        3: 0, // 沼泽挑战：未解锁
        4: 0, // 荒野大师：未解锁
    };

    // 等级解锁状态（由进度自动计算）
    function isLevelUnlocked(levelId) {
        if (levelId === 1) return true;
        // 前一等级需全部通关
        return userProgress[levelId - 1] >= TOTAL_LEVELS;
    }

    function getUnlockedCount(levelId) {
        if (!isLevelUnlocked(levelId)) return 0;
        // 已解锁关卡数 = 已通关数 + 1（下一关可玩），但不超过TOTAL_LEVELS
        return Math.min(userProgress[levelId] + 1, TOTAL_LEVELS);
    }

    function getCurrentLevel(levelId) {
        if (!isLevelUnlocked(levelId)) return null;
        return Math.min(userProgress[levelId] + 1, TOTAL_LEVELS);
    }

    // ============ DOM引用 ============
    const levelCardsContainer = document.getElementById('levelCards');
    const btnContinue = document.getElementById('btnContinue');
    const btnSettings = document.getElementById('btnSettings');
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toastMsg');
    const levelModalOverlay = document.getElementById('levelModalOverlay');
    const levelModal = document.getElementById('levelModal');
    const modalIcon = document.getElementById('modalIcon');
    const modalTitle = document.getElementById('modalTitle');
    const levelGrid = document.getElementById('levelGrid');
    const modalHint = document.getElementById('modalHint');
    const modalClose = document.getElementById('modalClose');
    const settingsOverlay = document.getElementById('settingsOverlay');
    const settingsClose = document.getElementById('settingsClose');
    const toggleSfx = document.getElementById('toggleSfx');
    const toggleBgm = document.getElementById('toggleBgm');
    const btnReset = document.getElementById('btnReset');
    const confirmButtons = document.getElementById('confirmButtons');
    const btnCancelReset = document.getElementById('btnCancelReset');
    const btnConfirmReset = document.getElementById('btnConfirmReset');

    let currentModalLevelId = null;
    let sfxOn = true;
    let bgmOn = true;
    let resetConfirmPhase = false;

    // ============ Toast ============
    let toastTimer;

    function showToast(message, icon = '💡') {
        clearTimeout(toastTimer);
        toastMsg.textContent = message;
        toast.querySelector('.toast-icon').textContent = icon;
        toast.classList.add('show');
        toastTimer = setTimeout(() => {
            toast.classList.remove('show');
        }, 2200);
    }

    // ============ 渲染等级卡片 ============
    function renderLevelCards() {
        levelCardsContainer.innerHTML = levelConfig.map((lv, index) => {
                const unlocked = isLevelUnlocked(lv.id);
                const completed = userProgress[lv.id];
                const unlockedCount = getUnlockedCount(lv.id);
                const currentLvl = getCurrentLevel(lv.id);
                const progressPercent = unlocked ? Math.round((completed / TOTAL_LEVELS) *
                    100) : 0;
                const lockInfo = !unlocked ?
                    `通关${levelConfig[lv.id - 2]?.name || '前一等级'}全部${TOTAL_LEVELS}关后解锁` :
                    '';

                return `
            <div class="level-card ${unlocked ? '' : 'locked'}"
                 data-level-id="${lv.id}"
                 data-unlocked="${unlocked}"
                 style="animation-delay: ${index * 0.1 + 0.05}s;">
                <!-- 左侧图标 -->
                <div class="level-icon-wrap">
                    <div class="level-icon-bg" style="background: ${unlocked ? lv.iconBgColor : '#E8E8E8'};">
                        ${lv.animal}
                    </div>
                    ${!unlocked ? '<div class="level-lock-overlay">🔒</div>' : ''}
                </div>
                <!-- 中间信息 -->
                <div class="level-info">
                    <div class="level-name-row">
                        <span class="level-name">${lv.icon} ${lv.name}</span>
                        <span class="level-badge ${unlocked ? lv.badgeClass : 'badge-locked'}">
                            ${unlocked ? (completed >= TOTAL_LEVELS ? '已通关' : '进行中') : '未解锁'}
                        </span>
                    </div>
                    <div class="progress-wrap">
                        <div class="progress-bar-outer">
                            <div class="progress-bar-inner ${unlocked ? lv.progressClass : ''}"
                                 style="width: ${unlocked ? progressPercent : 0}%;
                                        background: ${unlocked ? '' : '#D5D3CE'};">
                            </div>
                        </div>
                        <span class="progress-text">
                            ${unlocked ? `${completed}/${TOTAL_LEVELS}` : '--'}
                        </span>
                    </div>
                    <div class="level-stats">
                        ${unlocked
                            ? (completed >= TOTAL_LEVELS
                                ? '🎉 全部通关！'
                                : `已解锁 ${unlockedCount} 关 · 已通关 ${completed} 关 · 当前第 ${currentLvl} 关`)
                            : lockInfo
                        }
                    </div>
                </div>
                <!-- 右侧箭头 -->
                <span class="level-arrow">${unlocked ? '›' : ''}</span>
            </div>`;
            }).join('');

        // 绑定点击事件
        document.querySelectorAll('.level-card').forEach(card => {
            card.addEventListener('click', function() {
                const levelId = parseInt(this.dataset.levelId);
                const unlocked = this.dataset.unlocked === 'true';
                if (unlocked) {
                    openLevelModal(levelId);
                } else {
                    const lv = levelConfig.find(l => l.id === levelId);
                    const prevLv = levelConfig.find(l => l.id === levelId - 1);
                    const lockMsg = prevLv ?
                        ` 需通关「${prevLv.name}」全部${TOTAL_LEVELS}关后解锁` :
                        ' 未解锁';
                    showToast(lockMsg, '🔒');
                    // 卡片轻微抖动
                    this.style.animation = 'none';
                    this.offsetHeight;
                    this.style.animation = 'shake 0.5s ease';
                    setTimeout(() => {
                        this.style.animation = '';
                    }, 500);
                }
            });
        });

        // 添加抖动动画
        if (!document.getElementById('shakeKeyframes')) {
            const styleEl = document.createElement('style');
            styleEl.id = 'shakeKeyframes';
            styleEl.textContent = `
                @keyframes shake {
                    0%,100% { transform: translateX(0); }
                    15% { transform: translateX(-6px); }
                    30% { transform: translateX(5px); }
                    45% { transform: translateX(-4px); }
                    60% { transform: translateX(3px); }
                    75% { transform: translateX(-2px); }
                    90% { transform: translateX(1px); }
                }
            `;
            document.head.appendChild(styleEl);
        }
    }

    // ============ 关卡选择弹窗 ============
    function openLevelModal(levelId) {
        currentModalLevelId = levelId;
        const lv = levelConfig.find(l => l.id === levelId);
        modalIcon.textContent = lv.icon;
        modalTitle.textContent = lv.name;
        const completed = userProgress[levelId];
        const currentLvl = getCurrentLevel(levelId);

        let cellsHTML = '';
        for (let i = 1; i <= TOTAL_LEVELS; i++) {
            let cellClass = '';
            let cellContent = i;
            if (i <= completed) {
                cellClass = 'cell-completed';
                cellContent = i;
            } else if (i === currentLvl) {
                cellClass = 'cell-current';
                cellContent = i;
            } else {
                cellClass = 'cell-locked';
                cellContent = '🔒';
            }
            cellsHTML += `
                <div class="level-cell ${cellClass}" data-level-num="${i}" data-cell-state="${i <= completed ? 'completed' : i === currentLvl ? 'current' : 'locked'}">
                    ${cellContent}
                </div>`;
        }
        levelGrid.innerHTML = cellsHTML;
        modalHint.textContent = currentLvl ?
            `点击关卡编号进入游戏 · 当前第 ${currentLvl} 关` :
            '全部通关！可重玩任意关卡';

        levelModalOverlay.classList.add('active');

        // 绑定关卡格子点击
        document.querySelectorAll('.level-cell').forEach(cell => {
            cell.addEventListener('click', function(e) {
                e.stopPropagation();
                const state = this.dataset.cellState;
                const lvlNum = parseInt(this.dataset.levelNum);
                if (state === 'locked') {
                    showToast(` 第${lvlNum}关尚未解锁`, '🔒');
                    return;
                }
                // 跳转到游戏页对应关卡
                sessionStorage.setItem('selectedLevel', lvlNum);
                window.location.href = getPageByLevelId(currentModalLevelId);
            });
        });
    }

    function closeLevelModal() {
        levelModalOverlay.classList.remove('active');
        currentModalLevelId = null;
    }

    levelModalOverlay.addEventListener('click', function(e) {
        if (e.target === levelModalOverlay) {
            closeLevelModal();
        }
    });
    modalClose.addEventListener('click', closeLevelModal);

    // ESC关闭弹窗
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            if (levelModalOverlay.classList.contains('active')) {
                closeLevelModal();
            }
            if (settingsOverlay.classList.contains('active')) {
                closeSettings();
            }
        }
    });

    // ============ 设置弹窗 ============
    function openSettings() {
        settingsOverlay.classList.add('active');
        resetConfirmPhase = false;
        confirmButtons.style.display = 'none';
        btnReset.style.display = '';
        updateToggleSwitches();
    }

    function closeSettings() {
        settingsOverlay.classList.remove('active');
        resetConfirmPhase = false;
        confirmButtons.style.display = 'none';
        btnReset.style.display = '';
    }

    function updateToggleSwitches() {
        if (sfxOn) toggleSfx.classList.add('on');
        else toggleSfx.classList.remove('on');
        if (bgmOn) toggleBgm.classList.add('on');
        else toggleBgm.classList.remove('on');
    }

    btnSettings.addEventListener('click', openSettings);
    settingsClose.addEventListener('click', closeSettings);
    settingsOverlay.addEventListener('click', function(e) {
        if (e.target === settingsOverlay) {
            closeSettings();
        }
    });

    toggleSfx.addEventListener('click', function() {
        sfxOn = !sfxOn;
        updateToggleSwitches();
        showToast(sfxOn ? '🔊 音效已开启' : '🔇 音效已关闭', sfxOn ? '🔊' : '🔇');
    });

    toggleBgm.addEventListener('click', function() {
        bgmOn = !bgmOn;
        updateToggleSwitches();
        showToast(bgmOn ? '🎵 背景音乐已开启' : '🔇 背景音乐已关闭', bgmOn ? '🎵' : '🔇');
    });

    btnReset.addEventListener('click', function() {
        if (!resetConfirmPhase) {
            resetConfirmPhase = true;
            btnReset.style.display = 'none';
            confirmButtons.style.display = 'flex';
            showToast('⚠️ 请再次确认重置操作', '⚠️');
        }
    });

    btnCancelReset.addEventListener('click', function() {
        resetConfirmPhase = false;
        confirmButtons.style.display = 'none';
        btnReset.style.display = '';
    });

    btnConfirmReset.addEventListener('click', function() {
        // 重置所有进度
        userProgress = { 1: 0, 2: 0, 3: 0, 4: 0 };
        resetConfirmPhase = false;
        confirmButtons.style.display = 'none';
        btnReset.style.display = '';
        renderLevelCards();
        closeSettings();
        showToast('🔄 所有进度已重置', '🔄');
    });

    // ============ 继续按钮 ============
    btnContinue.addEventListener('click', function() {
        // 找到优先级最高的未完成关卡
        let targetLevelId = null;
        let targetLevelNum = null;
        for (const lv of levelConfig) {
            if (isLevelUnlocked(lv.id)) {
                const current = getCurrentLevel(lv.id);
                if (current && userProgress[lv.id] < TOTAL_LEVELS) {
                    targetLevelId = lv.id;
                    targetLevelNum = current;
                    break;
                }
            }
        }
        if (targetLevelId && targetLevelNum) {
            const lvName = levelConfig.find(l => l.id === targetLevelId).name;
            showToast(`▶ 继续「${lvName}」第 ${targetLevelNum} 关`, '▶');
            // 实际项目中跳转到游戏界面
        } else {
            // 全部通关
            showToast('🎉 太厉害了！所有关卡已全部通关！', '🎉');
            // 可以进入第一个等级重玩
            const firstLv = levelConfig[0];
            showToast(`💡 可以重玩「${firstLv.name}」挑战完美通关`, '💡');
        }
    });

    // ============ 初始化 ============
    function init() {
        renderLevelCards();
        // 初始加载时给进度条一点延迟以触发动画
        setTimeout(() => {
            document.querySelectorAll('.progress-bar-inner').forEach(bar => {
                const currentWidth = bar.style.width;
                bar.style.width = '0%';
                setTimeout(() => {
                    bar.style.width = currentWidth;
                }, 100);
            });
        }, 400);
    }

    init();

    console.log('🦁 动物迷踪 - 首页原型已就绪');
    console.log('  🌱 草原新手：已通关6关，第7关可玩');
    console.log('  🌿 丛林探索：已通关2关，第3关可玩');
    console.log('  🍂 沼泽挑战：🔒 锁定中');
    console.log('  🔥 荒野大师：🔒 锁定中');
    console.log('  💡 点击等级卡片查看关卡选择器');
    console.log('  ⚙️ 点击齿轮进入设置');
    console.log('  ▶ 点击继续按钮快速进入');
})();
