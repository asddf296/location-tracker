// 绑定按钮点击事件（用户主动触发定位）
document.getElementById('getLocationBtn').addEventListener('click', async () => {
  // 检查浏览器是否支持定位
  if (!navigator.geolocation) {
    alert('浏览器不支持地理位置定位');
    return;
  }

  try {
    // 获取用户位置（需用户授权）
    const position = await new Promise((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(resolve, reject);
    });

    // 提取经纬度和精度
    const { latitude, longitude, accuracy } = position.coords;

    // 发送数据到后端函数
    const response = await fetch('/.netlify/functions/save-location', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ lat: latitude, lng: longitude, accuracy }),
    });

    if (response.ok) {
      alert('位置已成功提交！');
    } else {
      alert('提交失败，请重试');
    }
  } catch (error) {
    console.error('定位失败:', error);
    alert('获取位置失败，请确保已授予定位权限');
  }
});
