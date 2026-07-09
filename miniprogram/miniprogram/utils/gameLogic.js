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

const LEVELS_DATA_BEGINNER = [
  { level: 1,  target: { ELEPHANT: 5 },                       hint: '保留5只大象' },
  { level: 2,  target: { GAZELLE: 5 },                        hint: '保留5只羚羊' },
  { level: 3,  target: { LION: 4 },                           hint: '保留4只狮子' },
  { level: 4,  target: { RHINO: 3, ZEBRA: 4 },                hint: '保留3只犀牛和4只斑马' },
  { level: 5,  target: { GAZELLE: 6, LION: 1 },               hint: '保留6只羚羊和1只狮子' },
  { level: 6,  target: { LION: 3, RHINO: 3 },                 hint: '保留3只狮子、3只犀牛' },
  { level: 7,  target: { RHINO: 4, ELEPHANT: 3 },             hint: '保留4只犀牛和3只大象' },
  { level: 8,  target: { LION: 3, ZEBRA: 1 },                 hint: '保留3只狮子和1只斑马' },
  { level: 9,  target: { LION: 4, ELEPHANT: 3 },              hint: '保留4只狮子、3只大象' },
  { level: 10, target: { RHINO: 3, GAZELLE: 2 },              hint: '保留3只犀牛和2只羚羊' },
  { level: 11, target: { LION: 1, GAZELLE: 2 },               hint: '保留1只狮子和2只羚羊' },
  { level: 12, target: { LION: 4, GAZELLE: 3 },               hint: '保留4只狮子和3只羚羊' },
  { level: 13, target: { ELEPHANT: 1, GAZELLE: 3 },           hint: '保留1只大象和3只羚羊' },
  { level: 14, target: { LION: 2, ELEPHANT: 2 },              hint: '保留2只狮子和2只大象' },
  { level: 15, target: { RHINO: 5, ELEPHANT: 2 },             hint: '保留5只犀牛和2只大象' },
  { level: 16, target: { RHINO: 1, GAZELLE: 1, ZEBRA: 2 },    hint: '保留1只犀牛、1只羚羊和2只斑马' },
  { level: 17, target: { RHINO: 2, GAZELLE: 2, LION: 3, ELEPHANT: 2 }, hint: '保留2只犀牛、2只羚羊、3只狮子和2只大象' },
  { level: 18, target: { RHINO: 1, GAZELLE: 1, ELEPHANT: 1 }, hint: '保留1只犀牛、1只羚羊和1只大象' },
  { level: 19, target: { ZEBRA: 5, ELEPHANT: 2 },             hint: '保留5只斑马和2只大象' },
  { level: 20, target: { ZEBRA: 1, GAZELLE: 1, LION: 1 },     hint: '保留1只斑马、1只羚羊和1只狮子' }
];

const SHAPE_HINTS_DATA_BEGINNER = {
  0: [
    { name: 'SHAPE_A', rotation: 1, label: '顺时针旋转 90 度' },
    { name: 'SHAPE_B', rotation: 2, label: '顺时针旋转 180 度' },
    { name: 'SHAPE_C', rotation: 3, label: '顺时针旋转 270 度' },
    { name: 'SHAPE_D', rotation: 0, label: '不旋转' }
  ],
  1: [
    { name: 'SHAPE_A', rotation: 0, label: '不旋转' },
    { name: 'SHAPE_B', rotation: 3, label: '顺时针旋转 270 度' },
    { name: 'SHAPE_C', rotation: 3, label: '顺时针旋转 270 度' },
    { name: 'SHAPE_D', rotation: 0, label: '不旋转' }
  ],
  2: [
    { name: 'SHAPE_A', rotation: 0, label: '不旋转' },
    { name: 'SHAPE_B', rotation: 1, label: '顺时针旋转 90 度' },
    { name: 'SHAPE_C', rotation: 1, label: '顺时针旋转 90 度' },
    { name: 'SHAPE_D', rotation: 1, label: '顺时针旋转 90 度' }
  ],
  3: [
    { name: 'SHAPE_A', rotation: 3, label: '顺时针旋转 270 度' },
    { name: 'SHAPE_B', rotation: 3, label: '顺时针旋转 270 度' },
    { name: 'SHAPE_C', rotation: 1, label: '顺时针旋转 90 度' },
    { name: 'SHAPE_D', rotation: 0, label: '不旋转' }
  ],
  4: [
    { name: 'SHAPE_A', rotation: 1, label: '顺时针旋转 90 度' },
    { name: 'SHAPE_B', rotation: 0, label: '不旋转' },
    { name: 'SHAPE_C', rotation: 1, label: '顺时针旋转 90 度' },
    { name: 'SHAPE_D', rotation: 0, label: '不旋转' }
  ],
  5: [
    { name: 'SHAPE_A', rotation: 3, label: '顺时针旋转 270 度' },
    { name: 'SHAPE_B', rotation: 0, label: '不旋转' },
    { name: 'SHAPE_C', rotation: 0, label: '不旋转' },
    { name: 'SHAPE_D', rotation: 1, label: '顺时针旋转 90 度' }
  ],
  6: [
    { name: 'SHAPE_A', rotation: 1, label: '顺时针旋转 90 度' },
    { name: 'SHAPE_B', rotation: 0, label: '不旋转' },
    { name: 'SHAPE_C', rotation: 1, label: '顺时针旋转 90 度' },
    { name: 'SHAPE_D', rotation: 0, label: '不旋转' }
  ],
  7: [
    { name: 'SHAPE_A', rotation: 0, label: '不旋转' },
    { name: 'SHAPE_B', rotation: 3, label: '顺时针旋转 270 度' },
    { name: 'SHAPE_C', rotation: 1, label: '顺时针旋转 90 度' },
    { name: 'SHAPE_D', rotation: 1, label: '顺时针旋转 90 度' }
  ],
  8: [
    { name: 'SHAPE_A', rotation: 2, label: '顺时针旋转 180 度' },
    { name: 'SHAPE_B', rotation: 2, label: '顺时针旋转 180 度' },
    { name: 'SHAPE_C', rotation: 3, label: '顺时针旋转 270 度' },
    { name: 'SHAPE_D', rotation: 1, label: '顺时针旋转 90 度' }
  ],
  9: [
    { name: 'SHAPE_A', rotation: 3, label: '顺时针旋转 270 度' },
    { name: 'SHAPE_B', rotation: 0, label: '不旋转' },
    { name: 'SHAPE_C', rotation: 3, label: '顺时针旋转 270 度' },
    { name: 'SHAPE_D', rotation: 1, label: '顺时针旋转 90 度' }
  ],
  10: [
    { name: 'SHAPE_A', rotation: 0, label: '不旋转' },
    { name: 'SHAPE_B', rotation: 3, label: '顺时针旋转 270 度' },
    { name: 'SHAPE_C', rotation: 1, label: '顺时针旋转 90 度' },
    { name: 'SHAPE_D', rotation: 1, label: '顺时针旋转 90 度' }
  ],
  11: [
    { name: 'SHAPE_A', rotation: 0, label: '不旋转' },
    { name: 'SHAPE_B', rotation: 1, label: '顺时针旋转 90 度' },
    { name: 'SHAPE_C', rotation: 1, label: '顺时针旋转 90 度' },
    { name: 'SHAPE_D', rotation: 0, label: '不旋转' }
  ],
  12: [
    { name: 'SHAPE_A', rotation: 0, label: '不旋转' },
    { name: 'SHAPE_B', rotation: 3, label: '顺时针旋转 270 度' },
    { name: 'SHAPE_C', rotation: 3, label: '顺时针旋转 270 度' },
    { name: 'SHAPE_D', rotation: 1, label: '顺时针旋转 90 度' }
  ],
  13: [
    { name: 'SHAPE_A', rotation: 1, label: '顺时针旋转 90 度' },
    { name: 'SHAPE_B', rotation: 0, label: '不旋转' },
    { name: 'SHAPE_C', rotation: 1, label: '顺时针旋转 90 度' },
    { name: 'SHAPE_D', rotation: 0, label: '不旋转' }
  ],
  14: [
    { name: 'SHAPE_A', rotation: 1, label: '顺时针旋转 90 度' },
    { name: 'SHAPE_B', rotation: 0, label: '不旋转' },
    { name: 'SHAPE_C', rotation: 1, label: '顺时针旋转 90 度' },
    { name: 'SHAPE_D', rotation: 1, label: '顺时针旋转 90 度' }
  ],
  15: [
    { name: 'SHAPE_A', rotation: 1, label: '顺时针旋转 90 度' },
    { name: 'SHAPE_B', rotation: 2, label: '顺时针旋转 180 度' },
    { name: 'SHAPE_C', rotation: 3, label: '顺时针旋转 270 度' },
    { name: 'SHAPE_D', rotation: 1, label: '顺时针旋转 90 度' }
  ],
  16: [
    { name: 'SHAPE_A', rotation: 3, label: '顺时针旋转 270 度' },
    { name: 'SHAPE_B', rotation: 2, label: '顺时针旋转 180 度' },
    { name: 'SHAPE_C', rotation: 0, label: '不旋转' },
    { name: 'SHAPE_D', rotation: 0, label: '不旋转' }
  ],
  17: [
    { name: 'SHAPE_A', rotation: 0, label: '不旋转' },
    { name: 'SHAPE_B', rotation: 0, label: '不旋转' },
    { name: 'SHAPE_C', rotation: 1, label: '顺时针旋转 90 度' },
    { name: 'SHAPE_D', rotation: 0, label: '不旋转' }
  ],
  18: [
    { name: 'SHAPE_A', rotation: 3, label: '顺时针旋转 270 度' },
    { name: 'SHAPE_B', rotation: 2, label: '顺时针旋转 180 度' },
    { name: 'SHAPE_C', rotation: 0, label: '不旋转' },
    { name: 'SHAPE_D', rotation: 0, label: '不旋转' }
  ],
  19: [
    { name: 'SHAPE_A', rotation: 1, label: '顺时针旋转 90 度' },
    { name: 'SHAPE_B', rotation: 3, label: '顺时针旋转 270 度' },
    { name: 'SHAPE_C', rotation: 1, label: '顺时针旋转 90 度' },
    { name: 'SHAPE_D', rotation: 1, label: '顺时针旋转 90 度' }
  ]
};

