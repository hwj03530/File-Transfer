const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const { spawn } = require('child_process');

// 保持窗口对象的全局引用，防止被垃圾回收
let mainWindow;
let serverProcess;

// 检查是否在开发环境
const isDev = process.env.NODE_ENV === 'development' || !app.isPackaged;

// 创建浏览器窗口
function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 800,
    minHeight: 600,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js'),
    },
    icon: path.join(__dirname, '../assets/icon.png'),
    show: false, // 先不显示，等服务启动后再显示
  });

  // 加载应用
  if (isDev) {
    // 开发模式：连接到开发服务器
    mainWindow.loadURL('http://localhost:5000');
    mainWindow.webContents.openDevTools();
  } else {
    // 生产模式：连接到本地 Express 服务
    mainWindow.loadURL('http://localhost:9091');
  }

  // 窗口准备好后再显示
  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

// 启动 Express 后端服务
function startServer() {
  if (isDev) {
    console.log('开发模式：不启动内嵌服务器');
    return;
  }

  // 确定服务器脚本路径
  const serverPath = path.join(process.resourcesPath, 'server', 'dist', 'index.js');
  
  console.log('启动服务器:', serverPath);

  // 启动 Node.js 进程运行 Express
  serverProcess = spawn('node', [serverPath], {
    stdio: 'pipe',
    env: {
      ...process.env,
      PORT: '9091',
      WS_PORT: '9092',
      NODE_ENV: 'production',
    },
  });

  serverProcess.stdout.on('data', (data) => {
    console.log(`[Server] ${data}`);
  });

  serverProcess.stderr.on('data', (data) => {
    console.error(`[Server Error] ${data}`);
  });

  serverProcess.on('close', (code) => {
    console.log(`服务器进程退出，退出码: ${code}`);
  });
}

// 停止 Express 后端服务
function stopServer() {
  if (serverProcess) {
    serverProcess.kill();
    serverProcess = null;
  }
}

// Electron 应用事件
app.whenReady().then(() => {
  startServer();
  
  // 等待服务器启动完成
  setTimeout(() => {
    createWindow();
  }, 2000);

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  stopServer();
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('before-quit', () => {
  stopServer();
});

// IPC 通信
ipcMain.handle('get-app-version', () => {
  return app.getVersion();
});

ipcMain.handle('get-server-info', () => {
  return {
    url: 'http://localhost:9091',
    port: 9091,
  };
});
