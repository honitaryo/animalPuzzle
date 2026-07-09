const app = getApp();
const { 
  ANIMALS, 
  CARDS, 
  COMMON_BOARDS, 
  getLevelsData,
  getShapeHintsData,
  rotateShape,
  checkAnswer,
  countVisibleAnimals,
  generateEndlessLevel
} = require('../../utils/gameLogic.js');

Page({
  data: {
    currentLevel: 0,
    difficulty: 1,
    boardsData: [],
    targetAnimals: [],
    boardCards: [null, null, null, null],
    cardRotations: [0, 0, 0, 0],
    slotCardsData: [],
    selectedCard: null,
    selectedBoard: null,
    showModal: false,
    modalIcon: '',
    modalTitle: '',
    modalMessage: '',
    showHintModal: false,
    hintShapes: [],
    showTutorial: false,
    tutorialStep: 1,
    highlightRect: null,   // 当前高亮区坐标 {top,left,right,bottom,height,width}
    guidePanelPos: 'middle',  // 引导页位置 middle | top | bottom
    tutorialSteps: [
      {},
      {
        icon: '🎯',
        title: '认识目标',
        lines: [
          '顶部面板显示了本关需要',
          '保留下来的动物种类和数量',
          '请记住它们的样子'
        ]
      },
      {
        icon: '🃏',
        title: '使用卡片',
        lines: [
          '👆 点击卡片：顺时针旋转 90°',
          '👆 拖拽卡片：放到棋盘遮住动物',
          '↩️ 拖回卡槽：取回已放置的卡片',
          '🔄 4 张卡片需全部用上'
        ]
      },
      {
        icon: '✅',
        title: '提交答案',
        lines: [
          '所有 4 个棋盘都放上卡片后',
          '可见动物与目标完全一致时',
          '点击"提交答案"即可过关！'
        ]
      }
    ],
    showToast: false,
    toastIcon: '',
    toastMsg: '',
    showNextBtn: false,
    showHomeBtn: false,
    showAgainBtn: false,
    canSubmit: false,
    moves: 0,
    isDragging: false,
    draggedCardId: null,
    dragOrigin: null,
    dragGhostX: 0,
    dragGhostY: 0,
    dragGhostSize: 100,
    dragCardColor: '',
    dragCardRotation: 0,
    dragShapeCells: [],
    touchStartTime: 0,
    touchStartPos: { x: 0, y: 0 },
    touchDragThreshold: 10,
    touchStartTimeThreshold: 100,
    showCountdown: false,
    countdownLevel: 1,
    countdownNumber: 3,
    // 无尽模式
    isEndless: false,
    endlessBoards: [],
    endlessTarget: {},
    endlessSolution: null,
    endlessHintData: []
  },

  onLoad(options) {
    const difficulty = options.difficulty !== undefined ? parseInt(options.difficulty) : 1;
    const level = parseInt(options.level) || 1;

    if (difficulty === 0) {
      // 无尽模式
      const endlessData = generateEndlessLevel();
      this.setData({
        difficulty: 0,
        isEndless: true,
        endlessBoards: endlessData.boards,
        endlessTarget: endlessData.target,
        endlessSolution: endlessData.solution,
        endlessHintData: endlessData.hintData,
        slotCardsData: this.buildSlotCardsData()
      });

      wx.setNavigationBarTitle({ title: '无尽模式' });
      this.loadEndlessLevel(endlessData);
      this._shouldShowTutorial = false;
      return;
    }

    this.setData({
      difficulty,
      currentLevel: level - 1,
      slotCardsData: this.buildSlotCardsData()
    });

    wx.setNavigationBarTitle({
      title: `第 ${level} 关`
    });

    this.loadLevel(level - 1);
    const tutorialShown = !!wx.getStorageSync('tutorialShown');
    this._shouldShowTutorial = (difficulty === 1 && level === 1 && !tutorialShown);
  },

  onReady() {
    // 页面初次渲染完成，此时所有目标元素已就位，可安全测量
    if (this._shouldShowTutorial) {
      this.setData({ tutorialStep: 1 });
      this.measureTargetsAndShowTutorial();
    }
  },

  // 测量引导目标区域的实际位置
  measureTargetsAndShowTutorial(retryCount = 0) {
    const query = wx.createSelectorQuery();
    query.select('.target-panel').boundingClientRect();
    query.select('.card-slots-section').boundingClientRect();
    query.select('.submit-btn').boundingClientRect();
    query.select('.game-container').boundingClientRect();
    query.exec((res) => {
      const [target, slots, submitBtn, container] = res;
      // 调试：打印测量结果
      console.log('[Tutorial] measure retry:', retryCount, 'rects:', {
        target: target ? `${target.width}x${target.height}@${target.top},${target.left}` : 'null',
        slots: slots ? `${slots.width}x${slots.height}@${slots.top},${slots.left}` : 'null',
        submitBtn: submitBtn ? `${submitBtn.width}x${submitBtn.height}@${submitBtn.top},${submitBtn.left}` : 'null',
        container: container ? `${container.width}x${container.height}@${container.top},${container.left}` : 'null'
      });

      // 最多重试 20 次（约 1 秒），避免死循环
      if (retryCount > 20) {
        console.warn('[Tutorial] measure failed after 20 retries, force show');
        this._rects = this._rects || {
          1: { top: 32, left: 32, right: 32, bottom: 212, width: 686, height: 180 },
          2: { top: 800, left: 32, right: 32, bottom: 1080, width: 686, height: 280 },
          3: { top: 1100, left: 32, right: 32, bottom: 1260, width: 686, height: 160 }
        };
        this.applyHighlight(1);
        this.setData({ showTutorial: true });
        return;
      }

      if (!target || !slots || !submitBtn || !container) {
        // 布局尚未完成，等下一帧
        this.frameId = setTimeout(() => this.measureTargetsAndShowTutorial(retryCount + 1), 80);
        return;
      }
      // 保存测量结果（按步骤索引：0=无,1=目标,2=卡片库,3=提交按钮）
      this._rects = { 1: target, 2: slots, 3: submitBtn, container };
      this.applyHighlight(1);
      this.setData({ showTutorial: true });
      console.log('[Tutorial] shown');
    });
  },

  // 根据当前步骤应用高亮位置 + 引导页位置
  applyHighlight(step) {
    if (!this._rects) return;
    const r = this._rects[step];
    if (!r) return;
    const sys = wx.getSystemInfoSync();
    const screenH = sys.windowHeight;
    const highlightRect = {
      top: r.top,
      left: r.left,
      width: r.width,
      height: r.height
    };
    // 引导页位置：默认居中（步骤 1、3 居中；步骤 2 因卡片库占大面积避开）
    let guidePanelPos = 'middle';
    if (step === 2) {
      // 卡片库/控制栏在底部时，引导页靠上避免被卡片库遮挡
      if (r.top > screenH * 0.55) guidePanelPos = 'top';
    }
    this.setData({ highlightRect, guidePanelPos });
  },

  onShow() {
    app.primeAudio();
    // BackgroundAudioManager 是全局的,只需在全局 bgmOn 时续播
    if (app.globalData.bgmOn !== false) {
      app.resumeBgm();
    }
    if (typeof app.flushPendingProgress === 'function') app.flushPendingProgress();
  },

  onPageTouchStart() {
    app.primeAudio();
  },

  onHide() {
    // 切到其他页面时只暂停,不停止;回到页面时 onShow 再 resume
    app.pauseBgm();
    if (this._countdownTimer) {
      clearTimeout(this._countdownTimer);
      this._countdownTimer = null;
    }
  },

  onUnload() {
    app.stopBgm();
    if (this.frameId) {
      cancelAnimationFrame(this.frameId);
      this.frameId = null;
    }
    if (this._countdownTimer) {
      clearTimeout(this._countdownTimer);
      this._countdownTimer = null;
    }
  },

  buildShapeCells(shape) {
    return shape.map(pos => ({
      top: pos.row * 33.33,
      left: pos.col * 33.33
    }));
  },

  buildSlotCardsData() {
    return CARDS.map((card, index) => ({
      id: index,
      name: card.name,
      label: `卡片${index + 1}`,
      color: card.color,
      inSlot: true,
      dropTarget: false,
      shapeCells: this.buildShapeCells(card.shape)
    }));
  },

  buildBoardsData(boardCards, cardRotations, boards) {
    const sourceBoards = boards || COMMON_BOARDS;
    return sourceBoards.map((board, boardIndex) => {
      const cardId = boardCards[boardIndex];
      const cells = [];
      let shapeCells = [];
      let cardColor = '';
      let cardRotation = 0;
      let cardLabel = '';
      let dropTarget = false;

      for (let row = 0; row < 3; row++) {
        for (let col = 0; col < 3; col++) {
          const animal = board[row][col];
          let isHidden = false;
          
          if (cardId !== null) {
            const card = CARDS[cardId];
            const rotated = rotateShape(card.shape, cardRotations[cardId]);
            isHidden = rotated.some(pos => pos.row === row && pos.col === col);
          }

          cells.push({
            emoji: animal !== 'EMPTY' ? ANIMALS[animal] : '',
            isEmpty: animal === 'EMPTY',
            isHidden: isHidden
          });
        }
      }

      if (cardId !== null) {
        const card = CARDS[cardId];
        const rotated = rotateShape(card.shape, cardRotations[cardId]);
        shapeCells = this.buildShapeCells(rotated);
        cardColor = card.color;
        cardRotation = 0;
        cardLabel = `卡片${cardId + 1}`;
      } else {
        dropTarget = this.data.isDragging && cardId === null;
      }

      const isDraggingFromHere = this.data.isDragging && 
        this.data.dragOrigin?.type === 'cell' && 
        this.data.dragOrigin?.index === boardIndex;

      return {
        boardIndex,
        cells,
        cardId,
        cardColor,
        cardRotation,
        cardLabel,
        shapeCells,
        dropTarget,
        isDraggingFromHere
      };
    });
  },

  buildHintShapes(hintData) {
    const sortOrder = { 'SHAPE_A': 0, 'SHAPE_B': 1, 'SHAPE_C': 2, 'SHAPE_D': 3 };
    const sorted = [...hintData].sort((a, b) => sortOrder[a.name] - sortOrder[b.name]);
    
    return sorted.map(item => {
      const card = CARDS.find(c => c.name === item.name);
      const rotationDeg = item.rotation * 90;
      
      return {
        name: item.name,
        color: card ? card.color : '#ccc',
        rotation: rotationDeg,
        rotationText: item.label || '不旋转',
        boardText: item.boardLabel || '',
        shapeCells: this.buildShapeCells(card ? card.shape : [])
      };
    });
  },

  loadLevel(levelIndex) {
    const levelsData = getLevelsData(this.data.difficulty);
    const levelData = levelsData[levelIndex];
    if (!levelData) {
      this.showToast('该关卡不存在', '❌');
      return;
    }

    const targetAnimals = [];
    for (const [key, value] of Object.entries(levelData.target)) {
      targetAnimals.push({
        animal: key,
        emoji: ANIMALS[key],
        count: value,
        matched: false
      });
    }

    const slotCardsData = this.buildSlotCardsData();
    const boardCards = [null, null, null, null];
    const cardRotations = [0, 0, 0, 0];
    const boardsData = this.buildBoardsData(boardCards, cardRotations);

    this.setData({
      currentLevel: levelIndex,
      targetAnimals,
      boardCards,
      cardRotations,
      slotCardsData,
      boardsData,
      selectedCard: null,
      selectedBoard: null,
      showNextBtn: false,
      canSubmit: false,
      moves: 0,
      isDragging: false,
      draggedCardId: null,
      dragOrigin: null
    });

    wx.setNavigationBarTitle({
      title: `第 ${levelIndex + 1} 关`
    });

    if (typeof app.flushPendingProgress === 'function') {
      setTimeout(() => app.flushPendingProgress(), 600);
    }
  },

  loadEndlessLevel(endlessData) {
    const targetAnimals = [];
    for (const [key, value] of Object.entries(endlessData.target)) {
      targetAnimals.push({
        animal: key,
        emoji: ANIMALS[key],
        count: value,
        matched: false
      });
    }

    const slotCardsData = this.buildSlotCardsData();
    const boardCards = [null, null, null, null];
    const cardRotations = [0, 0, 0, 0];
    const boardsData = this.buildBoardsData(boardCards, cardRotations, endlessData.boards);

    this.setData({
      currentLevel: 0,
      targetAnimals,
      boardCards,
      cardRotations,
      slotCardsData,
      boardsData,
      selectedCard: null,
      selectedBoard: null,
      showNextBtn: false,
      showHomeBtn: false,
      canSubmit: false,
      moves: 0,
      isDragging: false,
      draggedCardId: null,
      dragOrigin: null,
      endlessBoards: endlessData.boards,
      endlessTarget: endlessData.target,
      endlessSolution: endlessData.solution,
      endlessHintData: endlessData.hintData
    });

    if (typeof app.flushPendingProgress === 'function') {
      setTimeout(() => app.flushPendingProgress(), 600);
    }
  },

  refreshBoardDisplay() {
    const boards = this.data.isEndless ? this.data.endlessBoards : null;
    const boardsData = this.buildBoardsData(this.data.boardCards, this.data.cardRotations, boards);
    this.setData({ boardsData });
  },

  refreshSlotDisplay() {
    const slotCardsData = this.data.slotCardsData.map(card => {
      const inSlot = this.data.boardCards.indexOf(card.id) === -1;
      return { ...card, inSlot };
    });
    this.setData({ slotCardsData });
  },

  handleBack() {
    app.playSfxClick();
    wx.navigateBack();
  },

  handleSlotCardTap(e) {
    if (this.data.isDragging) return;
    
    const cardId = parseInt(e.currentTarget.dataset.cardId);
    const card = this.data.slotCardsData.find(c => c.id === cardId);
    
    if (!card || !card.inSlot) return;

    app.playSfxRotate();
    this.rotateCard(cardId);
  },

  handleBoardTap(e) {
    if (this.data.isDragging) return;
    
    const boardIndex = parseInt(e.currentTarget.dataset.boardIndex);
    
    if (this.data.boardCards[boardIndex] !== null) {
      return;
    }

    if (this.data.selectedCard === null) {
      app.playSfxError();
      this.showToast('请先选择一张卡片', '💡');
      return;
    }

    app.playSfxSnap();
    this.placeCard(this.data.selectedCard, boardIndex);
  },

  handleCardOnBoardTap(e) {
    if (this.data.isDragging) return;
    
    const boardIndex = parseInt(e.currentTarget.dataset.boardIndex);
    const cardId = this.data.boardCards[boardIndex];
    
    if (cardId === null) return;

    app.playSfxRotate();
    this.rotateCard(cardId);
  },

  rotateCard(cardId) {
    const cardRotations = [...this.data.cardRotations];
    cardRotations[cardId] = (cardRotations[cardId] + 1) % 4;
    
    const boards = this.data.isEndless ? this.data.endlessBoards : null;
    const boardsData = this.buildBoardsData(this.data.boardCards, cardRotations, boards);
    const slotCardsData = this.data.slotCardsData.map(card => {
      if (card.id === cardId && card.inSlot) {
        return { ...card, shapeCells: this.buildShapeCells(rotateShape(CARDS[cardId].shape, cardRotations[cardId])) };
      }
      return card;
    });
    
    this.setData({
      cardRotations,
      boardsData,
      slotCardsData,
      moves: this.data.moves + 1
    });

    this.updateTargetMatch();
  },

  placeCard(cardId, boardIndex) {
    const boardCards = [...this.data.boardCards];
    boardCards[boardIndex] = cardId;

    const canSubmit = !boardCards.includes(null);

    const cardRotations = [...this.data.cardRotations];
    if (cardRotations[cardId] === undefined) {
      cardRotations[cardId] = 0;
    }

    const boards = this.data.isEndless ? this.data.endlessBoards : null;
    const boardsData = this.buildBoardsData(boardCards, cardRotations, boards);
    const slotCardsData = this.data.slotCardsData.map(c => 
      c.id === cardId ? { ...c, inSlot: false } : c
    );

    this.setData({
      boardCards,
      cardRotations,
      boardsData,
      slotCardsData,
      selectedCard: null,
      canSubmit,
      moves: this.data.moves + 1
    });

    this.updateTargetMatch();
  },

  removeCardFromBoard(boardIndex) {
    const cardId = this.data.boardCards[boardIndex];
    if (cardId === null) return;

    const boardCards = [...this.data.boardCards];
    boardCards[boardIndex] = null;

    const boards = this.data.isEndless ? this.data.endlessBoards : null;
    const boardsData = this.buildBoardsData(boardCards, this.data.cardRotations, boards);
    const slotCardsData = this.data.slotCardsData.map(c => 
      c.id === cardId ? { ...c, inSlot: true } : c
    );

    const canSubmit = !boardCards.includes(null);

    this.setData({
      boardCards,
      boardsData,
      slotCardsData,
      canSubmit,
      moves: this.data.moves + 1
    });

    this.updateTargetMatch();
  },

  swapCards(fromBoardIndex, toBoardIndex) {
    const boardCards = [...this.data.boardCards];
    const tempCardId = boardCards[fromBoardIndex];
    boardCards[fromBoardIndex] = boardCards[toBoardIndex];
    boardCards[toBoardIndex] = tempCardId;

    const boards = this.data.isEndless ? this.data.endlessBoards : null;
    const boardsData = this.buildBoardsData(boardCards, this.data.cardRotations, boards);
    const canSubmit = !boardCards.includes(null);

    this.setData({
      boardCards,
      boardsData,
      canSubmit,
      moves: this.data.moves + 1
    });

    this.updateTargetMatch();
  },

  handleSlotTouchStart(e) {
    const cardId = parseInt(e.currentTarget.dataset.cardId);
    const card = this.data.slotCardsData.find(c => c.id === cardId);
    
    if (!card || !card.inSlot) return;

    const touch = e.touches[0];
    this.setData({
      draggedCardId: cardId,
      dragOrigin: { type: 'slot', index: null },
      touchStartTime: Date.now(),
      touchStartPos: { x: touch.clientX, y: touch.clientY },
      isDragging: false
    });
  },

  handleSlotTouchMove(e) {
    if (this.data.draggedCardId === null) return;

    const touch = e.touches[0];
    const dx = Math.abs(touch.clientX - this.data.touchStartPos.x);
    const dy = Math.abs(touch.clientY - this.data.touchStartPos.y);

    if (dx > this.data.touchDragThreshold || dy > this.data.touchDragThreshold) {
      if (!this.data.isDragging) {
        this.startDrag(touch, this.data.draggedCardId, 'slot', null);
      } else {
        this.moveDrag(touch);
      }
    }

    // 小程序的 touch 事件对象不提供 preventDefault，try-catch 保护
    if (this.data.isDragging) {
      try { e.preventDefault && e.preventDefault(); } catch (err) {}
    }
  },

  handleSlotTouchEnd(e) {
    if (this.data.draggedCardId === null) return;
    
    const touch = e.changedTouches[0];
    const dx = Math.abs(touch.clientX - this.data.touchStartPos.x);
    const dy = Math.abs(touch.clientY - this.data.touchStartPos.y);
    const elapsed = Date.now() - this.data.touchStartTime;
    const cardId = this.data.draggedCardId;
    const wasDragging = this.data.isDragging;
    
    if (wasDragging) {
      this.endDrag(touch);
    } else {
      this.setData({
        isDragging: false,
        draggedCardId: null,
        dragOrigin: null
      });
      
      if (elapsed < 100 && dx < this.data.touchDragThreshold && dy < this.data.touchDragThreshold) {
        app.playSfxRotate();
        this.rotateCard(cardId);
      }
    }
  },

  handleCardTouchStart(e) {
    const boardIndex = parseInt(e.currentTarget.dataset.boardIndex);
    const cardId = this.data.boardCards[boardIndex];
    
    if (cardId === null) return;

    const touch = e.touches[0];
    this.setData({
      draggedCardId: cardId,
      dragOrigin: { type: 'cell', index: boardIndex },
      touchStartTime: Date.now(),
      touchStartPos: { x: touch.clientX, y: touch.clientY },
      isDragging: false
    });
  },

  handleCardTouchMove(e) {
    if (this.data.draggedCardId === null) return;
    
    const touch = e.touches[0];
    const dx = Math.abs(touch.clientX - this.data.touchStartPos.x);
    const dy = Math.abs(touch.clientY - this.data.touchStartPos.y);
    
    if (dx > this.data.touchDragThreshold || dy > this.data.touchDragThreshold) {
      if (!this.data.isDragging) {
        this.startDrag(touch, this.data.draggedCardId, 'cell', this.data.dragOrigin.index);
      } else {
        this.moveDrag(touch);
      }
    }

    if (this.data.isDragging) {
      try { e.preventDefault && e.preventDefault(); } catch (err) {}
    }
  },

  handleCardTouchEnd(e) {
    if (this.data.draggedCardId === null) return;
    
    const touch = e.changedTouches[0];
    const dx = Math.abs(touch.clientX - this.data.touchStartPos.x);
    const dy = Math.abs(touch.clientY - this.data.touchStartPos.y);
    const elapsed = Date.now() - this.data.touchStartTime;
    const cardId = this.data.draggedCardId;
    const wasDragging = this.data.isDragging;
    
    if (wasDragging) {
      this.endDrag(touch);
    } else {
      this.setData({
        isDragging: false,
        draggedCardId: null,
        dragOrigin: null
      });
      
      if (elapsed < 100 && dx < this.data.touchDragThreshold && dy < this.data.touchDragThreshold) {
        app.playSfxRotate();
        this.rotateCard(cardId);
      }
    }
  },

  handleBoardTouchStart(e) {
    if (this.data.isDragging) return;
    
    const boardIndex = parseInt(e.currentTarget.dataset.boardIndex);
    
    if (this.data.boardCards[boardIndex] !== null) return;
    
    const touch = e.touches[0];
    this.setData({
      touchStartTime: Date.now(),
      touchStartPos: { x: touch.clientX, y: touch.clientY }
    });
  },

  handleBoardTouchMove(e) {
    if (!this.data.isDragging) return;
    
    const touch = e.touches[0];
    const dx = Math.abs(touch.clientX - this.data.touchStartPos.x);
    const dy = Math.abs(touch.clientY - this.data.touchStartPos.y);
    
    if (dx > this.data.touchDragThreshold || dy > this.data.touchDragThreshold) {
      this.moveDrag(touch);
    }
  },

  handleBoardTouchEnd(e) {
    if (!this.data.isDragging) return;
    
    const touch = e.changedTouches[0];
    this.endDrag(touch);
  },

  startDrag(touch, cardId, origin, boardIndex) {
    this.setData({
      isDragging: true,
      draggedCardId: cardId,
      dragOrigin: { type: origin, index: boardIndex }
    });

    const card = CARDS[cardId];
    const rotation = this.data.cardRotations[cardId] || 0;
    const rotatedShape = rotateShape(card.shape, rotation);

    const systemInfo = wx.getSystemInfoSync();
    const ghostSize = Math.min(systemInfo.windowWidth * 0.25, 120);

    this.setData({
      dragGhostX: touch.clientX - ghostSize / 2,
      dragGhostY: touch.clientY - ghostSize / 2,
      dragGhostSize: ghostSize,
      dragCardColor: card.color,
      // 形状已经通过 rotateShape 旋转了位置，不需要额外的 CSS 旋转
      dragCardRotation: 0,
      dragShapeCells: this.buildShapeCells(rotatedShape)
    });

    // 获取目标元素的位置
    wx.createSelectorQuery()
      .selectAll('.board-cell, .slot-card')
      .boundingClientRect((rects) => {
        if (rects && rects.length > 0) {
          this.dropTargetRects = rects;
        }
      }).exec();

    this.updateDropTargets(true);
    this.refreshBoardDisplay();
  },

  moveDrag(touch) {
    if (!this.data.isDragging) return;

    const ghostSize = this.data.dragGhostSize;
    this.setData({
      dragGhostX: touch.clientX - ghostSize / 2,
      dragGhostY: touch.clientY - ghostSize / 2
    });

    this.updateDropTargets(true, touch.clientX, touch.clientY);
  },

  endDrag(touch) {
    if (!this.data.isDragging) return;

    const target = this.getDropTarget(touch.clientX, touch.clientY);

    if (target) {
      this.handleDrop(target.type, target.index);
    }

    this.setData({
      isDragging: false,
      draggedCardId: null,
      dragOrigin: null
    });

    this.updateDropTargets(false);
    this.refreshBoardDisplay();
  },

  updateDropTargets(show, x, y) {
    let boardsData = this.data.boardsData.map(board => ({
      ...board,
      dropTarget: false
    }));

    let slotCardsData = this.data.slotCardsData.map(card => ({
      ...card,
      dropTarget: false
    }));

    if (show && x !== undefined && y !== undefined) {
      const target = this.getDropTarget(x, y);
      if (target) {
        if (target.type === 'cell') {
          boardsData = boardsData.map(board => {
            if (board.boardIndex === target.index) {
              return { ...board, dropTarget: true };
            }
            return board;
          });
        } else if (target.type === 'slot') {
          slotCardsData = slotCardsData.map(card => {
            if (card.id === target.index) {
              return { ...card, dropTarget: true };
            }
            return card;
          });
        }
      }
    }

    this.setData({ boardsData, slotCardsData });
  },

  getDropTarget(x, y) {
    if (!this.dropTargetRects || this.dropTargetRects.length === 0) {
      return null;
    }
    
    for (let i = 0; i < this.dropTargetRects.length; i++) {
      const rect = this.dropTargetRects[i];
      if (x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom) {
        // 判断是棋盘还是卡槽
        if (i < 4) {
          // 棋盘格子（前4个）- 始终返回，无论是否为空
          return { type: 'cell', index: i };
        } else {
          // 卡槽（后4个）
          const slotIndex = i - 4;
          if (!this.data.slotCardsData[slotIndex].inSlot) {
            return { type: 'slot', index: slotIndex };
          }
        }
      }
    }
    
    return null;
  },

  handleDrop(targetType, targetIndex) {
    if (this.data.draggedCardId === null) return;

    const originType = this.data.dragOrigin.type;
    const originIndex = this.data.dragOrigin.index;
    const cardId = this.data.draggedCardId;

    let playSnap = false;

    if (originType === 'slot') {
      if (targetType === 'cell') {
        playSnap = true;
        const targetCardId = this.data.boardCards[targetIndex];
        const boardCards = [...this.data.boardCards];
        boardCards[targetIndex] = cardId;
        const slotCardsData = this.data.slotCardsData.map(c => {
          if (c.id === cardId) {
            return { ...c, inSlot: false };
          }
          if (targetCardId !== null && c.id === targetCardId) {
            return { ...c, inSlot: true };
          }
          return c;
        });
        this.setData({ boardCards, slotCardsData });
        this.refreshBoardDisplay();
        this.updateTargetMatch();
      }
    } else {
      if (targetType === 'slot') {
        playSnap = true;
        this.removeCardFromBoard(originIndex);
      } else if (targetType === 'cell') {
        if (targetIndex !== originIndex) {
          playSnap = true;
          this.swapCards(originIndex, targetIndex);
        }
      }
    }

    if (playSnap) {
      app.playSfxSnap();
    }
  },

  updateTargetMatch() {
    const boards = this.data.isEndless ? this.data.endlessBoards : COMMON_BOARDS;
    const visibleAnimals = countVisibleAnimals(boards, this.data.boardCards, this.data.cardRotations);
    
    const targetAnimals = this.data.targetAnimals.map(item => {
      const visibleCount = visibleAnimals[item.animal] || 0;
      return { ...item, matched: visibleCount === item.count };
    });
    
    this.setData({
      targetAnimals,
      canSubmit: !this.data.boardCards.includes(null)
    });
  },

  handleReset() {
    app.playSfxClick();
    if (this.data.isEndless) {
      this.loadEndlessLevel({
        boards: this.data.endlessBoards,
        target: this.data.endlessTarget,
        solution: this.data.endlessSolution,
        hintData: this.data.endlessHintData
      });
    } else {
      this.loadLevel(this.data.currentLevel);
    }
  },

  handleHint() {
    app.playSfxClick();
    if (this.data.isEndless) {
      this.setData({
        hintShapes: this.buildHintShapes(this.data.endlessHintData),
        showHintModal: true
      });
    } else {
      const hintsData = getShapeHintsData(this.data.difficulty);
      const hintData = hintsData[this.data.currentLevel];
      if (hintData && hintData.length > 0) {
        this.setData({
          hintShapes: this.buildHintShapes(hintData),
          showHintModal: true
        });
      } else {
        app.playSfxError();
        this.showToast('该关卡暂无提示', '💡');
      }
    }
  },

  handleSubmit() {
    app.playSfxClick();
    if (!this.data.canSubmit) {
      app.playSfxError();
      this.showToast('请先完成所有卡片放置', '💡');
      return;
    }

    const boards = this.data.isEndless ? this.data.endlessBoards : COMMON_BOARDS;
    const target = this.data.isEndless ? this.data.endlessTarget : getLevelsData(this.data.difficulty)[this.data.currentLevel].target;
    const isCorrect = checkAnswer(boards, this.data.boardCards, this.data.cardRotations, target);

    if (isCorrect) {
      app.playSfxWin();
      if (this.data.isEndless) {
        this.showModal('🎉', '恭喜过关！', `用了 ${this.data.moves} 步完成无尽挑战！`);
        this.setData({ showAgainBtn: true, showHomeBtn: true, showNextBtn: false });
      } else {
        this.saveProgress();
        const levelsData = getLevelsData(this.data.difficulty);
        const isLastLevel = this.data.currentLevel === levelsData.length - 1;
        if (isLastLevel) {
          if (typeof app._persistProgressSnapshot === 'function') app._persistProgressSnapshot();
          if (typeof app.checkAndSetAllCleared === 'function') app.checkAndSetAllCleared();
          const diffs = app.globalData.difficultyLevels;
          const cur = diffs.find(d => d.id === this.data.difficulty);
          const next = diffs.find(d => d.id === this.data.difficulty + 1);
          const curName = cur ? cur.name : '本难度';
          if (next) {
            const msg = `恭喜通关「${curName}」全部关卡！\n已解锁「${next.name}」，继续冒险吧！`;
            this.showModal('🏆', `通关${curName}`, msg);
          } else {
            const msg = '恭喜你完成了所有难度所有关卡！\n你是真正的动物大师！🦁🦏🐯🐘🦓🦌';
            this.showModal('🏆', '全部通关！', msg);
          }
          this.setData({ showHomeBtn: true, showNextBtn: false });
        } else {
          this.showModal('🎉', '恭喜过关！', `用了 ${this.data.moves} 步完成！`);
          this.setData({ showNextBtn: true });
        }
      }
    } else {
      app.playSfxError();
      this.showModal('😢', '不匹配', '可见的动物数量与目标不一致，请重试！');
    }
  },

  handleEndlessAgain() {
    app.playSfxClick();
    const endlessData = generateEndlessLevel();
    this.setData({
      endlessBoards: endlessData.boards,
      endlessTarget: endlessData.target,
      endlessSolution: endlessData.solution,
      endlessHintData: endlessData.hintData,
      showAgainBtn: false
    });
    this.loadEndlessLevel(endlessData);
    this.closeModal();
  },

  handleNext() {
    app.playSfxClick();
    const nextLevel = this.data.currentLevel + 1;
    if (nextLevel >= getLevelsData(this.data.difficulty).length) {
      // 最后一关已在 handleSubmit 中处理，此处为安全兜底
      return;
    }
    this.closeModal();
    this.loadLevel(nextLevel);
    wx.nextTick(() => {
      this.startCountdown(nextLevel);
    });
  },

  startCountdown(nextLevelIndex) {
    const countdownLevel = nextLevelIndex + 1;
    this._countdownTimer = null;
    this.setData({
      showCountdown: true,
      countdownLevel,
      countdownNumber: 3
    });

    const steps = [2, 1, 'GO'];
    let idx = 0;

    const tick = () => {
      if (idx >= steps.length) {
        this.finishCountdown();
        return;
      }
      this.setData({ countdownNumber: steps[idx] });
      idx++;
      this._countdownTimer = setTimeout(tick, 800);
    };

    this._countdownTimer = setTimeout(tick, 800);
  },

  finishCountdown() {
    this.setData({ showCountdown: false });
    this._countdownTimer = null;
  },

  saveProgress() {
    try {
      app.saveProgress(this.data.difficulty, this.data.currentLevel + 1, true);
    } catch (error) {
      console.error('保存进度失败:', error);
    }
  },

  showModal(icon, title, message) {
    this.setData({
      showModal: true,
      modalIcon: icon,
      modalTitle: title,
      modalMessage: message
    });
  },

  closeModal() {
    app.playSfxClick();
    this.setData({ showModal: false, showHomeBtn: false, showAgainBtn: false, showNextBtn: false });
  },

  handleGoHome() {
    app.playSfxClick();
    wx.navigateBack({ delta: 1 });
  },

  closeHintModal() {
    app.playSfxClick();
    this.setData({ showHintModal: false });
  },

  stopPropagation() {},

  showToast(message, icon = '💡') {
    this.setData({ toastMsg: message, toastIcon: icon, showToast: true });
    setTimeout(() => {
      this.setData({ showToast: false });
    }, 2200);
  },

  closeTutorial() {
    app.playSfxClick();
    wx.setStorageSync('tutorialShown', true);
    if (this.frameId) {
      cancelAnimationFrame(this.frameId);
      this.frameId = null;
    }
    this.setData({ showTutorial: false, tutorialStep: 1, highlightRect: null });
    if (this.data.isEndless) {
      this.loadEndlessLevel({
        boards: this.data.endlessBoards,
        target: this.data.endlessTarget,
        solution: this.data.endlessSolution,
        hintData: this.data.endlessHintData
      });
    } else {
      this.loadLevel(this.data.currentLevel);
    }
  },

  showTutorialManual() {
    app.playSfxClick();
    if (this.data.showTutorial) return;
    this.setData({ tutorialStep: 1 });
    this.measureTargetsAndShowTutorial();
  },

  // 引导下一步 / 完成引导
  onTutorialNext() {
    app.playSfxClick();
    const nextStep = this.data.tutorialStep + 1;
    if (nextStep > 3) {
      this.closeTutorial();
    } else {
      this.setData({ tutorialStep: nextStep });
      this.applyHighlight(nextStep);
    }
  },

  // 阻止冒泡到遮罩（避免教程内的滚动穿透）
  noop() {}
});