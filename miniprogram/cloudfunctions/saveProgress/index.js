const cloud = require('wx-server-sdk');

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
});

const db = cloud.database();

exports.main = async (event, context) => {
  const { openid, difficulty, levelIndex, completed } = event;
  
  try {
    const existing = await db.collection('progress').where({
      openid: openid,
      difficulty: difficulty,
      levelIndex: levelIndex
    }).get();

    if (existing.data.length > 0) {
      await db.collection('progress').doc(existing.data[0]._id).update({
        data: {
          completed: completed,
          completedAt: completed ? db.serverDate() : null
        }
      });
    } else {
      await db.collection('progress').add({
        data: {
          openid: openid,
          difficulty: difficulty,
          levelIndex: levelIndex,
          completed: completed,
          completedAt: completed ? db.serverDate() : null
        }
      });
    }

    return {
      success: true
    };
  } catch (error) {
    console.error('保存进度失败:', error);
    return {
      success: false,
      error: error.message
    };
  }
};