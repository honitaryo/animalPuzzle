const cloud = require('wx-server-sdk');

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
});

const db = cloud.database();

exports.main = async (event, context) => {
  const { code } = event;
  
  try {
    const wxContext = cloud.getWXContext();
    const openid = wxContext.OPENID;
    const unionid = wxContext.UNIONID;

    let user = await db.collection('users').where({
      openid: openid
    }).get();

    if (user.data.length === 0) {
      await db.collection('users').add({
        data: {
          openid: openid,
          unionid: unionid || '',
          createdAt: db.serverDate()
        }
      });
    }

    return {
      openid: openid,
      unionid: unionid || null,
      success: true
    };
  } catch (error) {
    console.error('登录失败:', error);
    return {
      success: false,
      error: error.message
    };
  }
};