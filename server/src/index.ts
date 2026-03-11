import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import fileRouter from "./routes/files.js";
import { initWebSocketServer } from "./services/websocket.js";

const app = express();
const port = process.env.PORT || 9091;
const wsPort = parseInt(process.env.WS_PORT || '9092', 10);

// 获取 __dirname 等效（ES Module 环境）
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Health check
app.get('/api/v1/health', (req, res) => {
  console.log('Health check success');
  res.status(200).json({ status: 'ok' });
});

// File routes
app.use('/api/v1/files', fileRouter);

// 生产模式：服务静态文件
if (process.env.NODE_ENV === 'production') {
  // 尝试多个可能的路径
  const possiblePaths = [
    path.join(__dirname, '../../public'),      // Electron 打包后的路径
    path.join(__dirname, '../public'),          // 相对路径
    path.join(process.resourcesPath, 'server/public'), // Electron resources
    path.join(process.cwd(), 'public'),         // 当前工作目录
  ];

  let staticPath = null;
  for (const p of possiblePaths) {
    try {
      const fs = await import('fs');
      if (fs.existsSync(p)) {
        staticPath = p;
        console.log('静态文件目录:', staticPath);
        break;
      }
    } catch {
      // 路径不存在，继续检查下一个
    }
  }

  if (staticPath) {
    app.use(express.static(staticPath));
    
    // 所有路由都指向 index.html（SPA 支持）
    app.get('*', (req, res) => {
      res.sendFile(path.join(staticPath, 'index.html'));
    });
  } else {
    console.warn('警告: 未找到静态文件目录');
  }
}

// Start HTTP server
app.listen(port, '0.0.0.0', () => {
  console.log(`HTTP server listening at http://0.0.0.0:${port}/`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});

// Start WebSocket server
initWebSocketServer(wsPort);
