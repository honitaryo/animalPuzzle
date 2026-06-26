const ANIMALS = {
    LION: '🦁',
    RHINO: '🦏',
    TIGER: '🐯',
    ELEPHANT: '🐘',
    ZEBRA: '🦓',
    GAZELLE: '🦌',
    EMPTY: ''
};

const ANIMAL_KEYS = ['LION', 'RHINO', 'TIGER', 'ELEPHANT', 'ZEBRA', 'GAZELLE'];

const CARD_SHAPES = {
    SHAPE_A: [
        { row: 0, col: 0 },
        { row: 0, col: 1 },
        { row: 1, col: 1 },
        { row: 1, col: 2 },
        { row: 2, col: 1 },
        { row: 2, col: 2 }
    ],
    SHAPE_B: [
        { row: 0, col: 0 },
        { row: 0, col: 2 },
        { row: 1, col: 0},
        { row: 1, col: 1 },
        { row: 1, col: 2 },
        { row: 2, col: 1 },
        { row: 2, col: 2 }
    ],
    SHAPE_C: [
        { row: 0, col: 0 },
        { row: 0, col: 1 },
        { row: 0, col: 2 },
        { row: 1, col: 0 },
        { row: 2, col: 0 },
        { row: 2, col: 1 },
        { row: 2, col: 2 }
    ],
    SHAPE_D: [
        { row: 0, col: 0 },
        { row: 0, col: 1 },
        { row: 0, col: 2 },
        { row: 1, col: 1 },
        { row: 2, col: 0 },
        { row: 2, col: 1 },
        { row: 2, col: 2 }
    ]
};

const CARDS = [
    { id: 0, name: 'SHAPE_A', shape: CARD_SHAPES.SHAPE_A, color: '#A13D3D' },
    { id: 1, name: 'SHAPE_B', shape: CARD_SHAPES.SHAPE_B, color: '#3A7D44' },
    { id: 2, name: 'SHAPE_C', shape: CARD_SHAPES.SHAPE_C, color: '#F0B93C' },
    { id: 3, name: 'SHAPE_D', shape: CARD_SHAPES.SHAPE_D, color: '#C4823E' }
];

const COMMON_BOARDS = [
    [
        ['ELEPHANT', 'EMPTY', 'LION'],
        ['ZEBRA', 'GAZELLE', 'ZEBRA'],
        ['RHINO', 'LION', 'ELEPHANT']
    ],
    [
        ['GAZELLE', 'EMPTY', 'LION'],
        ['EMPTY', 'ZEBRA', 'ELEPHANT'],
        ['LION', 'RHINO', 'GAZELLE']
    ],
    [
        ['RHINO', 'ELEPHANT', 'ZEBRA'],
        ['GAZELLE', 'EMPTY', 'GAZELLE'],
        ['LION', 'EMPTY', 'RHINO']
    ],
    [
        ['EMPTY', 'EMPTY', 'EMPTY'],
        ['EMPTY', 'RHINO', 'LION'],
        ['GAZELLE', 'ELEPHANT', 'ZEBRA']
    ]
];

const LEVELS = [
    {
        level: 1,
        boards: COMMON_BOARDS,
        target: { ELEPHANT: 5 },
        hint: '保留5只大象'
    },
    {
        level: 2,
        boards: COMMON_BOARDS,
        target: { GAZELLE: 5 },
        hint: '保留5只羚羊'
    },
    {
        level: 3,
        boards: COMMON_BOARDS,
        target: { LION: 4 },
        hint: '保留4只狮子'
    },
    {
        level: 4,
        boards: COMMON_BOARDS,
        target: { RHINO: 3, ZEBRA: 4 },
        hint: '保留3只犀牛和4只斑马'
    },
    {
        level: 5,
        boards: COMMON_BOARDS,
        target: { GAZELLE: 6, LION: 1 },
        hint: '保留6只羚羊和1只狮子'
    },
    {
        level: 6,
        boards: COMMON_BOARDS,
        target: { LION: 3, RHINO: 3 },
        hint: '保留3只狮子、3只犀牛'
    },
    {
        level: 7,
        boards: COMMON_BOARDS,
        target: { RHINO: 4, ELEPHANT: 3 },
        hint: '保留4只犀牛和3只大象'
    },
    {
        level: 8,
        boards: COMMON_BOARDS,
        target: { LION: 3, ZEBRA: 1 },
        hint: '保留3只狮子和1只斑马'
    },
    {
        level: 9,
        boards: COMMON_BOARDS,
        target: { LION: 4, ELEPHANT: 3 },
        hint: '保留4只狮子、3只大象'
    },
    {
        level: 10,
        boards: COMMON_BOARDS,
        target: { RHINO: 3, GAZELLE: 2 },
        hint: '保留3只犀牛和2只羚羊'
    },
    {
        level: 11,
        boards: COMMON_BOARDS,
        target: { LION: 1, GAZELLE: 2 },
        hint: '保留1只狮子和2只羚羊'
    },
    {
        level: 12,
        boards: COMMON_BOARDS,
        target: { LION: 4, GAZELLE: 3 },
        hint: '保留4只狮子和3只羚羊'
    },
    {
        level: 13,
        boards: COMMON_BOARDS,
        target: { ELEPHANT: 1, GAZELLE: 3 },
        hint: '保留1只大象和3只羚羊'
    },
    {
        level: 14,
        boards: COMMON_BOARDS,
        target: { LION: 2, ELEPHANT: 2 },
        hint: '保留2只狮子和2只大象'
    },
    {
        level: 15,
        boards: COMMON_BOARDS,
        target: { RHINO: 5, ELEPHANT: 2 },
        hint: '保留5只犀牛和2只大象'
    },
    {
        level: 16,
        boards: COMMON_BOARDS,
        target: { RHINO: 1, GAZELLE: 1, ZEBRA: 2 },
        hint: '保留1只犀牛、1只羚羊和2只斑马'
    },
    {
        level: 17,
        boards: COMMON_BOARDS,
        target: { RHINO: 2, GAZELLE: 2, LION: 3, ELEPHANT: 2  },
        hint: '保留2只犀牛、2只羚羊、3只狮子和2只大象'
    },
    {
        level: 18,
        boards: COMMON_BOARDS,
        target: { RHINO: 1, GAZELLE: 1, ELEPHANT: 1  },
        hint: '保留1只犀牛、1只羚羊和1只大象'
    },
    {
        level: 19,
        boards: COMMON_BOARDS,
        target: { ZEBRA: 5, ELEPHANT: 2 },
        hint: '保留5只斑马和2只大象'
    },
    {
        level: 20,
        boards: COMMON_BOARDS,
        target: { ZEBRA: 1, GAZELLE: 1, LION: 1 },
        hint: '保留1只斑马、1只羚羊和1只狮子'
    }
];

