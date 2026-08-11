const cloud = require('wx-server-sdk');

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
});

const db = cloud.database();

exports.main = async (event, context) => {
  const { openid } = event;

  if (!openid) {
    return { success: false, error: '缺少openid参数' };
  }

  try {
    const result = await db.collection('trophyState').where({ openid }).get();
    if (result.data && result.data.length > 0) {
      return {
        success: true,
        state: result.data[0].state || { redeemed: [], spent: 0, earnedPoints: 0 }
      };
    }
    return {
      success: true,
      state: { redeemed: [], spent: 0, earnedPoints: 0 }
    };
  } catch (error) {
    console.error('获取奖杯状态失败:', error);
    return {
      success: false,
      error: error.message,
      state: { redeemed: [], spent: 0, earnedPoints: 0 }
    };
  }
};
