const ANIMALS = {
    LION: '🦁',
    RHINO: '🦏',
    TIGER: '🐅',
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
    { id: 0, name: 'SHAPE_A', shape: CARD_SHAPES.SHAPE_A, color: '#ff6b6b' },
    { id: 1, name: 'SHAPE_B', shape: CARD_SHAPES.SHAPE_B, color: '#4ecdc4' },
    { id: 2, name: 'SHAPE_C', shape: CARD_SHAPES.SHAPE_C, color: '#ffe66d' },
    { id: 3, name: 'SHAPE_D', shape: CARD_SHAPES.SHAPE_D, color: '#a29bfe' }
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
        target: { ZEBRA: 2 },
        hint: '保留2只斑马'
    },
    {
        level: 5,
        boards: COMMON_BOARDS,
        target: { GAZELLE: 2 },
        hint: '保留2只羚羊'
    },
    {
        level: 6,
        boards: COMMON_BOARDS,
        target: { LION: 1, ELEPHANT: 1 },
        hint: '保留1只狮子和1只大象'
    },
    {
        level: 7,
        boards: COMMON_BOARDS,
        target: { LION: 2, ELEPHANT: 2 },
        hint: '保留2只狮子和2只大象'
    },
    {
        level: 8,
        boards: COMMON_BOARDS,
        target: { LION: 2, RHINO: 2 },
        hint: '保留2只狮子和2只犀牛'
    },
    {
        level: 9,
        boards: COMMON_BOARDS,
        target: { LION: 2, ELEPHANT: 2, RHINO: 2 },
        hint: '保留2只狮子、2只大象和2只犀牛'
    },
    {
        level: 10,
        boards: COMMON_BOARDS,
        target: { LION: 2, ELEPHANT: 2, RHINO: 2, ZEBRA: 2 },
        hint: '每种动物保留2只'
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
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.showTutorial();
    }

    showTutorial() {
        const tutorialModal = document.getElementById('tutorialModal');
        const tutorialBtn = document.getElementById('tutorialBtn');
        
        tutorialModal.classList.add('show');
        
        tutorialBtn.addEventListener('click', () => {
            tutorialModal.classList.remove('show');
            this.loadLevel(0);
        });
    }

    setupEventListeners() {
        document.getElementById('resetBtn').addEventListener('click', () => this.resetLevel());
        document.getElementById('hintBtn').addEventListener('click', () => this.showHint());
        document.getElementById('submitBtn').addEventListener('click', () => this.checkAnswer());
        document.getElementById('nextLevelBtn').addEventListener('click', () => this.nextLevel());
        
        const modalBtn = document.getElementById('modalBtn');
        modalBtn.addEventListener('click', () => {
            document.getElementById('modalOverlay').classList.remove('show');
        });

        this.setupDragAndDrop();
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
        document.querySelector('.moves-number').textContent = this.moves;
        document.getElementById('nextLevelBtn').style.display = 'none';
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
        const overlay = document.getElementById(`cardOverlay${boardIndex}`);
        const card = this.boardCards[boardIndex];
        
        overlay.innerHTML = '';
        
        if (card !== null) {
            const rotatedShape = this.rotateShape(CARDS[card].shape, this.cardRotations[card]);
            
            rotatedShape.forEach(pos => {
                const shape = document.createElement('div');
                shape.className = 'card-shape';
                shape.draggable = true;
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
        this.showModal('💡', '提示', hint);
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