const cloud = require('wx-server-sdk');

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
});

const db = cloud.database();

const _ = db.command;

exports.main = async (event, context) => {
  const { openid } = event;

  if (!openid) {
    return {
      success: false,
      error: '缺少openid参数'
    };
  }

  try {
    const MAX_LIMIT = 100;
    let totalRemoved = 0;
    let hasMore = true;

    while (hasMore) {
      const countResult = await db.collection('progress').where({
        openid: openid
      }).count();

      const total = countResult.total;
      if (total === 0) {
        hasMore = false;
        break;
      }

      const batchTimes = Math.ceil(total / MAX_LIMIT);
      const tasks = [];
      for (let i = 0; i < batchTimes; i++) {
        const promise = db.collection('progress').where({
          openid: openid
        }).remove();
        tasks.push(promise);
      }

      const results = await Promise.all(tasks);
      results.forEach(r => {
        totalRemoved += r.stats.removed || 0;
      });

      const afterCount = await db.collection('progress').where({
        openid: openid
      }).count();
      hasMore = afterCount.total > 0;
    }

    return {
      success: true,
      removed: totalRemoved
    };
  } catch (error) {
    console.error('重置进度失败:', error);
    return {
      success: false,
      error: error.message
    };
  }
};
