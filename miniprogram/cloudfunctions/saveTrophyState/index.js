const cloud = require('wx-server-sdk');

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
});

const db = cloud.database();

exports.main = async (event, context) => {
  const { openid, state } = event;

  if (!openid) {
    return { success: false, error: '缺少openid参数' };
  }

  const safeState = {
    redeemed: Array.isArray(state && state.redeemed) ? state.redeemed : [],
    spent: typeof (state && state.spent) === 'number' ? state.spent : 0,
    earnedPoints: typeof (state && state.earnedPoints) === 'number' ? state.earnedPoints : 0
  };

  try {
    const existing = await db.collection('trophyState').where({ openid }).get();

    if (existing.data && existing.data.length > 0) {
      await db.collection('trophyState').doc(existing.data[0]._id).update({
        data: {
          state: safeState,
          updatedAt: db.serverDate()
        }
      });
    } else {
      await db.collection('trophyState').add({
        data: {
          openid,
          state: safeState,
          createdAt: db.serverDate(),
          updatedAt: db.serverDate()
        }
      });
    }

    return {
      success: true
    };
  } catch (error) {
    console.error('保存奖杯状态失败:', error);
    return {
      success: false,
      error: error.message
    };
  }
};