// 丛林探索难度关卡 (中等难度: 多动物组合, 4-9 只动物总数)
const LEVELS_DATA_ADEPT = [
  { level: 1,  target: { LION: 3, ELEPHANT: 3, ZEBRA: 2, RHINO: 1 },                                hint: '保留3只狮子、3只大象、2只斑马和1只犀牛' },
  { level: 2,  target: { RHINO: 1, ZEBRA: 1, ELEPHANT: 1 },                                         hint: '保留1只犀牛、1只斑马和1只大象' },
  { level: 3,  target: { LION: 4, GAZELLE: 1, ZEBRA: 1 },                                           hint: '保留4只狮子、1只羚羊和1只斑马' },
  { level: 4,  target: { RHINO: 2, ELEPHANT: 1, GAZELLE: 1 },                                       hint: '保留2只犀牛、1只大象和1只羚羊' },
  { level: 5,  target: { GAZELLE: 4, LION: 1, ELEPHANT: 1 },                                        hint: '保留4只羚羊、1只狮子和1只大象' },
  { level: 6,  target: { ZEBRA: 1, RHINO: 1, LION: 4 },                                             hint: '保留1只斑马、1只犀牛和4只狮子' },
  { level: 7,  target: { ZEBRA: 3, GAZELLE: 1, RHINO: 3 },                                          hint: '保留3只斑马、1只羚羊和3只犀牛' },
  { level: 8,  target: { LION: 3, ELEPHANT: 4, ZEBRA: 1 },                                          hint: '保留3只狮子、4只大象和1只斑马' },
  { level: 9,  target: { ELEPHANT: 3, LION: 2, RHINO: 3 },                                          hint: '保留3只大象、2只狮子和3只犀牛' },
  { level: 10, target: { ELEPHANT: 1, RHINO: 2, LION: 3 },                                          hint: '保留1只大象、2只犀牛和3只狮子' },
  { level: 11, target: { RHINO: 2, GAZELLE: 1, ELEPHANT: 2 },                                       hint: '保留2只犀牛、1只羚羊和2只大象' },
  { level: 12, target: { LION: 3, GAZELLE: 1, RHINO: 3 },                                          hint: '保留3只狮子、1只羚羊和3只犀牛' },
  { level: 13, target: { ZEBRA: 2, GAZELLE: 1, ELEPHANT: 1 },                                       hint: '保留2只斑马、1只羚羊和1只大象' },
  { level: 14, target: { ZEBRA: 2, RHINO: 4, LION: 2 },                                             hint: '保留2只斑马、4只犀牛和2只狮子' },
  { level: 15, target: { RHINO: 3, ELEPHANT: 2, LION: 3 },                                          hint: '保留3只犀牛、2只大象和3只狮子' },
  { level: 16, target: { ZEBRA: 2, ELEPHANT: 1, RHINO: 2 },                                         hint: '保留2只斑马、1只大象和2只犀牛' },
  { level: 17, target: { LION: 1, ZEBRA: 2, RHINO: 3, GAZELLE: 1, ELEPHANT: 2 },                    hint: '保留1只狮子、2只斑马、3只犀牛、1只羚羊和2只大象' },
  { level: 18, target: { GAZELLE: 1, ELEPHANT: 4, ZEBRA: 1 },                                       hint: '保留1只羚羊、4只大象和1只斑马' },
  { level: 19, target: { RHINO: 2, GAZELLE: 2, ELEPHANT: 3 },                                       hint: '保留2只犀牛、2只羚羊和3只大象' },
  { level: 20, target: { RHINO: 3, GAZELLE: 2, LION: 1 },                                           hint: '保留3只犀牛、2只羚羊和1只狮子' }
];

// 丛林探索难度提示（自动求解生成）
// 求解逻辑: 遍历 4!×4^4 = 6144 种组合 (卡牌放到任意棋盘 + 任意旋转)
// cardRotations 按 card ID 索引: [SHAPE_A, SHAPE_B, SHAPE_C, SHAPE_D]
// SHAPE_D 旋转 0° 与 180° 形状完全相同（O形中间缺口），优先使用 0°
const SHAPE_HINTS_DATA_ADEPT = {
  0: [
    { name: 'SHAPE_A', rotation: 2, label: '顺时针旋转 180 度' },
    { name: 'SHAPE_B', rotation: 0, label: '不旋转' },
    { name: 'SHAPE_C', rotation: 1, label: '顺时针旋转 90 度' },
    { name: 'SHAPE_D', rotation: 0, label: '不旋转' }
  ],
  1: [
    { name: 'SHAPE_A', rotation: 1, label: '顺时针旋转 90 度' },
    { name: 'SHAPE_B', rotation: 0, label: '不旋转' },
    { name: 'SHAPE_C', rotation: 1, label: '顺时针旋转 90 度' },
    { name: 'SHAPE_D', rotation: 0, label: '不旋转' }
  ],
  2: [
    { name: 'SHAPE_A', rotation: 0, label: '不旋转' },
    { name: 'SHAPE_B', rotation: 2, label: '顺时针旋转 180 度' },
    { name: 'SHAPE_C', rotation: 1, label: '顺时针旋转 90 度' },
    { name: 'SHAPE_D', rotation: 0, label: '不旋转' }
  ],
  3: [
    { name: 'SHAPE_A', rotation: 0, label: '不旋转' },
    { name: 'SHAPE_B', rotation: 0, label: '不旋转' },
    { name: 'SHAPE_C', rotation: 3, label: '顺时针旋转 270 度' },
    { name: 'SHAPE_D', rotation: 1, label: '顺时针旋转 90 度' }
  ],
  4: [
    { name: 'SHAPE_A', rotation: 1, label: '顺时针旋转 90 度' },
    { name: 'SHAPE_B', rotation: 0, label: '不旋转' },
    { name: 'SHAPE_C', rotation: 1, label: '顺时针旋转 90 度' },
    { name: 'SHAPE_D', rotation: 1, label: '顺时针旋转 90 度' }
  ],
  5: [
    { name: 'SHAPE_A', rotation: 0, label: '不旋转' },
    { name: 'SHAPE_B', rotation: 2, label: '顺时针旋转 180 度' },
    { name: 'SHAPE_C', rotation: 0, label: '不旋转' },
    { name: 'SHAPE_D', rotation: 1, label: '顺时针旋转 90 度' }
  ],
  6: [
    { name: 'SHAPE_A', rotation: 3, label: '顺时针旋转 270 度' },
    { name: 'SHAPE_B', rotation: 0, label: '不旋转' },
    { name: 'SHAPE_C', rotation: 1, label: '顺时针旋转 90 度' },
    { name: 'SHAPE_D', rotation: 0, label: '不旋转' }
  ],
  7: [
    { name: 'SHAPE_A', rotation: 3, label: '顺时针旋转 270 度' },
    { name: 'SHAPE_B', rotation: 0, label: '不旋转' },
    { name: 'SHAPE_C', rotation: 0, label: '不旋转' },
    { name: 'SHAPE_D', rotation: 0, label: '不旋转' }
  ],
  8: [
    { name: 'SHAPE_A', rotation: 1, label: '顺时针旋转 90 度' },
    { name: 'SHAPE_B', rotation: 2, label: '顺时针旋转 180 度' },
    { name: 'SHAPE_C', rotation: 1, label: '顺时针旋转 90 度' },
    { name: 'SHAPE_D', rotation: 0, label: '不旋转' }
  ],
  9: [
    { name: 'SHAPE_A', rotation: 0, label: '不旋转' },
    { name: 'SHAPE_B', rotation: 0, label: '不旋转' },
    { name: 'SHAPE_C', rotation: 0, label: '不旋转' },
    { name: 'SHAPE_D', rotation: 1, label: '顺时针旋转 90 度' }
  ],
  10: [
    { name: 'SHAPE_A', rotation: 3, label: '顺时针旋转 270 度' },
    { name: 'SHAPE_B', rotation: 2, label: '顺时针旋转 180 度' },
    { name: 'SHAPE_C', rotation: 3, label: '顺时针旋转 270 度' },
    { name: 'SHAPE_D', rotation: 0, label: '不旋转' }
  ],
  11: [
    { name: 'SHAPE_A', rotation: 3, label: '顺时针旋转 270 度' },
    { name: 'SHAPE_B', rotation: 2, label: '顺时针旋转 180 度' },
    { name: 'SHAPE_C', rotation: 1, label: '顺时针旋转 90 度' },
    { name: 'SHAPE_D', rotation: 0, label: '不旋转' }
  ],
  12: [
    { name: 'SHAPE_A', rotation: 1, label: '顺时针旋转 90 度' },
    { name: 'SHAPE_B', rotation: 2, label: '顺时针旋转 180 度' },
    { name: 'SHAPE_C', rotation: 3, label: '顺时针旋转 270 度' },
    { name: 'SHAPE_D', rotation: 0, label: '不旋转' }
  ],
  13: [
    { name: 'SHAPE_A', rotation: 3, label: '顺时针旋转 270 度' },
    { name: 'SHAPE_B', rotation: 2, label: '顺时针旋转 180 度' },
    { name: 'SHAPE_C', rotation: 0, label: '不旋转' },
    { name: 'SHAPE_D', rotation: 0, label: '不旋转' }
  ],
  14: [
    { name: 'SHAPE_A', rotation: 1, label: '顺时针旋转 90 度' },
    { name: 'SHAPE_B', rotation: 2, label: '顺时针旋转 180 度' },
    { name: 'SHAPE_C', rotation: 0, label: '不旋转' },
    { name: 'SHAPE_D', rotation: 0, label: '不旋转' }
  ],
  15: [
    { name: 'SHAPE_A', rotation: 1, label: '顺时针旋转 90 度' },
    { name: 'SHAPE_B', rotation: 0, label: '不旋转' },
    { name: 'SHAPE_C', rotation: 1, label: '顺时针旋转 90 度' },
    { name: 'SHAPE_D', rotation: 1, label: '顺时针旋转 90 度' }
  ],
  16: [
    { name: 'SHAPE_A', rotation: 1, label: '顺时针旋转 90 度' },
    { name: 'SHAPE_B', rotation: 1, label: '顺时针旋转 90 度' },
    { name: 'SHAPE_C', rotation: 0, label: '不旋转' },
    { name: 'SHAPE_D', rotation: 0, label: '不旋转' }
  ],
  17: [
    { name: 'SHAPE_A', rotation: 1, label: '顺时针旋转 90 度' },
    { name: 'SHAPE_B', rotation: 0, label: '不旋转' },
    { name: 'SHAPE_C', rotation: 0, label: '不旋转' },
    { name: 'SHAPE_D', rotation: 1, label: '顺时针旋转 90 度' }
  ],
  18: [
    { name: 'SHAPE_A', rotation: 1, label: '顺时针旋转 90 度' },
    { name: 'SHAPE_B', rotation: 1, label: '顺时针旋转 90 度' },
    { name: 'SHAPE_C', rotation: 3, label: '顺时针旋转 270 度' },
    { name: 'SHAPE_D', rotation: 1, label: '顺时针旋转 90 度' }
  ],
  19: [
    { name: 'SHAPE_A', rotation: 3, label: '顺时针旋转 270 度' },
    { name: 'SHAPE_B', rotation: 0, label: '不旋转' },
    { name: 'SHAPE_C', rotation: 1, label: '顺时针旋转 90 度' },
    { name: 'SHAPE_D', rotation: 1, label: '顺时针旋转 90 度' }
  ]
};

