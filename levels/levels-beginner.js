// ============================================================
// 草原新手 - 1-20 关
// 提示：boards 字段在 game.js 中会自动填充为 COMMON_BOARDS
// ============================================================
window.LEVELS_BEGINNER = [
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

// 形状提示（按 LEVELS_BEGINNER 数组下标索引，0 = level 1）
window.SHAPE_HINTS_BEGINNER = {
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
