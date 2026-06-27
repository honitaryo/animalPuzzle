const cloud = require('wx-server-sdk');

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
});

const db = cloud.database();

exports.main = async (event, context) => {
  const { openid } = event;
  
  try {
    const progress = await db.collection('progress').where({
      openid: openid,
      completed: true
    }).get();

    const progressMap = {};
    progress.data.forEach(item => {
      if (!progressMap[item.difficulty]) {
        progressMap[item.difficulty] = [];
      }
      progressMap[item.difficulty].push(item.levelIndex);
    });

    return progressMap;
  } catch (error) {
    console.error('获取进度失败:', error);
    return {};
  }
};