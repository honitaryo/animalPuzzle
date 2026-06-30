const cloud = require('wx-server-sdk');

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
});

const db = cloud.database();

exports.main = async (event, context) => {
  const results = {};

  // 需要初始化的集合列表
  const collectionsToInit = ['users', 'progress'];

  for (const name of collectionsToInit) {
    try {
      // 尝试获取集合信息
      await db.collection(name).limit(1).get();
      results[name] = { exists: true, created: false };
    } catch (err) {
      // 集合不存在，尝试创建
      try {
        await db.createCollection(name);
        results[name] = { exists: false, created: true };
      } catch (createErr) {
        // 部分环境下 createCollection 不可用（依赖权限），记录错误
        results[name] = {
          exists: false,
          created: false,
          error: createErr.message || createErr.errMsg
        };
      }
    }
  }

  return {
    success: true,
    collections: results
  };
};
