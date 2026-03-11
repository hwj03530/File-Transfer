import { Platform } from 'react-native';

/**
 * 获取当前服务器的 IP 地址和端口
 * 用于显示给其他设备连接
 */
export function getServerAddress(): { ip: string; port: string; url: string } {
  // 从环境变量或当前 URL 中提取
  const backendUrl = process.env.EXPO_PUBLIC_BACKEND_BASE_URL || '';

  // 尝试解析 URL
  try {
    if (backendUrl && backendUrl.includes('://')) {
      const url = new URL(backendUrl);
      return {
        ip: url.hostname,
        port: url.port || '5000',
        url: backendUrl,
      };
    }
  } catch {
    // 解析失败，使用默认值
  }

  // 默认返回本地地址
  return {
    ip: 'localhost',
    port: '5000',
    url: 'http://localhost:5000',
  };
}

/**
 * 生成接收端连接 URL
 */
export function getReceiveUrl(): string {
  const { url } = getServerAddress();
  return `${url}/receive`;
}

/**
 * 检查当前平台是否支持作为服务器
 */
export function isServerSupported(): boolean {
  // Web 端和移动端都可以作为服务器
  return true;
}