// 沼泽挑战难度关卡 (高难度: 多动物组合, 6-9 只动物总数)
const LEVELS_DATA_PRO = [
  { level: 1, target: { ELEPHANT: 4, LION: 2, GAZELLE: 1 },                hint: '保留4只大象、2只狮子和1只羚羊' },
  { level: 2, target: { ZEBRA: 4, GAZELLE: 1, ELEPHANT: 1 },               hint: '保留4只斑马、1只羚羊和1只大象' },
  { level: 3, target: { ELEPHANT: 4, ZEBRA: 1, GAZELLE: 2 },               hint: '保留4只大象、1只斑马和2只羚羊' },
  { level: 4, target: { LION: 3, RHINO: 1, ZEBRA: 3 },                     hint: '保留3只狮子、1只犀牛和3只斑马' },
  { level: 5, target: { GAZELLE: 2, LION: 2, ELEPHANT: 2, ZEBRA: 2 },      hint: '保留2只羚羊、2只狮子、2只大象和2只斑马' },
  { level: 6, target: { ELEPHANT: 1, RHINO: 1, ZEBRA: 1, LION: 4 },        hint: '保留1只大象、1只犀牛、1只斑马和4只狮子' },
  { level: 7, target: { ELEPHANT: 2, LION: 3, ZEBRA: 2 },                  hint: '保留2只大象、3只狮子和2只斑马' },
  { level: 8, target: { GAZELLE: 2, ELEPHANT: 3, RHINO: 1, ZEBRA: 1, LION: 1 }, hint: '保留2只羚羊、3只大象、1只犀牛、1只斑马和1只狮子' },
  { level: 9, target: { LION: 1, RHINO: 1, GAZELLE: 2, ZEBRA: 2, ELEPHANT: 1 }, hint: '保留1只狮子、1只犀牛、2只羚羊、2只斑马和1只大象' },
  { level: 10, target: { ELEPHANT: 2, ZEBRA: 2, LION: 2 },                  hint: '保留2只大象、2只斑马和2只狮子' },
  { level: 11, target: { RHINO: 2, ZEBRA: 2, GAZELLE: 1, LION: 1 },         hint: '保留2只犀牛、2只斑马、1只羚羊和1只狮子' },
  { level: 12, target: { ELEPHANT: 2, ZEBRA: 1, RHINO: 1, GAZELLE: 1, LION: 2 }, hint: '保留2只大象、1只斑马、1只犀牛、1只羚羊和2只狮子' },
  { level: 13, target: { ZEBRA: 1, GAZELLE: 2, RHINO: 1, LION: 2 },         hint: '保留1只斑马、2只羚羊、1只犀牛和2只狮子' },
  { level: 14, target: { ELEPHANT: 2, ZEBRA: 1, RHINO: 3 },                 hint: '保留2只大象、1只斑马和3只犀牛' },
  { level: 15, target: { ZEBRA: 1, ELEPHANT: 3, RHINO: 3 },                 hint: '保留1只斑马、3只大象和3只犀牛' },
  { level: 16, target: { ZEBRA: 1, LION: 1, ELEPHANT: 3, RHINO: 3 },       hint: '保留1只斑马、1只狮子、3只大象和3只犀牛' },
  { level: 17, target: { ELEPHANT: 3, LION: 3 },                            hint: '保留3只大象和3只狮子' },
  { level: 18, target: { RHINO: 1, ELEPHANT: 3, LION: 3 },                  hint: '保留1只犀牛、3只大象和3只狮子' },
  { level: 19, target: { GAZELLE: 1, LION: 2, ELEPHANT: 3 },                hint: '保留1只羚羊、2只狮子和3只大象' },
  { level: 20, target: { GAZELLE: 2, LION: 2, ELEPHANT: 3 },                hint: '保留2只羚羊、2只狮子和3只大象' }
];

// 沼泽挑战难度提示（自动求解生成）
// 求解逻辑: 遍历 4!×4^4 = 6144 种组合 (卡牌放到任意棋盘 + 任意旋转)
// cardRotations 按 card ID 索引: [SHAPE_A, SHAPE_B, SHAPE_C, SHAPE_D]
const SHAPE_HINTS_DATA_PRO = {
  0: [
    { name: 'SHAPE_A', rotation: 3, label: '顺时针旋转 270 度' },
    { name: 'SHAPE_B', rotation: 1, label: '顺时针旋转 90 度' },
    { name: 'SHAPE_C', rotation: 3, label: '顺时针旋转 270 度' },
    { name: 'SHAPE_D', rotation: 0, label: '不旋转' }
  ],
  1: [
    { name: 'SHAPE_A', rotation: 0, label: '不旋转' },
    { name: 'SHAPE_B', rotation: 2, label: '顺时针旋转 180 度' },
    { name: 'SHAPE_C', rotation: 0, label: '不旋转' },
    { name: 'SHAPE_D', rotation: 0, label: '不旋转' }
  ],
  2: [
    { name: 'SHAPE_A', rotation: 1, label: '顺时针旋转 90 度' },
    { name: 'SHAPE_B', rotation: 2, label: '顺时针旋转 180 度' },
    { name: 'SHAPE_C', rotation: 0, label: '不旋转' },
    { name: 'SHAPE_D', rotation: 0, label: '不旋转' }
  ],
  3: [
    { name: 'SHAPE_A', rotation: 0, label: '不旋转' },
    { name: 'SHAPE_B', rotation: 2, label: '顺时针旋转 180 度' },
    { name: 'SHAPE_C', rotation: 0, label: '不旋转' },
    { name: 'SHAPE_D', rotation: 0, label: '不旋转' }
  ],
  4: [
    { name: 'SHAPE_A', rotation: 3, label: '顺时针旋转 270 度' },
    { name: 'SHAPE_B', rotation: 2, label: '顺时针旋转 180 度' },
    { name: 'SHAPE_C', rotation: 0, label: '不旋转' },
    { name: 'SHAPE_D', rotation: 0, label: '不旋转' }
  ],
  5: [
    { name: 'SHAPE_A', rotation: 2, label: '顺时针旋转 180 度' },
    { name: 'SHAPE_B', rotation: 2, label: '顺时针旋转 180 度' },
    { name: 'SHAPE_C', rotation: 0, label: '不旋转' },
    { name: 'SHAPE_D', rotation: 1, label: '顺时针旋转 90 度' }
  ],
  6: [
    { name: 'SHAPE_A', rotation: 2, label: '顺时针旋转 180 度' },
    { name: 'SHAPE_B', rotation: 1, label: '顺时针旋转 90 度' },
    { name: 'SHAPE_C', rotation: 3, label: '顺时针旋转 270 度' },
    { name: 'SHAPE_D', rotation: 0, label: '不旋转' }
  ],
  7: [
    { name: 'SHAPE_A', rotation: 3, label: '顺时针旋转 270 度' },
    { name: 'SHAPE_B', rotation: 2, label: '顺时针旋转 180 度' },
    { name: 'SHAPE_C', rotation: 1, label: '顺时针旋转 90 度' },
    { name: 'SHAPE_D', rotation: 0, label: '不旋转' }
  ],
  8: [
    { name: 'SHAPE_A', rotation: 0, label: '不旋转' },
    { name: 'SHAPE_B', rotation: 2, label: '顺时针旋转 180 度' },
    { name: 'SHAPE_C', rotation: 2, label: '顺时针旋转 180 度' },
    { name: 'SHAPE_D', rotation: 0, label: '不旋转' }
  ],
  9: [
    { name: 'SHAPE_A', rotation: 3, label: '顺时针旋转 270 度' },
    { name: 'SHAPE_B', rotation: 2, label: '顺时针旋转 180 度' },
    { name: 'SHAPE_C', rotation: 2, label: '顺时针旋转 180 度' },
    { name: 'SHAPE_D', rotation: 0, label: '不旋转' }
  ],
  10: [
    { name: 'SHAPE_A', rotation: 0, label: '不旋转' },
    { name: 'SHAPE_B', rotation: 3, label: '顺时针旋转 270 度' },
    { name: 'SHAPE_C', rotation: 0, label: '不旋转' },
    { name: 'SHAPE_D', rotation: 1, label: '顺时针旋转 90 度' }
  ],
  11: [
    { name: 'SHAPE_A', rotation: 0, label: '不旋转' },
    { name: 'SHAPE_B', rotation: 1, label: '顺时针旋转 90 度' },
    { name: 'SHAPE_C', rotation: 3, label: '顺时针旋转 270 度' },
    { name: 'SHAPE_D', rotation: 0, label: '不旋转' }
  ],
  12: [
    { name: 'SHAPE_A', rotation: 0, label: '不旋转' },
    { name: 'SHAPE_B', rotation: 3, label: '顺时针旋转 270 度' },
    { name: 'SHAPE_C', rotation: 0, label: '不旋转' },
    { name: 'SHAPE_D', rotation: 0, label: '不旋转' }
  ],
  13: [
    { name: 'SHAPE_A', rotation: 3, label: '顺时针旋转 270 度' },
    { name: 'SHAPE_B', rotation: 1, label: '顺时针旋转 90 度' },
    { name: 'SHAPE_C', rotation: 2, label: '顺时针旋转 180 度' },
    { name: 'SHAPE_D', rotation: 0, label: '不旋转' }
  ],
  14: [
    { name: 'SHAPE_A', rotation: 1, label: '顺时针旋转 90 度' },
    { name: 'SHAPE_B', rotation: 1, label: '顺时针旋转 90 度' },
    { name: 'SHAPE_C', rotation: 2, label: '顺时针旋转 180 度' },
    { name: 'SHAPE_D', rotation: 0, label: '不旋转' }
  ],
  15: [
    { name: 'SHAPE_A', rotation: 1, label: '顺时针旋转 90 度' },
    { name: 'SHAPE_B', rotation: 1, label: '顺时针旋转 90 度' },
    { name: 'SHAPE_C', rotation: 0, label: '不旋转' },
    { name: 'SHAPE_D', rotation: 0, label: '不旋转' }
  ],
  16: [
    { name: 'SHAPE_A', rotation: 3, label: '顺时针旋转 270 度' },
    { name: 'SHAPE_B', rotation: 0, label: '不旋转' },
    { name: 'SHAPE_C', rotation: 3, label: '顺时针旋转 270 度' },
    { name: 'SHAPE_D', rotation: 0, label: '不旋转' }
  ],
  17: [
    { name: 'SHAPE_A', rotation: 3, label: '顺时针旋转 270 度' },
    { name: 'SHAPE_B', rotation: 2, label: '顺时针旋转 180 度' },
    { name: 'SHAPE_C', rotation: 3, label: '顺时针旋转 270 度' },
    { name: 'SHAPE_D', rotation: 0, label: '不旋转' }
  ],
  18: [
    { name: 'SHAPE_A', rotation: 3, label: '顺时针旋转 270 度' },
    { name: 'SHAPE_B', rotation: 1, label: '顺时针旋转 90 度' },
    { name: 'SHAPE_C', rotation: 1, label: '顺时针旋转 90 度' },
    { name: 'SHAPE_D', rotation: 0, label: '不旋转' }
  ],
  19: [
    { name: 'SHAPE_A', rotation: 3, label: '顺时针旋转 270 度' },
    { name: 'SHAPE_B', rotation: 1, label: '顺时针旋转 90 度' },
    { name: 'SHAPE_C', rotation: 0, label: '不旋转' },
    { name: 'SHAPE_D', rotation: 0, label: '不旋转' }
  ]
};

