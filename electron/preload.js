const { contextBridge, ipcRenderer } = require('electron');

// 暴露安全的 API 给渲染进程
contextBridge.exposeInMainWorld('electronAPI', {
  // 获取应用版本
  getAppVersion: () => ipcRenderer.invoke('get-app-version'),
  
  // 获取服务器信息
  getServerInfo: () => ipcRenderer.invoke('get-server-info'),
  
  // 平台信息
  platform: process.platform,
});
