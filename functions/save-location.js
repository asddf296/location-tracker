const faunadb = require('faunadb');
const q = faunadb.query;

// 初始化FaunaDB客户端（密钥通过环境变量传入）
const client = new faunadb.Client({
  secret: process.env.FAUNADB_SECRET,
});

exports.handler = async (event) => {
  try {
    // 解析前端发送的位置数据
    const { lat, lng, accuracy } = JSON.parse(event.body);
    
    // 存储数据到FaunaDB
    const response = await client.query(
      q.Create(q.Collection('locations'), {
        data: {
          latitude: lat,
          longitude: lng,
          accuracy: accuracy,
          timestamp: new Date().toISOString(), // 记录时间戳
        },
      })
    );

    return {
      statusCode: 200,
      body: JSON.stringify({ message: '位置已保存', data: response }),
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: error.message }),
    };
  }
};
