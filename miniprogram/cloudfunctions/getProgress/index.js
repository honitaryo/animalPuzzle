const cloud = require('wx-server-sdk');

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
});

const db = cloud.database();

exports.main = async (event, context) => {
  const { openid } = event;
  
  try {
    const MAX_LIMIT = 1000;
    const countResult = await db.collection('progress').where({
      openid: openid,
      completed: true
    }).count();
    const total = countResult.total || 0;
    const batchTasks = [];
    for (let skip = 0; skip < total; skip += MAX_LIMIT) {
      batchTasks.push(
        db.collection('progress').where({
          openid: openid,
          completed: true
        }).skip(skip).limit(MAX_LIMIT).get()
      );
    }
    const batches = await Promise.all(batchTasks);
    const progressMap = {};
    batches.forEach(batch => {
      (batch.data || []).forEach(item => {
        if (!progressMap[item.difficulty]) {
          progressMap[item.difficulty] = [];
        }
        progressMap[item.difficulty].push(item.levelIndex);
      });
    });

    return progressMap;
  } catch (error) {
    console.error('获取进度失败:', error);
    return {};
  }
};