class Game {
    constructor() {
        this.currentLevel = 0;
        this.moves = 0;
        this.boardCards = [null, null, null, null];
        this.cardRotations = [0, 0, 0, 0];
        this.cardPositions = ['slot', 'slot', 'slot', 'slot'];
        this.draggedCard = null;
        this.dragOrigin = null;
        
        // 触摸拖拽相关
        this.touchDragging = false;
        this.touchDragElement = null;
        this.touchGhostElement = null;
        this.touchStartPos = { x: 0, y: 0 };
        this.longPressTimer = null;
        this.isLongPress = false;
        
        // 清理可能残留的ghost元素
        document.querySelectorAll('.touch-drag-ghost').forEach(ghost => ghost.remove());
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.showTutorial();
    }

    showTutorial() {
        const tutorialModal = document.getElementById('tutorialModal');
        const tutorialBtn = document.getElementById('tutorialBtn');

        // 读取关卡：优先从 sessionStorage 获取，其次从 URL 参数
        let levelParam = parseInt(sessionStorage.getItem('selectedLevel'));
        if (isNaN(levelParam)) {
            const params = new URLSearchParams(window.location.search);
            levelParam = parseInt(params.get('level'));
        }
        sessionStorage.removeItem('selectedLevel');
        const startLevel = (!isNaN(levelParam) && levelParam >= 1 && levelParam <= 20) ? levelParam - 1 : 0;

        const onTutorialClose = () => {
            tutorialModal.classList.remove('show');
            this.loadLevel(startLevel);
        };

        // 仅首次访问时显示教程
        if (!localStorage.getItem('tutorialShown')) {
            tutorialModal.classList.add('show');
            tutorialBtn.addEventListener('click', () => {
                localStorage.setItem('tutorialShown', '1');
                onTutorialClose();
            }, { once: true });
        } else {
            onTutorialClose();
        }
    }