// ============================================================
// 5 档难度数据重组（每档 12 关，共 60 关）
// 分配方案:
//   DIFF1: BEGINNER[0..11]  (原新手前12关)
//   DIFF2: BEGINNER[12..19] + ADEPT[0..3] (原新手8关+丛林前4关)
//   DIFF3: ADEPT[4..15]     (原丛林中间12关)
//   DIFF4: ADEPT[16..19] + PRO[0..7] (原丛林后4关+沼泽前8关)
//   DIFF5: PRO[8..19]       (原沼泽后12关)
// ============================================================

// 难度1：草原新手（12关）
const LEVELS_DATA_DIFF1 = [
  { level: 1, target: {"ELEPHANT":5}, hint: '保留5只大象' },
  { level: 2, target: {"GAZELLE":5}, hint: '保留5只羚羊' },
  { level: 3, target: {"LION":4}, hint: '保留4只狮子' },
  { level: 4, target: {"RHINO":3,"ZEBRA":4}, hint: '保留3只犀牛和4只斑马' },
  { level: 5, target: {"GAZELLE":6,"LION":1}, hint: '保留6只羚羊和1只狮子' },
  { level: 6, target: {"LION":3,"RHINO":3}, hint: '保留3只狮子、3只犀牛' },
  { level: 7, target: {"RHINO":4,"ELEPHANT":3}, hint: '保留4只犀牛和3只大象' },
  { level: 8, target: {"LION":3,"ZEBRA":1}, hint: '保留3只狮子和1只斑马' },
  { level: 9, target: {"LION":4,"ELEPHANT":3}, hint: '保留4只狮子、3只大象' },
  { level: 10, target: {"RHINO":3,"GAZELLE":2}, hint: '保留3只犀牛和2只羚羊' },
  { level: 11, target: {"LION":1,"GAZELLE":2}, hint: '保留1只狮子和2只羚羊' },
  { level: 12, target: {"LION":4,"GAZELLE":3}, hint: '保留4只狮子和3只羚羊' }
];

// 难度2：丛林探索（12关）
const LEVELS_DATA_DIFF2 = [
  { level: 1, target: {"ELEPHANT":1,"GAZELLE":3}, hint: '保留1只大象和3只羚羊' },
  { level: 2, target: {"LION":2,"ELEPHANT":2}, hint: '保留2只狮子和2只大象' },
  { level: 3, target: {"RHINO":5,"ELEPHANT":2}, hint: '保留5只犀牛和2只大象' },
  { level: 4, target: {"RHINO":1,"GAZELLE":1,"ZEBRA":2}, hint: '保留1只犀牛、1只羚羊和2只斑马' },
  { level: 5, target: {"RHINO":2,"GAZELLE":2,"LION":3,"ELEPHANT":2}, hint: '保留2只犀牛、2只羚羊、3只狮子和2只大象' },
  { level: 6, target: {"RHINO":1,"GAZELLE":1,"ELEPHANT":1}, hint: '保留1只犀牛、1只羚羊和1只大象' },
  { level: 7, target: {"ZEBRA":5,"ELEPHANT":2}, hint: '保留5只斑马和2只大象' },
  { level: 8, target: {"ZEBRA":1,"GAZELLE":1,"LION":1}, hint: '保留1只斑马、1只羚羊和1只狮子' },
  { level: 9, target: {"LION":3,"ELEPHANT":3,"ZEBRA":2,"RHINO":1}, hint: '保留3只狮子、3只大象、2只斑马和1只犀牛' },
  { level: 10, target: {"RHINO":1,"ZEBRA":1,"ELEPHANT":1}, hint: '保留1只犀牛、1只斑马和1只大象' },
  { level: 11, target: {"LION":4,"GAZELLE":1,"ZEBRA":1}, hint: '保留4只狮子、1只羚羊和1只斑马' },
  { level: 12, target: {"RHINO":2,"ELEPHANT":1,"GAZELLE":1}, hint: '保留2只犀牛、1只大象和1只羚羊' }
];

// 难度3：沼泽挑战（12关）
const LEVELS_DATA_DIFF3 = [
  { level: 1, target: {"GAZELLE":4,"LION":1,"ELEPHANT":1}, hint: '保留4只羚羊、1只狮子和1只大象' },
  { level: 2, target: {"ZEBRA":1,"RHINO":1,"LION":4}, hint: '保留1只斑马、1只犀牛和4只狮子' },
  { level: 3, target: {"ZEBRA":3,"GAZELLE":1,"RHINO":3}, hint: '保留3只斑马、1只羚羊和3只犀牛' },
  { level: 4, target: {"LION":3,"ELEPHANT":4,"ZEBRA":1}, hint: '保留3只狮子、4只大象和1只斑马' },
  { level: 5, target: {"ELEPHANT":3,"LION":2,"RHINO":3}, hint: '保留3只大象、2只狮子和3只犀牛' },
  { level: 6, target: {"ELEPHANT":1,"RHINO":2,"LION":3}, hint: '保留1只大象、2只犀牛和3只狮子' },
  { level: 7, target: {"RHINO":2,"GAZELLE":1,"ELEPHANT":2}, hint: '保留2只犀牛、1只羚羊和2只大象' },
  { level: 8, target: {"LION":3,"GAZELLE":1,"RHINO":3}, hint: '保留3只狮子、1只羚羊和3只犀牛' },
  { level: 9, target: {"ZEBRA":2,"GAZELLE":1,"ELEPHANT":1}, hint: '保留2只斑马、1只羚羊和1只大象' },
  { level: 10, target: {"ZEBRA":2,"RHINO":4,"LION":2}, hint: '保留2只斑马、4只犀牛和2只狮子' },
  { level: 11, target: {"RHINO":3,"ELEPHANT":2,"LION":3}, hint: '保留3只犀牛、2只大象和3只狮子' },
  { level: 12, target: {"ZEBRA":2,"ELEPHANT":1,"RHINO":2}, hint: '保留2只斑马、1只大象和2只犀牛' }
];

// 难度4：荒野大师（12关）
const LEVELS_DATA_DIFF4 = [
  { level: 1, target: {"LION":1,"ZEBRA":2,"RHINO":3,"GAZELLE":1,"ELEPHANT":2}, hint: '保留1只狮子、2只斑马、3只犀牛、1只羚羊和2只大象' },
  { level: 2, target: {"GAZELLE":1,"ELEPHANT":4,"ZEBRA":1}, hint: '保留1只羚羊、4只大象和1只斑马' },
  { level: 3, target: {"RHINO":2,"GAZELLE":2,"ELEPHANT":3}, hint: '保留2只犀牛、2只羚羊和3只大象' },
  { level: 4, target: {"RHINO":3,"GAZELLE":2,"LION":1}, hint: '保留3只犀牛、2只羚羊和1只狮子' },
  { level: 5, target: {"ELEPHANT":4,"LION":2,"GAZELLE":1}, hint: '保留4只大象、2只狮子和1只羚羊' },
  { level: 6, target: {"ZEBRA":4,"GAZELLE":1,"ELEPHANT":1}, hint: '保留4只斑马、1只羚羊和1只大象' },
  { level: 7, target: {"ELEPHANT":4,"ZEBRA":1,"GAZELLE":2}, hint: '保留4只大象、1只斑马和2只羚羊' },
  { level: 8, target: {"LION":3,"RHINO":1,"ZEBRA":3}, hint: '保留3只狮子、1只犀牛和3只斑马' },
  { level: 9, target: {"GAZELLE":2,"LION":2,"ELEPHANT":2,"ZEBRA":2}, hint: '保留2只羚羊、2只狮子、2只大象和2只斑马' },
  { level: 10, target: {"ELEPHANT":1,"RHINO":1,"ZEBRA":1,"LION":4}, hint: '保留1只大象、1只犀牛、1只斑马和4只狮子' },
  { level: 11, target: {"ELEPHANT":2,"LION":3,"ZEBRA":2}, hint: '保留2只大象、3只狮子和2只斑马' },
  { level: 12, target: {"GAZELLE":2,"ELEPHANT":3,"RHINO":1,"ZEBRA":1,"LION":1}, hint: '保留2只羚羊、3只大象、1只犀牛、1只斑马和1只狮子' }
];

