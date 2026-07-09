// 验证 BEGINNER 第 0 关，两种解释
const CARD_SHAPES = {
  SHAPE_A: [{row:0,col:0},{row:0,col:1},{row:1,col:1},{row:1,col:2},{row:2,col:1},{row:2,col:2}],
  SHAPE_B: [{row:0,col:0},{row:0,col:2},{row:1,col:0},{row:1,col:1},{row:1,col:2},{row:2,col:1},{row:2,col:2}],
  SHAPE_C: [{row:0,col:0},{row:0,col:1},{row:0,col:2},{row:1,col:0},{row:2,col:0},{row:2,col:1},{row:2,col:2}],
  SHAPE_D: [{row:0,col:0},{row:0,col:1},{row:0,col:2},{row:1,col:1},{row:2,col:0},{row:2,col:1},{row:2,col:2}]
};
const CARDS = [
  { id: 0, name: 'SHAPE_A', shape: CARD_SHAPES.SHAPE_A },
  { id: 1, name: 'SHAPE_B', shape: CARD_SHAPES.SHAPE_B },
  { id: 2, name: 'SHAPE_C', shape: CARD_SHAPES.SHAPE_C },
  { id: 3, name: 'SHAPE_D', shape: CARD_SHAPES.SHAPE_D }
];
const COMMON_BOARDS = [
  [['ELEPHANT','EMPTY','LION'],['ZEBRA','GAZELLE','ZEBRA'],['RHINO','LION','ELEPHANT']],
  [['GAZELLE','EMPTY','LION'],['EMPTY','ZEBRA','ELEPHANT'],['LION','RHINO','GAZELLE']],
  [['RHINO','ELEPHANT','ZEBRA'],['GAZELLE','EMPTY','GAZELLE'],['LION','EMPTY','RHINO']],
  [['EMPTY','EMPTY','EMPTY'],['EMPTY','RHINO','LION'],['GAZELLE','ELEPHANT','ZEBRA']]
];
function rotateShape(shape, times) {
  let result = shape.map(p => ({...p}));
  for (let i = 0; i < times % 4; i++) result = result.map(p => ({ row: p.col, col: 2 - p.row }));
  return result;
}
function countVisibleAnimals(boards, boardCards, cardRotations) {
  const counts = {};
  boards.forEach((board, boardIndex) => {
    const cardId = boardCards[boardIndex];
    const rotated = rotateShape(CARDS[cardId].shape, cardRotations[cardId]);
    const hiddenSet = new Set(rotated.map(p => `${p.row},${p.col}`));
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
      const animal = board[r][c];
      if (animal !== 'EMPTY' && !hiddenSet.has(`${r},${c}`)) {
        counts[animal] = (counts[animal] || 0) + 1;
      }
    }
  });
  return counts;
}
const NAME_TO_ID = { SHAPE_A:0, SHAPE_B:1, SHAPE_C:2, SHAPE_D:3 };
const hint0 = [
  { name: 'SHAPE_A', rotation: 1 },
  { name: 'SHAPE_B', rotation: 2 },
  { name: 'SHAPE_C', rotation: 3 },
  { name: 'SHAPE_D', rotation: 0 }
];
console.log('========== 假设1：每张遮板固定放 boardIdx = 卡片ID（A→0，B→1，C→2，D→3），不允许换位置，只能旋转 ==========');
const bc1 = [0,1,2,3];
const cr1 = [hint0[0].rotation, hint0[1].rotation, hint0[2].rotation, hint0[3].rotation];
console.log('  boardCards =', bc1.map((id,i)=>`${CARDS[id].name}→棋盘${i}`).join(', '));
console.log('  cardRotations =', JSON.stringify(cr1));
console.log('  可见 =', JSON.stringify(countVisibleAnimals(COMMON_BOARDS, bc1, cr1)));
console.log('  期望 {ELEPHANT:5}，匹配？', JSON.stringify(countVisibleAnimals(COMMON_BOARDS, bc1, cr1)) === JSON.stringify({ELEPHANT:5}));

console.log('\n========== 假设2：hintData[i].name 表示「第 i 块棋盘应该放的遮板」，rotation 是该遮板的旋转角度 ==========');
const bc2 = hint0.map(h => NAME_TO_ID[h.name]);
const cr2 = [0,0,0,0];
hint0.forEach(h => { cr2[NAME_TO_ID[h.name]] = h.rotation; });
console.log('  boardCards =', bc2.map((id,i)=>`${CARDS[id].name}→棋盘${i}`).join(', '));
console.log('  cardRotations =', JSON.stringify(cr2));
console.log('  可见 =', JSON.stringify(countVisibleAnimals(COMMON_BOARDS, bc2, cr2)));
console.log('  期望 {ELEPHANT:5}，匹配？', JSON.stringify(countVisibleAnimals(COMMON_BOARDS, bc2, cr2)) === JSON.stringify({ELEPHANT:5}));

console.log('\n========== 假设3：hintData 只是「每张卡应该旋转多少」，但 boardCards 可以是任意全排列 ==========');
console.log('  （已在之前脚本中验证：唯一匹配的解是 boardCards=[0,3,2,1]，但 hintData 没有 board 信息，这样的 hint 是不完整的！）');
console.log('  boardCards=[A→0, D→1, C→2, B→3], rotations=[1,2,3,0]: ' +
            JSON.stringify(countVisibleAnimals(COMMON_BOARDS, [0,3,2,1], [1,2,3,0])));