    setupEventListeners() {
        // 页面可见性变化时清理残留的ghost
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                this.cleanupTouchDrag();
            }
        });

        document.getElementById('resetBtn').addEventListener('click', () => this.resetLevel());
        document.getElementById('hintBtn').addEventListener('click', () => this.showHint());
        document.getElementById('submitBtn').addEventListener('click', () => this.checkAnswer());
        document.getElementById('nextLevelBtn').addEventListener('click', () => this.nextLevel());

        // 返回首页
        document.getElementById('backBtn').addEventListener('click', () => {
            window.location.href = 'homePage.html';
        });
        
        const modalBtn = document.getElementById('modalBtn');
        modalBtn.addEventListener('click', () => {
            document.getElementById('modalOverlay').classList.remove('show');
        });

        const shapeHintCloseBtn = document.getElementById('shapeHintCloseBtn');
        shapeHintCloseBtn.addEventListener('click', () => {
            document.getElementById('shapeHintModal').classList.remove('show');
        });

        this.setupDragAndDrop();
        this.setupTouchDrag();
    }

    setupTouchDrag() {
        // 清理旧的interval
        if (this.touchDragInterval) {
            clearInterval(this.touchDragInterval);
        }

        // 检测是否为触摸设备
        const isTouchDevice = ('ontouchstart' in window) || 
                              (navigator.maxTouchPoints > 0) || 
                              (navigator.msMaxTouchPoints > 0);

        // 非触摸设备不启用 touch 拖拽
        if (!isTouchDevice) {
            return;
        }

        // 监听所有可能的拖拽元素
        const addTouchListeners = () => {
            // 卡片槽中的卡片
            document.querySelectorAll('.slot-card').forEach(card => {
                this.addTouchListenersToElement(card, 'slot', parseInt(card.dataset.cardId));
            });

            // 棋盘上的遮板
            document.querySelectorAll('.card-shape').forEach(shape => {
                const card = parseInt(shape.dataset.cardId);
                let boardIndex = null;
                const overlay = shape.closest('.card-overlay');
                if (overlay) {
                    const overlayId = overlay.id;
                    boardIndex = parseInt(overlayId.replace('cardOverlay', ''));
                }
                this.addTouchListenersToElement(shape, 'cell', card, boardIndex);
            });
        };

        // 初始添加
        addTouchListeners();

        // 定期检查并清理可能残留的ghost元素
        this.touchDragInterval = setInterval(() => {
            // 只在非拖拽状态下清理ghost
            this.safeCleanupGhost();

            // 重新添加可能缺失的触摸监听器
            document.querySelectorAll('.slot-card, .card-shape').forEach(el => {
                if (!el.dataset.touchListenersAttached) {
                    const cardId = parseInt(el.dataset.cardId);
                    let boardIndex = null;
                    let origin = 'slot';

                    if (el.classList.contains('card-shape')) {
                        origin = 'cell';
                        const overlay = el.closest('.card-overlay');
                        if (overlay) {
                            const overlayId = overlay.id;
                            boardIndex = parseInt(overlayId.replace('cardOverlay', ''));
                        }
                    }

                    this.addTouchListenersToElement(el, origin, cardId, boardIndex);
                }
            });
        }, 1000);
    }

    addTouchListenersToElement(element, origin, cardId, cellIndex = null) {
        // 如果已经有监听器，先移除旧的
        if (element.dataset.touchListenersAttached) {
            return;
        }
        
        let startTimeout = null;
        let startPos = { x: 0, y: 0 };
        let isDragging = false;
        let touchStartTime = 0;

        // 阻止右键菜单
        element.addEventListener('contextmenu', (e) => {
            e.preventDefault();
            return false;
        });

        const handleTouchStart = (e) => {
            const touch = e.touches[0];
            startPos = { x: touch.clientX, y: touch.clientY };
            this.touchStartPos = { ...startPos };
            touchStartTime = Date.now();

            // 长按计时器 (200ms 后开始拖拽)
            startTimeout = setTimeout(() => {
                isDragging = true;
                this.startTouchDrag(element, origin, cardId, cellIndex, touch);
            }, 500);

            e.preventDefault();
        };

        const handleTouchMove = (e) => {
            const touch = e.touches[0];
            const dx = Math.abs(touch.clientX - startPos.x);
            const dy = Math.abs(touch.clientY - startPos.y);

            // 移动超过10px，立即开始拖拽
            if ((dx > 10 || dy > 10) && !isDragging) {
                clearTimeout(startTimeout);
                isDragging = true;
                this.startTouchDrag(element, origin, cardId, cellIndex, touch);
            }

            if (isDragging) {
                e.preventDefault();
                this.moveTouchDrag(touch);
            }
        };

        const handleTouchEnd = (e) => {
            clearTimeout(startTimeout);
            
            if (isDragging) {
                e.preventDefault();
                e.stopPropagation();
                let touch = null;
                if (e.changedTouches && e.changedTouches.length > 0) {
                    touch = e.changedTouches[0];
                } else if (this.lastTouchPos) {
                    touch = { clientX: this.lastTouchPos.x, clientY: this.lastTouchPos.y };
                }
                this.endTouchDrag(touch);
                isDragging = false;
            } else {
                // 10ms 内按下抬起 → 点击（旋转卡片）
                const elapsed = Date.now() - touchStartTime;
                const dx = Math.abs(this.touchStartPos.x - (e.changedTouches[0]?.clientX || this.touchStartPos.x));
                const dy = Math.abs(this.touchStartPos.y - (e.changedTouches[0]?.clientY || this.touchStartPos.y));
                if (elapsed < 10 && dx < 10 && dy < 10) {
                    e.preventDefault();
                    this.rotateCard(cardId);
                }
            }
        };

        const handleTouchCancel = (e) => {
            clearTimeout(startTimeout);
            if (isDragging) {
                this.forceCleanupGhost();
                isDragging = false;
            }
        };

        element.addEventListener('touchstart', handleTouchStart, { passive: false });
        element.addEventListener('touchmove', handleTouchMove, { passive: false });
        element.addEventListener('touchend', handleTouchEnd, { passive: false });
        element.addEventListener('touchcancel', handleTouchCancel, { passive: false });
        
        // 标记为已添加监听器
        element.dataset.touchListenersAttached = 'true';
    }

    startTouchDrag(element, origin, cardId, cellIndex, touch) {
        this.touchDragging = true;
        this.draggedCard = cardId;
        this.dragOrigin = { type: origin, index: cellIndex };

        // 清理可能存在的旧ghost元素
        if (this.touchGhostElement) {
            this.touchGhostElement.remove();
            this.touchGhostElement = null;
        }

        // 恢复可能残留的原始元素透明度
        if (this.touchDragElement) {
            this.touchDragElement.style.opacity = '';
        }

        // 创建 ghost 元素
        const ghost = document.createElement('div');
        ghost.className = 'touch-drag-ghost';
        
        const card = CARDS[cardId];
        const rotatedShape = this.rotateShape(card.shape, this.cardRotations[cardId]);
        
        for (let row = 0; row < 3; row++) {
            for (let col = 0; col < 3; col++) {
                const cell = document.createElement('div');
                cell.className = 'ghost-cell';
                
                const isPartOfShape = rotatedShape.some(pos => pos.row === row && pos.col === col);
                if (isPartOfShape) {
                    cell.style.background = card.color;
                } else {
                    cell.style.background = 'transparent';
                }
                
                ghost.appendChild(cell);
            }
        }

        // 设置 ghost 位置
        const rect = element.getBoundingClientRect();
        const ghostSize = Math.min(rect.width, rect.height);
        
        ghost.style.width = `${ghostSize}px`;
        ghost.style.height = `${ghostSize}px`;
        ghost.style.left = `${touch.clientX - ghostSize / 2}px`;
        ghost.style.top = `${touch.clientY - ghostSize / 2}px`;
        
        document.body.appendChild(ghost);
        this.touchGhostElement = ghost;

        // 隐藏原始元素
        if (origin === 'cell') {
            // 棋盘上的遮板：设置整个遮板的所有小格为半透明
            const overlay = element.closest('.card-overlay');
            if (overlay) {
                overlay.querySelectorAll('.card-shape').forEach(s => {
                    s.style.opacity = '0.3';
                });
            }
        } else {
            // 卡片库中的卡片：只设置单个元素
            element.style.opacity = '0.3';
        }
        this.touchDragElement = element;

        // 添加放置目标的高亮
        this.highlightDropTargets(true);
    }

    moveTouchDrag(touch) {
        if (!this.touchGhostElement) return;

        const ghostSize = this.touchGhostElement.offsetWidth;
        this.touchGhostElement.style.left = `${touch.clientX - ghostSize / 2}px`;
        this.touchGhostElement.style.top = `${touch.clientY - ghostSize / 2}px`;

        // 记录最后已知的触摸位置（用于 touchend 时可能没有坐标的情况）
        this.lastTouchPos = { x: touch.clientX, y: touch.clientY };

        // 检测当前悬停的目标
        this.updateDropTargetHighlight(touch.clientX, touch.clientY);
    }

    endTouchDrag(touch) {
        if (!this.touchDragging) return;

        // 兼容 Edge 移动端：touchend 时可能没有 clientX/Y
        let clientX, clientY;
        if (touch && (touch.clientX !== undefined || touch.clientX === 0)) {
            clientX = touch.clientX;
            clientY = touch.clientY;
        } else if (this.lastTouchPos) {
            clientX = this.lastTouchPos.x;
            clientY = this.lastTouchPos.y;
        } else {
            clientX = 0;
            clientY = 0;
        }

        // 找到放置目标
        const target = this.getDropTargetAt(clientX, clientY);

        // 恢复原始元素
        if (this.touchDragElement) {
            const origin = this.dragOrigin?.type;
            if (origin === 'cell') {
                const overlay = this.touchDragElement.closest('.card-overlay');
                if (overlay) {
                    overlay.querySelectorAll('.card-shape').forEach(s => {
                        s.style.opacity = '';
                    });
                }
            } else {
                this.touchDragElement.style.opacity = '';
            }
        }

        // 移除 ghost
        if (this.touchGhostElement) {
            this.touchGhostElement.remove();
            this.touchGhostElement = null;
        }

        // 移除目标高亮
        this.highlightDropTargets(false);

        // 阻止后续的 click 事件触发 rotateCard
        if (this.touchDragElement) {
            this.suppressClick(this.touchDragElement);
        }

        // 执行放置逻辑
        if (target) {
            this.handleTouchDrop(target.type, target.index);
        } else {
            // 清理可能残留的拖拽状态
            this.touchDragElement = null;
        }

        // 重置状态
        this.touchDragging = false;
        this.draggedCard = null;
        this.dragOrigin = null;
    }

    cleanupTouchDrag() {
        // 移除所有ghost元素
        document.querySelectorAll('.touch-drag-ghost').forEach(ghost => ghost.remove());

        // 恢复可能残留的原始元素透明度
        this.restoreDragElementOpacity();

        // 移除目标高亮
        this.highlightDropTargets(false);

        // 重置状态
        this.touchDragging = false;
        this.touchDragElement = null;
        this.touchGhostElement = null;
        this.draggedCard = null;
        this.dragOrigin = null;
    }

    // 阻止 touchend 后浏览器自动触发的 click 事件
    suppressClick(element) {
        if (!element) return;

        const handler = (e) => {
            e.stopPropagation();
            e.preventDefault();
            element.removeEventListener('click', handler, true);
        };

        // 使用 capture 阶段拦截
        element.addEventListener('click', handler, true);

        // 400ms 后清理
        setTimeout(() => {
            element.removeEventListener('click', handler, true);
        }, 400);
    }

    // 恢复拖拽元素的透明度
    restoreDragElementOpacity() {
        if (this.touchDragElement) {
            const origin = this.dragOrigin?.type;
            if (origin === 'cell') {
                // 棋盘上的遮板：恢复整个遮板的所有小格
                const overlay = this.touchDragElement.closest('.card-overlay');
                if (overlay) {
                    overlay.querySelectorAll('.card-shape').forEach(s => {
                        s.style.opacity = '';
                    });
                }
            } else {
                this.touchDragElement.style.opacity = '';
            }
        }
    }

    // 强制清理ghost元素，不依赖状态
    forceCleanupGhost() {
        document.querySelectorAll('.touch-drag-ghost').forEach(ghost => ghost.remove());
        this.restoreDragElementOpacity();
        this.touchDragElement = null;
        this.touchGhostElement = null;
        this.touchDragging = false;
        this.draggedCard = null;
        this.dragOrigin = null;
        this.highlightDropTargets(false);
    }

    // 安全清理ghost：只在非拖拽状态下清理
    safeCleanupGhost() {
        if (!this.touchDragging) {
            this.forceCleanupGhost();
        }
    }

    highlightDropTargets(show) {
        document.querySelectorAll('.card-slot').forEach(slot => {
            if (show) {
                slot.classList.add('drop-target-active');
            } else {
                slot.classList.remove('drop-target-active');
            }
        });

        document.querySelectorAll('.cell-container').forEach(container => {
            if (show) {
                container.classList.add('drop-target-active');
            } else {
                container.classList.remove('drop-target-active');
            }
        });
    }

    updateDropTargetHighlight(x, y) {
        const target = document.elementFromPoint(x, y);
        
        document.querySelectorAll('.drop-target-active').forEach(el => {
            el.classList.remove('drop-target-active');
        });

        if (target) {
            const slot = target.closest('.card-slot');
            const container = target.closest('.cell-container');
            
            if (slot) slot.classList.add('drop-target-active');
            if (container) container.classList.add('drop-target-active');
        }
    }

    getDropTargetAt(x, y) {
        // 临时隐藏 ghost 元素以避免影响元素检测
        const ghosts = document.querySelectorAll('.touch-drag-ghost');
        const originalDisplay = [];
        ghosts.forEach((g, i) => {
            originalDisplay[i] = g.style.display;
            g.style.display = 'none';
        });
        
        let target = null;
        try {
            // 先尝试使用 elementsFromPoint 获取所有元素
            const elements = document.elementsFromPoint(x, y);
            
            if (elements && elements.length > 0) {
                // 遍历所有元素找到第一个有效的放置目标
                for (const el of elements) {
                    const slot = el.closest('.card-slot');
                    if (slot && slot.dataset.slot !== undefined) {
                        target = { type: 'slot', index: parseInt(slot.dataset.slot) };
                        break;
                    }

                    const container = el.closest('.cell-container');
                    if (container && container.dataset.cell !== undefined) {
                        target = { type: 'cell', index: parseInt(container.dataset.cell) };
                        break;
                    }
                }
            }
            
            // 回退方案：使用 elementFromPoint
            if (!target) {
                const el = document.elementFromPoint(x, y);
                if (el) {
                    const slot = el.closest('.card-slot');
                    if (slot && slot.dataset.slot !== undefined) {
                        target = { type: 'slot', index: parseInt(slot.dataset.slot) };
                    } else {
                        const container = el.closest('.cell-container');
                        if (container && container.dataset.cell !== undefined) {
                            target = { type: 'cell', index: parseInt(container.dataset.cell) };
                        }
                    }
                }
            }
        } catch (e) {
            console.warn('getDropTargetAt error:', e);
        } finally {
            // 恢复 ghost 元素显示
            ghosts.forEach((g, i) => {
                g.style.display = originalDisplay[i] || '';
            });
        }

        return target;
    }

    handleTouchDrop(targetType, targetIndex) {
        if (this.draggedCard === null) return;

        const originType = this.dragOrigin.type;
        const originIndex = this.dragOrigin.index;

        if (originType === 'slot') {
            if (targetType === 'cell') {
                if (this.boardCards[targetIndex] === null) {
                    this.boardCards[targetIndex] = this.draggedCard;
                    this.cardPositions[this.draggedCard] = 'cell';
                    this.moves++;
                    this.updateUI();
                    this.renderCardSlots();
                    this.updateCardOverlay(targetIndex);
                }
            }
        } else {
            if (targetType === 'slot') {
                this.cardPositions[this.draggedCard] = 'slot';
                this.boardCards[originIndex] = null;
                this.moves++;
                this.updateUI();
                this.renderCardSlots();
                this.updateCardOverlay(originIndex);
            } else if (targetType === 'cell') {
                if (targetIndex !== originIndex) {
                    if (this.boardCards[targetIndex] === null) {
                        this.boardCards[targetIndex] = this.draggedCard;
                        this.boardCards[originIndex] = null;
                        this.moves++;
                        this.updateUI();
                        this.updateCardOverlay(targetIndex);
                        this.updateCardOverlay(originIndex);
                    }
                }
            }
        }

        setTimeout(() => this.setupTouchDrag(), 50);
    }

    setupDragAndDrop() {
        const slots = document.querySelectorAll('.card-slot');
        const containers = document.querySelectorAll('.cell-container');

        slots.forEach(slot => {
            slot.addEventListener('dragover', (e) => this.handleDragOver(e, 'slot', parseInt(slot.dataset.slot)));
            slot.addEventListener('drop', (e) => this.handleDrop(e, 'slot', parseInt(slot.dataset.slot)));
        });

        containers.forEach(container => {
            const cellIndex = parseInt(container.dataset.cell);
            container.addEventListener('dragover', (e) => this.handleDragOver(e, 'cell', cellIndex));
            container.addEventListener('drop', (e) => this.handleDrop(e, 'cell', cellIndex));
        });
    }

    loadLevel(levelIndex) {
        if (levelIndex >= LEVELS.length) {
            this.showModal('🏆', '恭喜通关！', '你已经完成了所有关卡！');
            return;
        }

        this.currentLevel = levelIndex;
        this.moves = 0;
        this.boardCards = [null, null, null, null];
        this.cardRotations = [0, 0, 0, 0];
        this.cardPositions = ['slot', 'slot', 'slot', 'slot'];

        this.updateUI();
        this.renderBoards();
        this.renderCardSlots();
        this.renderTargets();
    }

    updateUI() {
        document.querySelector('.level-number').textContent = this.currentLevel + 1;
        document.getElementById('nextLevelBtn').style.display = 'none';
        document.getElementById('submitBtn').style.display = 'inline-block';
    }

    renderBoards() {
        const level = LEVELS[this.currentLevel];
        
        level.boards.forEach((board, boardIndex) => {
            const gridElement = document.getElementById(`grid${boardIndex}`);
            gridElement.innerHTML = '';

            board.forEach((row, rowIndex) => {
                row.forEach((animal, colIndex) => {
                    const cell = document.createElement('div');
                    cell.className = 'small-cell';
                    cell.dataset.row = rowIndex;
                    cell.dataset.col = colIndex;
                    cell.textContent = animal !== 'EMPTY' ? ANIMALS[animal] : '';
                    gridElement.appendChild(cell);
                });
            });

            this.updateCardOverlay(boardIndex);
        });
    }

    renderCardSlots() {
        // 渲染前清理可能残留的ghost
        this.forceCleanupGhost();
        
        CARDS.forEach((card, cardIndex) => {
            const slot = document.getElementById(`slot${cardIndex}`);
            slot.innerHTML = '';
            
            if (this.cardPositions[cardIndex] === 'slot') {
                slot.classList.add('has-card');
                
                const cardElement = document.createElement('div');
                cardElement.className = 'slot-card';
                cardElement.draggable = true;
                cardElement.dataset.cardId = cardIndex;
                
                cardElement.addEventListener('dragstart', (e) => this.handleDragStart(e, cardIndex, 'slot'));
                cardElement.addEventListener('dragend', () => this.handleDragEnd());
                cardElement.addEventListener('click', () => this.rotateCard(cardIndex));

                const rotatedShape = this.rotateShape(card.shape, this.cardRotations[cardIndex]);

                for (let row = 0; row < 3; row++) {
                    for (let col = 0; col < 3; col++) {
                        const cell = document.createElement('div');
                        
                        const isPartOfShape = rotatedShape.some(pos => pos.row === row && pos.col === col);
                        
                        if (isPartOfShape) {
                            const shapePart = document.createElement('div');
                            shapePart.className = 'slot-card-shape';
                            shapePart.style.background = card.color;
                            cell.appendChild(shapePart);
                        }
                        
                        cardElement.appendChild(cell);
                    }
                }
                
                slot.appendChild(cardElement);
            } else {
                slot.classList.remove('has-card');
            }
        });
    }

    renderTargets() {
        const targetList = document.getElementById('targetList');
        targetList.innerHTML = '';
        
        const target = LEVELS[this.currentLevel].target;
        
        Object.entries(target).forEach(([animal, count]) => {
            const item = document.createElement('div');
            item.className = 'target-item';
            item.dataset.animal = animal;
            item.innerHTML = `
                <span>${ANIMALS[animal]}</span>
                <span class="target-count">×${count}</span>
            `;
            targetList.appendChild(item);
        });
    }

    updateCardOverlay(boardIndex) {
        // 更新遮板前清理可能残留的ghost
        this.forceCleanupGhost();
        
        const overlay = document.getElementById(`cardOverlay${boardIndex}`);
        const card = this.boardCards[boardIndex];
        
        overlay.innerHTML = '';
        
        if (card !== null) {
            const rotatedShape = this.rotateShape(CARDS[card].shape, this.cardRotations[card]);
            
            rotatedShape.forEach(pos => {
                const shape = document.createElement('div');
                shape.className = 'card-shape';
                shape.draggable = true;
                shape.dataset.cardId = card;
                shape.style.gridRow = pos.row + 1;
                shape.style.gridColumn = pos.col + 1;
                shape.style.background = CARDS[card].color;
                
                shape.addEventListener('click', () => this.rotateCard(card));
                shape.addEventListener('dragstart', (e) => this.handleDragStart(e, card, 'cell', boardIndex));
                shape.addEventListener('dragend', () => this.handleDragEnd());
                
                overlay.appendChild(shape);
            });
        }
        
        this.updateVisibility(boardIndex);
    }

    updateVisibility(boardIndex) {
        const grid = document.getElementById(`grid${boardIndex}`);
        const cells = grid.querySelectorAll('.small-cell');
        const card = this.boardCards[boardIndex];
        
        cells.forEach(cell => {
            const row = parseInt(cell.dataset.row);
            const col = parseInt(cell.dataset.col);
            
            if (card !== null) {
                const rotatedShape = this.rotateShape(CARDS[card].shape, this.cardRotations[card]);
                const isHidden = rotatedShape.some(pos => pos.row === row && pos.col === col);
                
                if (isHidden) {
                    cell.classList.remove('visible');
                    cell.classList.add('hidden');
                } else {
                    cell.classList.remove('hidden');
                    cell.classList.add('visible');
                }
            } else {
                cell.classList.remove('hidden', 'visible');
            }
        });
    }

    rotateShape(shape, rotations) {
        return shape.map(pos => {
            let { row, col } = pos;
            for (let i = 0; i < rotations; i++) {
                const newRow = col;
                const newCol = 2 - row;
                row = newRow;
                col = newCol;
            }
            return { row, col };
        });
    }

    handleDragStart(e, cardId, origin, cellIndex = null) {
        this.draggedCard = cardId;
        this.dragOrigin = { type: origin, index: cellIndex };
        
        e.dataTransfer.effectAllowed = 'move';
        
        if (origin === 'cell') {
            e.target.classList.add('dragging');
        }
    }

    handleDragOver(e, targetType, targetIndex) {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
        
        if (targetType === 'slot') {
            e.target.classList.add('drag-over');
        }
    }

    handleDrop(e, targetType, targetIndex) {
        e.preventDefault();
        
        if (targetType === 'slot') {
            e.target.classList.remove('drag-over');
        }
        
        if (this.draggedCard === null) return;
        
        const originType = this.dragOrigin.type;
        const originIndex = this.dragOrigin.index;
        
        if (originType === 'slot') {
            if (targetType === 'cell') {
                if (this.boardCards[targetIndex] === null) {
                    this.boardCards[targetIndex] = this.draggedCard;
                    this.cardPositions[this.draggedCard] = 'cell';
                    this.moves++;
                    this.updateUI();
                    this.renderCardSlots();
                    this.updateCardOverlay(targetIndex);
                }
            }
        } else {
            if (targetType === 'slot') {
                this.cardPositions[this.draggedCard] = 'slot';
                this.boardCards[originIndex] = null;
                this.moves++;
                this.updateUI();
                this.renderCardSlots();
                this.updateCardOverlay(originIndex);
            } else if (targetType === 'cell') {
                if (targetIndex !== originIndex) {
                    if (this.boardCards[targetIndex] === null) {
                        this.boardCards[targetIndex] = this.draggedCard;
                        this.boardCards[originIndex] = null;
                        this.moves++;
                        this.updateUI();
                        this.updateCardOverlay(targetIndex);
                        this.updateCardOverlay(originIndex);
                    }
                }
            }
        }
        
        this.draggedCard = null;
        this.dragOrigin = null;
    }

    handleDragEnd() {
        document.querySelectorAll('.card-shape').forEach(el => el.classList.remove('dragging'));
        document.querySelectorAll('.card-slot').forEach(el => el.classList.remove('drag-over'));
    }

    rotateCard(cardId) {
        this.cardRotations[cardId] = (this.cardRotations[cardId] + 1) % 4;
        this.moves++;
        this.updateUI();
        
        const boardIndex = this.boardCards.indexOf(cardId);
        if (boardIndex !== -1) {
            this.updateCardOverlay(boardIndex);
        } else {
            this.renderCardSlots();
        }
    }

    checkAnswer() {
        const visibleAnimals = this.countVisibleAnimals();
        const target = LEVELS[this.currentLevel].target;
        
        let isCorrect = true;
        const allAnimals = new Set([...Object.keys(target), ...Object.keys(visibleAnimals)]);
        
        allAnimals.forEach(animal => {
            if ((visibleAnimals[animal] || 0) !== (target[animal] || 0)) {
                isCorrect = false;
            }
        });
        
        if (isCorrect) {
            this.showModal('🎉', '恭喜过关！', `用了 ${this.moves} 步完成！`);
            document.getElementById('nextLevelBtn').style.display = 'inline-block';
            document.getElementById('submitBtn').style.display = 'none';
        } else {
            this.showModal('😢', '不匹配', '可见的动物数量与目标不一致，请重试！');
            this.highlightDifferences(visibleAnimals, target);
        }
    }

    countVisibleAnimals() {
        const counts = {};
        const level = LEVELS[this.currentLevel];
        
        level.boards.forEach((board, boardIndex) => {
            const card = this.boardCards[boardIndex];
            
            board.forEach((row, rowIndex) => {
                row.forEach((animal, colIndex) => {
                    if (animal === 'EMPTY') return;
                    
                    if (card === null) {
                        counts[animal] = (counts[animal] || 0) + 1;
                    } else {
                        const rotatedShape = this.rotateShape(CARDS[card].shape, this.cardRotations[card]);
                        const isHidden = rotatedShape.some(pos => pos.row === rowIndex && pos.col === colIndex);
                        
                        if (!isHidden) {
                            counts[animal] = (counts[animal] || 0) + 1;
                        }
                    }
                });
            });
        });
        
        return counts;
    }

    highlightDifferences(visible, target) {
        const targetItems = document.querySelectorAll('.target-item');
        
        targetItems.forEach(item => {
            const animal = item.dataset.animal;
            const visibleCount = visible[animal] || 0;
            const targetCount = target[animal] || 0;
            
            if (visibleCount !== targetCount) {
                item.classList.add('difference-highlight');
                setTimeout(() => item.classList.remove('difference-highlight'), 2000);
            }
        });
    }

    showModal(icon, title, message) {
        const modal = document.getElementById('modalOverlay');
        document.getElementById('modalIcon').textContent = icon;
        document.getElementById('modalTitle').textContent = title;
        document.getElementById('modalMessage').textContent = message;
        modal.classList.add('show');
    }

    showHint() {
        const hint = LEVELS[this.currentLevel].hint;
        if (this.currentLevel <= 20) {
            this.showShapeHintModal(this.currentLevel);
        }
    }

    showShapeHintModal(level) {
        const shapeHintGrid = document.getElementById('shapeHintGrid');
        shapeHintGrid.innerHTML = '';

        const shapeInfoList = {
            0: [
                { name: 'SHAPE_A', rotations: 1, label: '顺时针旋转 90 度' },
                { name: 'SHAPE_B', rotations: 2, label: '顺时针旋转 180 度' },
                { name: 'SHAPE_C', rotations: 3, label: '顺时针旋转 270 度' },
                { name: 'SHAPE_D', rotations: 0, label: '不旋转' }
            ],
            1: [
                { name: 'SHAPE_A', rotations: 0, label: '不旋转' },
                { name: 'SHAPE_B', rotations: 3, label: '顺时针旋转 270 度' },
                { name: 'SHAPE_C', rotations: 3, label: '顺时针旋转 270 度' },
                { name: 'SHAPE_D', rotations: 0, label: '不旋转' }
            ],
            2: [
                { name: 'SHAPE_A', rotations: 0, label: '不旋转' },
                { name: 'SHAPE_B', rotations: 1, label: '顺时针旋转 90 度' },
                { name: 'SHAPE_C', rotations: 1, label: '顺时针旋转 90 度' },
                { name: 'SHAPE_D', rotations: 1, label: '顺时针旋转 90 度' }
            ],
            3: [
                { name: 'SHAPE_A', rotations: 3, label: '顺时针旋转 270 度' },
                { name: 'SHAPE_B', rotations: 3, label: '顺时针旋转 270 度' },
                { name: 'SHAPE_C', rotations: 1, label: '顺时针旋转 90 度' }
            ],
            4: [
                { name: 'SHAPE_B', rotations: 0, label: '不旋转' },
                { name: 'SHAPE_C', rotations: 1, label: '顺时针旋转 90 度' },
                { name: 'SHAPE_D', rotations: 0, label: '不旋转' }
            ],
            // Level 6: 保留3只狮子、3只犀牛
            5: [
                { name: 'SHAPE_D', rotations: 1, label: '顺时针旋转 90 度' },
                { name: 'SHAPE_B', rotations: 0, label: '不旋转' },
                { name: 'SHAPE_A', rotations: 3, label: '顺时针旋转 270 度' },
                { name: 'SHAPE_C', rotations: 0, label: '不旋转' }
            ],
            // Level 7: 保留4只犀牛和3只大象
            6: [
                { name: 'SHAPE_B', rotations: 0, label: '不旋转' },
                { name: 'SHAPE_D', rotations: 0, label: '不旋转' },
                { name: 'SHAPE_A', rotations: 1, label: '顺时针旋转 90 度' },
                { name: 'SHAPE_C', rotations: 1, label: '顺时针旋转 90 度' }
            ],
            // Level 8: 保留3只狮子和1只斑马
            7: [
                { name: 'SHAPE_D', rotations: 1, label: '顺时针旋转 90 度' },
                { name: 'SHAPE_A', rotations: 0, label: '不旋转' },
                { name: 'SHAPE_C', rotations: 1, label: '顺时针旋转 90 度' },
                { name: 'SHAPE_B', rotations: 3, label: '顺时针旋转 270 度' }
            ],
            // Level 9: 保留4只狮子、3只大象
            8: [
                { name: 'SHAPE_B', rotations: 2, label: '顺时针旋转 180 度' },
                { name: 'SHAPE_A', rotations: 2, label: '顺时针旋转 180 度' },
                { name: 'SHAPE_C', rotations: 3, label: '顺时针旋转 270 度' },
                { name: 'SHAPE_D', rotations: 1, label: '顺时针旋转 90 度' }
            ],
            // Level 10: 保留3只犀牛、2只羚羊
            9: [
                { name: 'SHAPE_C', rotations: 3, label: '顺时针旋转 270 度' },
                { name: 'SHAPE_D', rotations: 1, label: '顺时针旋转 90 度' },
                { name: 'SHAPE_A', rotations: 3, label: '顺时针旋转 270 度' },
                { name: 'SHAPE_B', rotations: 0, label: '不旋转' }
            ],
            // Level 11: 保留1只狮子和2只羚羊
            10: [
                { name: 'SHAPE_A', rotations: 0, label: '不旋转' },
                { name: 'SHAPE_B', rotations: 3, label: '顺时针旋转 270 度' },
                { name: 'SHAPE_C', rotations: 1, label: '顺时针旋转 90 度' },
                { name: 'SHAPE_D', rotations: 1, label: '顺时针旋转 90 度' }
            ],
            // Level 12: 保留4只狮子和3只羚羊
            11: [
                { name: 'SHAPE_A', rotations: 0, label: '不旋转' },
                { name: 'SHAPE_B', rotations: 1, label: '顺时针旋转 90 度' },
                { name: 'SHAPE_C', rotations: 1, label: '顺时针旋转 90 度' },
                { name: 'SHAPE_D', rotations: 0, label: '不旋转' }
            ],
            // Level 13: 保留1只大象和3只羚羊
            12: [
                { name: 'SHAPE_A', rotations: 0, label: '不旋转' },
                { name: 'SHAPE_B', rotations: 3, label: '顺时针旋转 270 度' },
                { name: 'SHAPE_C', rotations: 3, label: '顺时针旋转 270 度' },
                { name: 'SHAPE_D', rotations: 1, label: '顺时针旋转 90 度' }
            ],
            // Level 14: 保留2只狮子和2只大象
            13: [
                { name: 'SHAPE_A', rotations: 1, label: '顺时针旋转 90 度' },
                { name: 'SHAPE_B', rotations: 0, label: '不旋转' },
                { name: 'SHAPE_C', rotations: 1, label: '顺时针旋转 90 度' },
                { name: 'SHAPE_D', rotations: 0, label: '不旋转' }
            ],
            // Level 15: 保留5只犀牛和2只大象
            14: [
                { name: 'SHAPE_A', rotations: 1, label: '顺时针旋转 90 度' },
                { name: 'SHAPE_B', rotations: 0, label: '不旋转' },
                { name: 'SHAPE_C', rotations: 1, label: '顺时针旋转 90 度' },
                { name: 'SHAPE_D', rotations: 1, label: '顺时针旋转 90 度' }
            ],
            // Level 16: 保留1只犀牛、1只羚羊和2只斑马
            15: [
                { name: 'SHAPE_A', rotations: 1, label: '顺时针旋转 90 度' },
                { name: 'SHAPE_B', rotations: 2, label: '顺时针旋转 180 度' },
                { name: 'SHAPE_C', rotations: 3, label: '顺时针旋转 270 度' },
                { name: 'SHAPE_D', rotations: 1, label: '顺时针旋转 90 度' }
            ],
            // Level 17: 保留2只犀牛、2只羚羊、3只狮子和2只大象
            16: [
                { name: 'SHAPE_A', rotations: 3, label: '顺时针旋转 270 度' },
                { name: 'SHAPE_B', rotations: 2, label: '顺时针旋转 180 度' },
                { name: 'SHAPE_C', rotations: 0, label: '不旋转' },
                { name: 'SHAPE_D', rotations: 0, label: '不旋转' }
            ],
            // Level 18: 保留1只犀牛、1只羚羊和1只大象
            17: [
                { name: 'SHAPE_A', rotations: 0, label: '不旋转' },
                { name: 'SHAPE_B', rotations: 0, label: '不旋转' },
                { name: 'SHAPE_C', rotations: 1, label: '顺时针旋转 90 度' },
                { name: 'SHAPE_D', rotations: 0, label: '不旋转' }
            ],
            // Level 19: 保留5只斑马和2只大象
            18: [
                { name: 'SHAPE_A', rotations: 3, label: '顺时针旋转 270 度' },
                { name: 'SHAPE_B', rotations: 2, label: '顺时针旋转 180 度' },
                { name: 'SHAPE_C', rotations: 0, label: '不旋转' },
                { name: 'SHAPE_D', rotations: 0, label: '不旋转' }
            ],
            // Level 20: 保留1只斑马、1只羚羊和1只狮子
            19: [
                { name: 'SHAPE_A', rotations: 1, label: '顺时针旋转 90 度' },
                { name: 'SHAPE_B', rotations: 3, label: '顺时针旋转 270 度' },
                { name: 'SHAPE_C', rotations: 1, label: '顺时针旋转 90 度' },
                { name: 'SHAPE_D', rotations: 1, label: '顺时针旋转 90 度' }
            ]
        };

        const shapeInfo = shapeInfoList[level];

        // 按SHAPE_A、B、C、D顺序排序后显示
        const sortOrder = { 'SHAPE_A': 0, 'SHAPE_B': 1, 'SHAPE_C': 2, 'SHAPE_D': 3 };
        shapeInfo.sort((a, b) => sortOrder[a.name] - sortOrder[b.name]);

        shapeInfo.forEach((info) => {
            // 根据名称找到对应的卡片索引
            const cardIndex = CARDS.findIndex(card => card.name === info.name);
            const card = CARDS[cardIndex];
            const rotatedShape = this.rotateShape(card.shape, info.rotations);

            const item = document.createElement('div');
            item.className = 'shape-hint-item';

            const name = document.createElement('div');
            name.className = 'shape-hint-name';
            name.textContent = info.name;

            const rotation = document.createElement('div');
            rotation.className = 'shape-hint-rotation';
            rotation.textContent = info.label;

            const preview = document.createElement('div');
            preview.className = 'shape-hint-preview';

            for (let row = 0; row < 3; row++) {
                for (let col = 0; col < 3; col++) {
                    const cell = document.createElement('div');
                    cell.className = 'shape-hint-cell';

                    const isPartOfShape = rotatedShape.some(pos => pos.row === row && pos.col === col);
                    if (isPartOfShape) {
                        cell.classList.add('filled');
                        cell.style.background = card.color;
                    } else {
                        cell.style.background = 'transparent';
                    }

                    preview.appendChild(cell);
                }
            }

            item.appendChild(name);
            item.appendChild(rotation);
            item.appendChild(preview);
            shapeHintGrid.appendChild(item);
        });

        document.getElementById('shapeHintModal').classList.add('show');
    }

    resetLevel() {
        this.loadLevel(this.currentLevel);
    }

    nextLevel() {
        this.loadLevel(this.currentLevel + 1);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new Game();
});