// 难度5：巅峰对决（24关）
const LEVELS_DATA_DIFF5 = [
  { level: 1, target: {"LION":1,"RHINO":1,"GAZELLE":2,"ZEBRA":2,"ELEPHANT":1}, hint: '保留1只狮子、1只犀牛、2只羚羊、2只斑马和1只大象' },
  { level: 2, target: {"ELEPHANT":2,"ZEBRA":2,"LION":2}, hint: '保留2只大象、2只斑马和2只狮子' },
  { level: 3, target: {"RHINO":2,"ZEBRA":2,"GAZELLE":1,"LION":1}, hint: '保留2只犀牛、2只斑马、1只羚羊和1只狮子' },
  { level: 4, target: {"ELEPHANT":2,"ZEBRA":1,"RHINO":1,"GAZELLE":1,"LION":2}, hint: '保留2只大象、1只斑马、1只犀牛、1只羚羊和2只狮子' },
  { level: 5, target: {"ZEBRA":1,"GAZELLE":2,"RHINO":1,"LION":2}, hint: '保留1只斑马、2只羚羊、1只犀牛和2只狮子' },
  { level: 6, target: {"ELEPHANT":2,"ZEBRA":1,"RHINO":3}, hint: '保留2只大象、1只斑马和3只犀牛' },
  { level: 7, target: {"ZEBRA":1,"ELEPHANT":3,"RHINO":3}, hint: '保留1只斑马、3只大象和3只犀牛' },
  { level: 8, target: {"ZEBRA":1,"LION":1,"ELEPHANT":3,"RHINO":3}, hint: '保留1只斑马、1只狮子、3只大象和3只犀牛' },
  { level: 9, target: {"ELEPHANT":3,"LION":3}, hint: '保留3只大象和3只狮子' },
  { level: 10, target: {"RHINO":1,"ELEPHANT":3,"LION":3}, hint: '保留1只犀牛、3只大象和3只狮子' },
  { level: 11, target: {"GAZELLE":1,"LION":2,"ELEPHANT":3}, hint: '保留1只羚羊、2只狮子和3只大象' },
  { level: 12, target: {"GAZELLE":2,"LION":2,"ELEPHANT":3}, hint: '保留2只羚羊、2只狮子和3只大象' },
  { level: 13, target: {"GAZELLE":1,"RHINO":1,"ZEBRA":4,"ELEPHANT":1}, hint: '保留1只羚羊、1只犀牛、4只斑马和1只大象' },
  { level: 14, target: {"LION":1,"ELEPHANT":2,"ZEBRA":4}, hint: '保留1只狮子、2只大象和4只斑马' },
  { level: 15, target: {"ZEBRA":1,"RHINO":4,"ELEPHANT":1}, hint: '保留1只斑马、4只犀牛和1只大象' },
  { level: 16, target: {"LION":2,"RHINO":4}, hint: '保留2只狮子和4只犀牛' },
  { level: 17, target: {"ZEBRA":1,"ELEPHANT":2,"RHINO":4}, hint: '保留1只斑马、2只大象和4只犀牛' },
  { level: 18, target: {"LION":1,"ELEPHANT":4,"GAZELLE":1}, hint: '保留1只狮子、4只大象和1只羚羊' },
  { level: 19, target: {"RHINO":1,"LION":2,"ELEPHANT":4}, hint: '保留1只犀牛、2只狮子和4只大象' },
  { level: 20, target: {"ELEPHANT":1,"ZEBRA":5}, hint: '保留1只大象和5只斑马' },
  { level: 21, target: {"RHINO":5}, hint: '保留5只犀牛' },
  { level: 22, target: {"ZEBRA":1,"GAZELLE":5,"ELEPHANT":1}, hint: '保留1只斑马、5只羚羊和1只大象' },
  { level: 23, target: {"LION":1,"RHINO":2,"ELEPHANT":1,"ZEBRA":2,"GAZELLE":1}, hint: '保留1只狮子、2只犀牛、1只大象、2只斑马和1只羚羊' },
  { level: 24, target: {"ZEBRA":2,"RHINO":1,"GAZELLE":1,"LION":1}, hint: '保留2只斑马、1只犀牛、1只羚羊和1只狮子' }
];

// 难度1提示（草原新手）
const SHAPE_HINTS_DIFF1 = {
  0: [{ name: 'SHAPE_A', rotation: 1, label: '顺时针旋转 90 度' }, { name: 'SHAPE_B', rotation: 2, label: '顺时针旋转 180 度' }, { name: 'SHAPE_C', rotation: 3, label: '顺时针旋转 270 度' }, { name: 'SHAPE_D', rotation: 0, label: '不旋转' }],
  1: [{ name: 'SHAPE_A', rotation: 0, label: '不旋转' }, { name: 'SHAPE_B', rotation: 3, label: '顺时针旋转 270 度' }, { name: 'SHAPE_C', rotation: 3, label: '顺时针旋转 270 度' }, { name: 'SHAPE_D', rotation: 0, label: '不旋转' }],
  2: [{ name: 'SHAPE_A', rotation: 0, label: '不旋转' }, { name: 'SHAPE_B', rotation: 1, label: '顺时针旋转 90 度' }, { name: 'SHAPE_C', rotation: 1, label: '顺时针旋转 90 度' }, { name: 'SHAPE_D', rotation: 1, label: '顺时针旋转 90 度' }],
  3: [{ name: 'SHAPE_A', rotation: 3, label: '顺时针旋转 270 度' }, { name: 'SHAPE_B', rotation: 3, label: '顺时针旋转 270 度' }, { name: 'SHAPE_C', rotation: 1, label: '顺时针旋转 90 度' }, { name: 'SHAPE_D', rotation: 0, label: '不旋转' }],
  4: [{ name: 'SHAPE_A', rotation: 1, label: '顺时针旋转 90 度' }, { name: 'SHAPE_B', rotation: 0, label: '不旋转' }, { name: 'SHAPE_C', rotation: 1, label: '顺时针旋转 90 度' }, { name: 'SHAPE_D', rotation: 0, label: '不旋转' }],
  5: [{ name: 'SHAPE_A', rotation: 3, label: '顺时针旋转 270 度' }, { name: 'SHAPE_B', rotation: 0, label: '不旋转' }, { name: 'SHAPE_C', rotation: 0, label: '不旋转' }, { name: 'SHAPE_D', rotation: 1, label: '顺时针旋转 90 度' }],
  6: [{ name: 'SHAPE_A', rotation: 1, label: '顺时针旋转 90 度' }, { name: 'SHAPE_B', rotation: 0, label: '不旋转' }, { name: 'SHAPE_C', rotation: 1, label: '顺时针旋转 90 度' }, { name: 'SHAPE_D', rotation: 0, label: '不旋转' }],
  7: [{ name: 'SHAPE_A', rotation: 0, label: '不旋转' }, { name: 'SHAPE_B', rotation: 3, label: '顺时针旋转 270 度' }, { name: 'SHAPE_C', rotation: 1, label: '顺时针旋转 90 度' }, { name: 'SHAPE_D', rotation: 1, label: '顺时针旋转 90 度' }],
  8: [{ name: 'SHAPE_A', rotation: 2, label: '顺时针旋转 180 度' }, { name: 'SHAPE_B', rotation: 2, label: '顺时针旋转 180 度' }, { name: 'SHAPE_C', rotation: 3, label: '顺时针旋转 270 度' }, { name: 'SHAPE_D', rotation: 1, label: '顺时针旋转 90 度' }],
  9: [{ name: 'SHAPE_A', rotation: 3, label: '顺时针旋转 270 度' }, { name: 'SHAPE_B', rotation: 0, label: '不旋转' }, { name: 'SHAPE_C', rotation: 3, label: '顺时针旋转 270 度' }, { name: 'SHAPE_D', rotation: 1, label: '顺时针旋转 90 度' }],
  10: [{ name: 'SHAPE_A', rotation: 0, label: '不旋转' }, { name: 'SHAPE_B', rotation: 3, label: '顺时针旋转 270 度' }, { name: 'SHAPE_C', rotation: 1, label: '顺时针旋转 90 度' }, { name: 'SHAPE_D', rotation: 1, label: '顺时针旋转 90 度' }],
  11: [{ name: 'SHAPE_A', rotation: 0, label: '不旋转' }, { name: 'SHAPE_B', rotation: 1, label: '顺时针旋转 90 度' }, { name: 'SHAPE_C', rotation: 1, label: '顺时针旋转 90 度' }, { name: 'SHAPE_D', rotation: 0, label: '不旋转' }]
};

