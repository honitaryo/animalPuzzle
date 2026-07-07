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

// 按难度获取关卡数据
function getLevelsData(difficulty) {
  if (difficulty === 2) return LEVELS_DATA_ADEPT;
  if (difficulty === 3) return LEVELS_DATA_PRO;
  return LEVELS_DATA_BEGINNER;
}

// 按难度获取提示数据
function getShapeHintsData(difficulty) {
  if (difficulty === 2) return SHAPE_HINTS_DATA_ADEPT;
  if (difficulty === 3) return SHAPE_HINTS_DATA_PRO;
  return SHAPE_HINTS_DATA_BEGINNER;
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

module.exports = {
  ANIMALS,
  ANIMAL_KEYS,
  CARD_SHAPES,
  CARDS,
  COMMON_BOARDS,
  LEVELS_DATA_BEGINNER,
  LEVELS_DATA_ADEPT,
  LEVELS_DATA_PRO,
  SHAPE_HINTS_DATA_BEGINNER,
  SHAPE_HINTS_DATA_ADEPT,
  SHAPE_HINTS_DATA_PRO,
  getLevelsData,
  getShapeHintsData,
  rotateShape,
  countVisibleAnimals,
  checkAnswer
};