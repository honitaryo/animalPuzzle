const app = getApp();
const { 
  ANIMALS, 
  CARDS, 
  COMMON_BOARDS, 
  LEVELS_DATA, 
  SHAPE_HINTS_DATA,
  rotateShape,
  checkAnswer,
  countVisibleAnimals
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
    showToast: false,
    toastIcon: '',
    toastMsg: '',
    showNextBtn: false,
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
    touchStartTimeThreshold: 100
  },

  onLoad(options) {
    const difficulty = parseInt(options.difficulty) || 1;
    const level = parseInt(options.level) || 1;
    
    this.setData({
      difficulty,
      currentLevel: level - 1,
      slotCardsData: this.buildSlotCardsData()
    });

    wx.setNavigationBarTitle({
      title: `第 ${level} 关`
    });

    if (!wx.getStorageSync('tutorialShown')) {
      this.setData({ showTutorial: true });
    } else {
      this.loadLevel(level - 1);
    }
  },

  onShow() {
    app.primeAudio();
    if (app.globalData.bgmOn !== false) {
      app.startBgm();
    }
  },

  onPageTouchStart() {
    app.primeAudio();
  },

  onHide() {
    app.stopBgm();
  },

  onUnload() {
    app.stopBgm();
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

  buildBoardsData(boardCards, cardRotations) {
    return COMMON_BOARDS.map((board, boardIndex) => {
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
        shapeCells: this.buildShapeCells(card ? card.shape : [])
      };
    });
  },

  loadLevel(levelIndex) {
    const levelData = LEVELS_DATA[levelIndex];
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
  },

  refreshBoardDisplay() {
    const boardsData = this.buildBoardsData(this.data.boardCards, this.data.cardRotations);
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
    
    const boardsData = this.buildBoardsData(this.data.boardCards, cardRotations);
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

    const boardsData = this.buildBoardsData(boardCards, cardRotations);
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

    const boardsData = this.buildBoardsData(boardCards, this.data.cardRotations);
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

    const boardsData = this.buildBoardsData(boardCards, this.data.cardRotations);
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
    const visibleAnimals = countVisibleAnimals(COMMON_BOARDS, this.data.boardCards, this.data.cardRotations);
    const levelData = LEVELS_DATA[this.data.currentLevel];
    
    const targetAnimals = this.data.targetAnimals.map(item => {
      const visibleCount = visibleAnimals[item.animal] || 0;
      return { ...item, matched: visibleCount === item.count };
    });
    
    const allMatched = targetAnimals.every(item => item.matched);
    
    this.setData({
      targetAnimals,
      canSubmit: !this.data.boardCards.includes(null)
    });
  },

  handleReset() {
    app.playSfxClick();
    this.loadLevel(this.data.currentLevel);
  },

  handleHint() {
    app.playSfxClick();
    const hintData = SHAPE_HINTS_DATA[this.data.currentLevel];
    if (hintData && hintData.length > 0) {
      this.setData({
        hintShapes: this.buildHintShapes(hintData),
        showHintModal: true
      });
    } else {
      app.playSfxError();
      this.showToast('该关卡暂无提示', '💡');
    }
  },

  handleSubmit() {
    app.playSfxClick();
    if (!this.data.canSubmit) {
      app.playSfxError();
      this.showToast('请先完成所有卡片放置', '💡');
      return;
    }

    const levelData = LEVELS_DATA[this.data.currentLevel];
    const isCorrect = checkAnswer(COMMON_BOARDS, this.data.boardCards, this.data.cardRotations, levelData.target);

    if (isCorrect) {
      app.playSfxWin();
      this.showModal('🎉', '恭喜过关！', `用了 ${this.data.moves} 步完成！`);
      this.setData({ showNextBtn: true });
      this.saveProgress();
    } else {
      app.playSfxError();
      this.showModal('😢', '不匹配', '可见的动物数量与目标不一致，请重试！');
    }
  },

  handleNext() {
    app.playSfxClick();
    const nextLevel = this.data.currentLevel + 1;
    if (nextLevel >= LEVELS_DATA.length) {
      this.showModal('🏆', '恭喜通关！', '你已经完成了所有关卡！');
      return;
    }
    this.loadLevel(nextLevel);
    this.closeModal();
  },

  async saveProgress() {
    if (!app.globalData.openid) return;
    try {
      await app.saveProgress(this.data.difficulty, this.data.currentLevel + 1, true);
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
    this.setData({ showModal: false });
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
    wx.setStorageSync('tutorialShown', 'true');
    this.setData({ showTutorial: false });
    this.loadLevel(this.data.currentLevel);
  }
});