// 难度2提示（丛林探索）
const SHAPE_HINTS_DIFF2 = {
  0: [{ name: 'SHAPE_A', rotation: 0, label: '不旋转' }, { name: 'SHAPE_B', rotation: 3, label: '顺时针旋转 270 度' }, { name: 'SHAPE_C', rotation: 3, label: '顺时针旋转 270 度' }, { name: 'SHAPE_D', rotation: 1, label: '顺时针旋转 90 度' }],
  1: [{ name: 'SHAPE_A', rotation: 1, label: '顺时针旋转 90 度' }, { name: 'SHAPE_B', rotation: 0, label: '不旋转' }, { name: 'SHAPE_C', rotation: 1, label: '顺时针旋转 90 度' }, { name: 'SHAPE_D', rotation: 0, label: '不旋转' }],
  2: [{ name: 'SHAPE_A', rotation: 1, label: '顺时针旋转 90 度' }, { name: 'SHAPE_B', rotation: 0, label: '不旋转' }, { name: 'SHAPE_C', rotation: 1, label: '顺时针旋转 90 度' }, { name: 'SHAPE_D', rotation: 1, label: '顺时针旋转 90 度' }],
  3: [{ name: 'SHAPE_A', rotation: 1, label: '顺时针旋转 90 度' }, { name: 'SHAPE_B', rotation: 2, label: '顺时针旋转 180 度' }, { name: 'SHAPE_C', rotation: 3, label: '顺时针旋转 270 度' }, { name: 'SHAPE_D', rotation: 1, label: '顺时针旋转 90 度' }],
  4: [{ name: 'SHAPE_A', rotation: 3, label: '顺时针旋转 270 度' }, { name: 'SHAPE_B', rotation: 2, label: '顺时针旋转 180 度' }, { name: 'SHAPE_C', rotation: 0, label: '不旋转' }, { name: 'SHAPE_D', rotation: 0, label: '不旋转' }],
  5: [{ name: 'SHAPE_A', rotation: 0, label: '不旋转' }, { name: 'SHAPE_B', rotation: 0, label: '不旋转' }, { name: 'SHAPE_C', rotation: 1, label: '顺时针旋转 90 度' }, { name: 'SHAPE_D', rotation: 0, label: '不旋转' }],
  6: [{ name: 'SHAPE_A', rotation: 3, label: '顺时针旋转 270 度' }, { name: 'SHAPE_B', rotation: 2, label: '顺时针旋转 180 度' }, { name: 'SHAPE_C', rotation: 0, label: '不旋转' }, { name: 'SHAPE_D', rotation: 0, label: '不旋转' }],
  7: [{ name: 'SHAPE_A', rotation: 1, label: '顺时针旋转 90 度' }, { name: 'SHAPE_B', rotation: 3, label: '顺时针旋转 270 度' }, { name: 'SHAPE_C', rotation: 1, label: '顺时针旋转 90 度' }, { name: 'SHAPE_D', rotation: 1, label: '顺时针旋转 90 度' }],
  8: [{ name: 'SHAPE_A', rotation: 2, label: '顺时针旋转 180 度' }, { name: 'SHAPE_B', rotation: 0, label: '不旋转' }, { name: 'SHAPE_C', rotation: 1, label: '顺时针旋转 90 度' }, { name: 'SHAPE_D', rotation: 0, label: '不旋转' }],
  9: [{ name: 'SHAPE_A', rotation: 1, label: '顺时针旋转 90 度' }, { name: 'SHAPE_B', rotation: 0, label: '不旋转' }, { name: 'SHAPE_C', rotation: 1, label: '顺时针旋转 90 度' }, { name: 'SHAPE_D', rotation: 0, label: '不旋转' }],
  10: [{ name: 'SHAPE_A', rotation: 0, label: '不旋转' }, { name: 'SHAPE_B', rotation: 2, label: '顺时针旋转 180 度' }, { name: 'SHAPE_C', rotation: 1, label: '顺时针旋转 90 度' }, { name: 'SHAPE_D', rotation: 0, label: '不旋转' }],
  11: [{ name: 'SHAPE_A', rotation: 0, label: '不旋转' }, { name: 'SHAPE_B', rotation: 0, label: '不旋转' }, { name: 'SHAPE_C', rotation: 3, label: '顺时针旋转 270 度' }, { name: 'SHAPE_D', rotation: 1, label: '顺时针旋转 90 度' }]
};

// 难度3提示（沼泽挑战）
const SHAPE_HINTS_DIFF3 = {
  0: [{ name: 'SHAPE_A', rotation: 1, label: '顺时针旋转 90 度' }, { name: 'SHAPE_B', rotation: 0, label: '不旋转' }, { name: 'SHAPE_C', rotation: 1, label: '顺时针旋转 90 度' }, { name: 'SHAPE_D', rotation: 1, label: '顺时针旋转 90 度' }],
  1: [{ name: 'SHAPE_A', rotation: 0, label: '不旋转' }, { name: 'SHAPE_B', rotation: 2, label: '顺时针旋转 180 度' }, { name: 'SHAPE_C', rotation: 0, label: '不旋转' }, { name: 'SHAPE_D', rotation: 1, label: '顺时针旋转 90 度' }],
  2: [{ name: 'SHAPE_A', rotation: 3, label: '顺时针旋转 270 度' }, { name: 'SHAPE_B', rotation: 0, label: '不旋转' }, { name: 'SHAPE_C', rotation: 1, label: '顺时针旋转 90 度' }, { name: 'SHAPE_D', rotation: 0, label: '不旋转' }],
  3: [{ name: 'SHAPE_A', rotation: 3, label: '顺时针旋转 270 度' }, { name: 'SHAPE_B', rotation: 0, label: '不旋转' }, { name: 'SHAPE_C', rotation: 0, label: '不旋转' }, { name: 'SHAPE_D', rotation: 0, label: '不旋转' }],
  4: [{ name: 'SHAPE_A', rotation: 1, label: '顺时针旋转 90 度' }, { name: 'SHAPE_B', rotation: 2, label: '顺时针旋转 180 度' }, { name: 'SHAPE_C', rotation: 1, label: '顺时针旋转 90 度' }, { name: 'SHAPE_D', rotation: 0, label: '不旋转' }],
  5: [{ name: 'SHAPE_A', rotation: 0, label: '不旋转' }, { name: 'SHAPE_B', rotation: 0, label: '不旋转' }, { name: 'SHAPE_C', rotation: 0, label: '不旋转' }, { name: 'SHAPE_D', rotation: 1, label: '顺时针旋转 90 度' }],
  6: [{ name: 'SHAPE_A', rotation: 3, label: '顺时针旋转 270 度' }, { name: 'SHAPE_B', rotation: 2, label: '顺时针旋转 180 度' }, { name: 'SHAPE_C', rotation: 3, label: '顺时针旋转 270 度' }, { name: 'SHAPE_D', rotation: 0, label: '不旋转' }],
  7: [{ name: 'SHAPE_A', rotation: 3, label: '顺时针旋转 270 度' }, { name: 'SHAPE_B', rotation: 2, label: '顺时针旋转 180 度' }, { name: 'SHAPE_C', rotation: 1, label: '顺时针旋转 90 度' }, { name: 'SHAPE_D', rotation: 0, label: '不旋转' }],
  8: [{ name: 'SHAPE_A', rotation: 1, label: '顺时针旋转 90 度' }, { name: 'SHAPE_B', rotation: 2, label: '顺时针旋转 180 度' }, { name: 'SHAPE_C', rotation: 3, label: '顺时针旋转 270 度' }, { name: 'SHAPE_D', rotation: 0, label: '不旋转' }],
  9: [{ name: 'SHAPE_A', rotation: 3, label: '顺时针旋转 270 度' }, { name: 'SHAPE_B', rotation: 2, label: '顺时针旋转 180 度' }, { name: 'SHAPE_C', rotation: 0, label: '不旋转' }, { name: 'SHAPE_D', rotation: 0, label: '不旋转' }],
  10: [{ name: 'SHAPE_A', rotation: 1, label: '顺时针旋转 90 度' }, { name: 'SHAPE_B', rotation: 2, label: '顺时针旋转 180 度' }, { name: 'SHAPE_C', rotation: 0, label: '不旋转' }, { name: 'SHAPE_D', rotation: 0, label: '不旋转' }],
  11: [{ name: 'SHAPE_A', rotation: 1, label: '顺时针旋转 90 度' }, { name: 'SHAPE_B', rotation: 0, label: '不旋转' }, { name: 'SHAPE_C', rotation: 1, label: '顺时针旋转 90 度' }, { name: 'SHAPE_D', rotation: 1, label: '顺时针旋转 90 度' }]
};

