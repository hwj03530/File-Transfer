# Windows EXE 打包方案

## 方案概述

使用 Electron 将全栈应用打包成单个 Windows 可执行文件，包含：
- Express 后端服务（内嵌）
- React Native Web 前端（内嵌）

## 打包步骤

### 1. 准备工作
- 导出前端静态文件
- 将后端调整为服务静态文件
- 创建 Electron 主进程

### 2. Electron 架构
```
myapp.exe
├── Electron 主进程
│   ├── 启动 Express 后端 (localhost:9091)
│   └── 加载前端页面 (localhost:9091)
└── 打包的资源文件
    ├── 前端静态文件 (dist/)
    └── 后端代码 (server/)
```

### 3. 打包工具
- **electron-builder**: 打包和发布
- **electron**: 桌面应用框架

## 项目结构调整

```
/workspace/projects/
├── client/          # 前端代码
├── server/          # 后端代码
├── electron/        # 新增: Electron 代码
│   ├── main.js      # 主进程
│   ├── preload.js   # 预加载脚本
│   └── package.json # Electron 配置
├── package.json     # 根目录配置
└── build/           # 打包输出
```