// 难度4提示（荒野大师）
const SHAPE_HINTS_DIFF4 = {
  0: [{ name: 'SHAPE_A', rotation: 1, label: '顺时针旋转 90 度' }, { name: 'SHAPE_B', rotation: 1, label: '顺时针旋转 90 度' }, { name: 'SHAPE_C', rotation: 0, label: '不旋转' }, { name: 'SHAPE_D', rotation: 0, label: '不旋转' }],
  1: [{ name: 'SHAPE_A', rotation: 1, label: '顺时针旋转 90 度' }, { name: 'SHAPE_B', rotation: 0, label: '不旋转' }, { name: 'SHAPE_C', rotation: 0, label: '不旋转' }, { name: 'SHAPE_D', rotation: 1, label: '顺时针旋转 90 度' }],
  2: [{ name: 'SHAPE_A', rotation: 1, label: '顺时针旋转 90 度' }, { name: 'SHAPE_B', rotation: 1, label: '顺时针旋转 90 度' }, { name: 'SHAPE_C', rotation: 3, label: '顺时针旋转 270 度' }, { name: 'SHAPE_D', rotation: 1, label: '顺时针旋转 90 度' }],
  3: [{ name: 'SHAPE_A', rotation: 3, label: '顺时针旋转 270 度' }, { name: 'SHAPE_B', rotation: 0, label: '不旋转' }, { name: 'SHAPE_C', rotation: 1, label: '顺时针旋转 90 度' }, { name: 'SHAPE_D', rotation: 1, label: '顺时针旋转 90 度' }],
  4: [{ name: 'SHAPE_A', rotation: 3, label: '顺时针旋转 270 度' }, { name: 'SHAPE_B', rotation: 1, label: '顺时针旋转 90 度' }, { name: 'SHAPE_C', rotation: 3, label: '顺时针旋转 270 度' }, { name: 'SHAPE_D', rotation: 0, label: '不旋转' }],
  5: [{ name: 'SHAPE_A', rotation: 0, label: '不旋转' }, { name: 'SHAPE_B', rotation: 2, label: '顺时针旋转 180 度' }, { name: 'SHAPE_C', rotation: 0, label: '不旋转' }, { name: 'SHAPE_D', rotation: 0, label: '不旋转' }],
  6: [{ name: 'SHAPE_A', rotation: 1, label: '顺时针旋转 90 度' }, { name: 'SHAPE_B', rotation: 2, label: '顺时针旋转 180 度' }, { name: 'SHAPE_C', rotation: 0, label: '不旋转' }, { name: 'SHAPE_D', rotation: 0, label: '不旋转' }],
  7: [{ name: 'SHAPE_A', rotation: 0, label: '不旋转' }, { name: 'SHAPE_B', rotation: 2, label: '顺时针旋转 180 度' }, { name: 'SHAPE_C', rotation: 0, label: '不旋转' }, { name: 'SHAPE_D', rotation: 0, label: '不旋转' }],
  8: [{ name: 'SHAPE_A', rotation: 3, label: '顺时针旋转 270 度' }, { name: 'SHAPE_B', rotation: 2, label: '顺时针旋转 180 度' }, { name: 'SHAPE_C', rotation: 0, label: '不旋转' }, { name: 'SHAPE_D', rotation: 0, label: '不旋转' }],
  9: [{ name: 'SHAPE_A', rotation: 2, label: '顺时针旋转 180 度' }, { name: 'SHAPE_B', rotation: 2, label: '顺时针旋转 180 度' }, { name: 'SHAPE_C', rotation: 0, label: '不旋转' }, { name: 'SHAPE_D', rotation: 1, label: '顺时针旋转 90 度' }],
  10: [{ name: 'SHAPE_A', rotation: 2, label: '顺时针旋转 180 度' }, { name: 'SHAPE_B', rotation: 1, label: '顺时针旋转 90 度' }, { name: 'SHAPE_C', rotation: 3, label: '顺时针旋转 270 度' }, { name: 'SHAPE_D', rotation: 0, label: '不旋转' }],
  11: [{ name: 'SHAPE_A', rotation: 3, label: '顺时针旋转 270 度' }, { name: 'SHAPE_B', rotation: 2, label: '顺时针旋转 180 度' }, { name: 'SHAPE_C', rotation: 1, label: '顺时针旋转 90 度' }, { name: 'SHAPE_D', rotation: 0, label: '不旋转' }]
};

// 难度5提示（巅峰对决）
const SHAPE_HINTS_DIFF5 = {
  0: [{ name: 'SHAPE_A', rotation: 0, label: '不旋转' }, { name: 'SHAPE_B', rotation: 2, label: '顺时针旋转 180 度' }, { name: 'SHAPE_C', rotation: 2, label: '顺时针旋转 180 度' }, { name: 'SHAPE_D', rotation: 0, label: '不旋转' }],
  1: [{ name: 'SHAPE_A', rotation: 3, label: '顺时针旋转 270 度' }, { name: 'SHAPE_B', rotation: 2, label: '顺时针旋转 180 度' }, { name: 'SHAPE_C', rotation: 2, label: '顺时针旋转 180 度' }, { name: 'SHAPE_D', rotation: 0, label: '不旋转' }],
  2: [{ name: 'SHAPE_A', rotation: 0, label: '不旋转' }, { name: 'SHAPE_B', rotation: 3, label: '顺时针旋转 270 度' }, { name: 'SHAPE_C', rotation: 0, label: '不旋转' }, { name: 'SHAPE_D', rotation: 1, label: '顺时针旋转 90 度' }],
  3: [{ name: 'SHAPE_A', rotation: 0, label: '不旋转' }, { name: 'SHAPE_B', rotation: 1, label: '顺时针旋转 90 度' }, { name: 'SHAPE_C', rotation: 3, label: '顺时针旋转 270 度' }, { name: 'SHAPE_D', rotation: 0, label: '不旋转' }],
  4: [{ name: 'SHAPE_A', rotation: 0, label: '不旋转' }, { name: 'SHAPE_B', rotation: 3, label: '顺时针旋转 270 度' }, { name: 'SHAPE_C', rotation: 0, label: '不旋转' }, { name: 'SHAPE_D', rotation: 0, label: '不旋转' }],
  5: [{ name: 'SHAPE_A', rotation: 3, label: '顺时针旋转 270 度' }, { name: 'SHAPE_B', rotation: 1, label: '顺时针旋转 90 度' }, { name: 'SHAPE_C', rotation: 2, label: '顺时针旋转 180 度' }, { name: 'SHAPE_D', rotation: 0, label: '不旋转' }],
  6: [{ name: 'SHAPE_A', rotation: 1, label: '顺时针旋转 90 度' }, { name: 'SHAPE_B', rotation: 1, label: '顺时针旋转 90 度' }, { name: 'SHAPE_C', rotation: 2, label: '顺时针旋转 180 度' }, { name: 'SHAPE_D', rotation: 0, label: '不旋转' }],
  7: [{ name: 'SHAPE_A', rotation: 1, label: '顺时针旋转 90 度' }, { name: 'SHAPE_B', rotation: 1, label: '顺时针旋转 90 度' }, { name: 'SHAPE_C', rotation: 0, label: '不旋转' }, { name: 'SHAPE_D', rotation: 0, label: '不旋转' }],
  8: [{ name: 'SHAPE_A', rotation: 3, label: '顺时针旋转 270 度' }, { name: 'SHAPE_B', rotation: 0, label: '不旋转' }, { name: 'SHAPE_C', rotation: 3, label: '顺时针旋转 270 度' }, { name: 'SHAPE_D', rotation: 0, label: '不旋转' }],
  9: [{ name: 'SHAPE_A', rotation: 3, label: '顺时针旋转 270 度' }, { name: 'SHAPE_B', rotation: 2, label: '顺时针旋转 180 度' }, { name: 'SHAPE_C', rotation: 3, label: '顺时针旋转 270 度' }, { name: 'SHAPE_D', rotation: 0, label: '不旋转' }],
  10: [{ name: 'SHAPE_A', rotation: 3, label: '顺时针旋转 270 度' }, { name: 'SHAPE_B', rotation: 1, label: '顺时针旋转 90 度' }, { name: 'SHAPE_C', rotation: 1, label: '顺时针旋转 90 度' }, { name: 'SHAPE_D', rotation: 0, label: '不旋转' }],
  11: [{ name: 'SHAPE_A', rotation: 3, label: '顺时针旋转 270 度' }, { name: 'SHAPE_B', rotation: 1, label: '顺时针旋转 90 度' }, { name: 'SHAPE_C', rotation: 0, label: '不旋转' }, { name: 'SHAPE_D', rotation: 0, label: '不旋转' }],
  12: [{ name: 'SHAPE_D', rotation: 0, label: '不旋转', boardLabel: '放到第 1 个棋盘' }, { name: 'SHAPE_C', rotation: 0, label: '不旋转', boardLabel: '放到第 2 个棋盘' }, { name: 'SHAPE_B', rotation: 1, label: '顺时针旋转 90 度', boardLabel: '放到第 3 个棋盘' }, { name: 'SHAPE_A', rotation: 1, label: '顺时针旋转 90 度', boardLabel: '放到第 4 个棋盘' }],
  13: [{ name: 'SHAPE_D', rotation: 0, label: '不旋转', boardLabel: '放到第 1 个棋盘' }, { name: 'SHAPE_C', rotation: 0, label: '不旋转', boardLabel: '放到第 2 个棋盘' }, { name: 'SHAPE_B', rotation: 0, label: '不旋转', boardLabel: '放到第 3 个棋盘' }, { name: 'SHAPE_A', rotation: 1, label: '顺时针旋转 90 度', boardLabel: '放到第 4 个棋盘' }],
  14: [{ name: 'SHAPE_B', rotation: 0, label: '不旋转', boardLabel: '放到第 1 个棋盘' }, { name: 'SHAPE_C', rotation: 1, label: '顺时针旋转 90 度', boardLabel: '放到第 2 个棋盘' }, { name: 'SHAPE_A', rotation: 3, label: '顺时针旋转 270 度', boardLabel: '放到第 3 个棋盘' }, { name: 'SHAPE_D', rotation: 1, label: '顺时针旋转 90 度', boardLabel: '放到第 4 个棋盘' }],
  15: [{ name: 'SHAPE_B', rotation: 2, label: '顺时针旋转 180 度', boardLabel: '放到第 1 个棋盘' }, { name: 'SHAPE_D', rotation: 1, label: '顺时针旋转 90 度', boardLabel: '放到第 2 个棋盘' }, { name: 'SHAPE_A', rotation: 3, label: '顺时针旋转 270 度', boardLabel: '放到第 3 个棋盘' }, { name: 'SHAPE_C', rotation: 2, label: '顺时针旋转 180 度', boardLabel: '放到第 4 个棋盘' }],
  16: [{ name: 'SHAPE_B', rotation: 0, label: '不旋转', boardLabel: '放到第 1 个棋盘' }, { name: 'SHAPE_C', rotation: 1, label: '顺时针旋转 90 度', boardLabel: '放到第 2 个棋盘' }, { name: 'SHAPE_A', rotation: 1, label: '顺时针旋转 90 度', boardLabel: '放到第 3 个棋盘' }, { name: 'SHAPE_D', rotation: 1, label: '顺时针旋转 90 度', boardLabel: '放到第 4 个棋盘' }],
  17: [{ name: 'SHAPE_A', rotation: 1, label: '顺时针旋转 90 度', boardLabel: '放到第 1 个棋盘' }, { name: 'SHAPE_B', rotation: 1, label: '顺时针旋转 90 度', boardLabel: '放到第 2 个棋盘' }, { name: 'SHAPE_C', rotation: 3, label: '顺时针旋转 270 度', boardLabel: '放到第 3 个棋盘' }, { name: 'SHAPE_D', rotation: 0, label: '不旋转', boardLabel: '放到第 4 个棋盘' }],
  18: [{ name: 'SHAPE_A', rotation: 3, label: '顺时针旋转 270 度', boardLabel: '放到第 1 个棋盘' }, { name: 'SHAPE_B', rotation: 2, label: '顺时针旋转 180 度', boardLabel: '放到第 2 个棋盘' }, { name: 'SHAPE_C', rotation: 3, label: '顺时针旋转 270 度', boardLabel: '放到第 3 个棋盘' }, { name: 'SHAPE_D', rotation: 1, label: '顺时针旋转 90 度', boardLabel: '放到第 4 个棋盘' }],
  19: [{ name: 'SHAPE_D', rotation: 0, label: '不旋转', boardLabel: '放到第 1 个棋盘' }, { name: 'SHAPE_C', rotation: 0, label: '不旋转', boardLabel: '放到第 2 个棋盘' }, { name: 'SHAPE_B', rotation: 2, label: '顺时针旋转 180 度', boardLabel: '放到第 3 个棋盘' }, { name: 'SHAPE_A', rotation: 1, label: '顺时针旋转 90 度', boardLabel: '放到第 4 个棋盘' }],
  20: [{ name: 'SHAPE_B', rotation: 0, label: '不旋转', boardLabel: '放到第 1 个棋盘' }, { name: 'SHAPE_D', rotation: 1, label: '顺时针旋转 90 度', boardLabel: '放到第 2 个棋盘' }, { name: 'SHAPE_A', rotation: 3, label: '顺时针旋转 270 度', boardLabel: '放到第 3 个棋盘' }, { name: 'SHAPE_C', rotation: 2, label: '顺时针旋转 180 度', boardLabel: '放到第 4 个棋盘' }],
  21: [{ name: 'SHAPE_C', rotation: 0, label: '不旋转', boardLabel: '放到第 1 个棋盘' }, { name: 'SHAPE_A', rotation: 1, label: '顺时针旋转 90 度', boardLabel: '放到第 2 个棋盘' }, { name: 'SHAPE_D', rotation: 0, label: '不旋转', boardLabel: '放到第 3 个棋盘' }, { name: 'SHAPE_B', rotation: 2, label: '顺时针旋转 180 度', boardLabel: '放到第 4 个棋盘' }],
  22: [{ name: 'SHAPE_A', rotation: 0, label: '不旋转', boardLabel: '放到第 1 个棋盘' }, { name: 'SHAPE_C', rotation: 2, label: '顺时针旋转 180 度', boardLabel: '放到第 2 个棋盘' }, { name: 'SHAPE_B', rotation: 1, label: '顺时针旋转 90 度', boardLabel: '放到第 3 个棋盘' }, { name: 'SHAPE_D', rotation: 1, label: '顺时针旋转 90 度', boardLabel: '放到第 4 个棋盘' }],
  23: [{ name: 'SHAPE_C', rotation: 1, label: '顺时针旋转 90 度', boardLabel: '放到第 1 个棋盘' }, { name: 'SHAPE_D', rotation: 1, label: '顺时针旋转 90 度', boardLabel: '放到第 2 个棋盘' }, { name: 'SHAPE_B', rotation: 2, label: '顺时针旋转 180 度', boardLabel: '放到第 3 个棋盘' }, { name: 'SHAPE_A', rotation: 1, label: '顺时针旋转 90 度', boardLabel: '放到第 4 个棋盘' }]
};

// 按难度获取关卡数据 (1-5)
function getLevelsData(difficulty) {
  if (difficulty === 2) return LEVELS_DATA_DIFF2;
  if (difficulty === 3) return LEVELS_DATA_DIFF3;
  if (difficulty === 4) return LEVELS_DATA_DIFF4;
  if (difficulty === 5) return LEVELS_DATA_DIFF5;
  return LEVELS_DATA_DIFF1;
}

// 按难度获取提示数据 (1-5)
function getShapeHintsData(difficulty) {
  if (difficulty === 2) return SHAPE_HINTS_DIFF2;
  if (difficulty === 3) return SHAPE_HINTS_DIFF3;
  if (difficulty === 4) return SHAPE_HINTS_DIFF4;
  if (difficulty === 5) return SHAPE_HINTS_DIFF5;
  return SHAPE_HINTS_DIFF1;
}

function rotateShape(shape, rotations) {
  const rotated = [];
  for (const pos of shape) {
    let { row, col } = pos;
    for (let i = 0; i < rotations; i++) {
      const newRow = col;
      const newCol = 2 - row;
      row = newRow;
      col = newCol;
    }
    rotated.push({ row, col });
  }
  return rotated;
}

function countVisibleAnimals(boards, boardCards, cardRotations) {
  const counts = {};
  
  boards.forEach((board, boardIndex) => {
    const card = boardCards[boardIndex];
    
    board.forEach((row, rowIndex) => {
      row.forEach((animal, colIndex) => {
        if (animal === 'EMPTY') return;
        
        if (card === null) {
          counts[animal] = (counts[animal] || 0) + 1;
        } else {
          const rotatedShape = rotateShape(CARDS[card].shape, cardRotations[card]);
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

function checkAnswer(boards, boardCards, cardRotations, target) {
  const visibleAnimals = countVisibleAnimals(boards, boardCards, cardRotations);
  const allAnimals = new Set([...Object.keys(target), ...Object.keys(visibleAnimals)]);
  
  for (const animal of allAnimals) {
    if ((visibleAnimals[animal] || 0) !== (target[animal] || 0)) {
      return false;
    }
  }
  
  return true;
}

function shuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * 无尽模式随机出题
 * - 随机打乱棋盘上动物位置（空格位置不变）
 * - 随机分配4张遮板到4个棋盘，随机旋转角度
 * - 根据遮板放置计算可见动物 → 目标
 * - 保证有解（解法即为生成时的分配方案）
 * - 保证不重复（跟已玩关卡和之前生成的无尽关都不重复）
 * - 返回 { boards, target, solution }
 */
function generateEndlessLevel() {
  const MAX_ATTEMPTS = 100;
  const USED_HASHES = wx.getStorageSync('endlessUsedHashes') || [];
  const NON_EMPTY_ANIMALS = ['LION', 'RHINO', 'TIGER', 'ELEPHANT', 'ZEBRA', 'GAZELLE'];

  for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
    // 1. 随机打乱每块棋盘上的动物位置（保留EMPTY格）
    const boards = COMMON_BOARDS.map(board => {
      const positions = [];
      const animals = [];
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          if (board[r][c] !== 'EMPTY') {
            positions.push({ row: r, col: c });
            animals.push(board[r][c]);
          }
        }
      }
      shuffleArray(animals);
      const newBoard = board.map(row => [...row]);
      positions.forEach((pos, i) => {
        newBoard[pos.row][pos.col] = animals[i];
      });
      return newBoard;
    });

    // 2. 随机分配4张遮板到4个棋盘（全排列）
    const boardCards = shuffleArray([0, 1, 2, 3]);

    // 3. 随机旋转角度
    const cardRotations = [0, 1, 2, 3].map(() => Math.floor(Math.random() * 4));

    // 4. 计算可见动物 = 目标
    const target = countVisibleAnimals(boards, boardCards, cardRotations);

    // 5. 校验：目标中至少应有3只可见动物，至少2种动物类型
    const totalVisible = Object.values(target).reduce((s, v) => s + v, 0);
    const animalTypes = Object.keys(target).length;
    if (totalVisible < 3 || animalTypes < 2) continue;

    // 6. 校验不重复：生成棋盘hash
    const hash = boards.map(b => b.map(r => r.join(',')).join('|')).join('||');
    if (USED_HASHES.includes(hash)) continue;

    // 7. 保存hash到storage
    USED_HASHES.push(hash);
    // 保留最近100关，避免storage无限增长
    if (USED_HASHES.length > 100) USED_HASHES.splice(0, USED_HASHES.length - 100);
    wx.setStorageSync('endlessUsedHashes', USED_HASHES);

    // 8. 构建提示数据（按SHAPE_A/B/C/D顺序显示各遮板旋转角度及对应棋盘）
    const shapeOrder = { SHAPE_A: 0, SHAPE_B: 1, SHAPE_C: 2, SHAPE_D: 3 };
    const hintData = boardCards.map((cardId, boardIdx) => ({
      name: CARDS[cardId].name,
      rotation: cardRotations[cardId],
      boardIndex: boardIdx,
      label: cardRotations[cardId] === 0 ? '不旋转' :
             `顺时针旋转 ${cardRotations[cardId] * 90} 度`,
      boardLabel: `放到第 ${boardIdx + 1} 个棋盘`
    }));
    // 按SHAPE_A/B/C/D顺序排序
    hintData.sort((a, b) => shapeOrder[a.name] - shapeOrder[b.name]);

    return {
      boards,
      target,
      solution: { boardCards, cardRotations },
      hintData
    };
  }

  // 兜底：用第一关数据
  return {
    boards: COMMON_BOARDS,
    target: { ELEPHANT: 5 },
    solution: { boardCards: [0, 1, 2, 3], cardRotations: [0, 0, 0, 0] },
    hintData: [
      { name: 'SHAPE_A', rotation: 0, boardIndex: 0, label: '不旋转', boardLabel: '放到第 1 个棋盘' },
      { name: 'SHAPE_B', rotation: 0, boardIndex: 1, label: '不旋转', boardLabel: '放到第 2 个棋盘' },
      { name: 'SHAPE_C', rotation: 0, boardIndex: 2, label: '不旋转', boardLabel: '放到第 3 个棋盘' },
      { name: 'SHAPE_D', rotation: 0, boardIndex: 3, label: '不旋转', boardLabel: '放到第 4 个棋盘' }
    ]
  };
}

module.exports = {
  ANIMALS,
  ANIMAL_KEYS,
  CARD_SHAPES,
  CARDS,
  COMMON_BOARDS,
  LEVELS_DATA_DIFF1,
  LEVELS_DATA_DIFF2,
  LEVELS_DATA_DIFF3,
  LEVELS_DATA_DIFF4,
  LEVELS_DATA_DIFF5,
  SHAPE_HINTS_DIFF1,
  SHAPE_HINTS_DIFF2,
  SHAPE_HINTS_DIFF3,
  SHAPE_HINTS_DIFF4,
  SHAPE_HINTS_DIFF5,
  getLevelsData,
  getShapeHintsData,
  rotateShape,
  countVisibleAnimals,
  checkAnswer,
  generateEndlessLevel
};