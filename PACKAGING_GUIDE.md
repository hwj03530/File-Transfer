# WiFi 文件传输工具 - Windows EXE 打包指南

## 快速开始

### 环境要求
- **Node.js** 18+ 
- **pnpm** (后端依赖管理)
- **npm** (Electron 依赖管理)
- **Windows 系统** (用于打包 Windows 版本)

### 打包步骤

#### 方式一：使用 Windows 批处理脚本（推荐）

1. 打开命令提示符或 PowerShell
2. 进入项目目录
3. 运行打包脚本：

```batch
cd scripts
build-electron.bat
```

#### 方式二：使用 Bash 脚本（Linux/macOS/WSL）

```bash
cd scripts
./build-electron.sh
```

#### 方式三：手动打包

**步骤 1：构建前端**
```bash
cd client
npx expo export --platform web
```

**步骤 2：构建后端**
```bash
cd server
pnpm run build
```

**步骤 3：复制前端文件到后端**
```bash
mkdir -p server/public
cp -r client/dist/* server/public/
```

**步骤 4：安装 Electron 依赖**
```bash
cd electron
npm install
```

**步骤 5：打包**
```bash
npm run build:win
```

## 输出文件

打包完成后，在 `dist-electron` 目录下会生成：

| 文件名 | 说明 |
|--------|------|
| `WiFi文件传输-Setup-1.0.0.exe` | 安装版，需要安装到系统 |
| `WiFi文件传输-便携版-1.0.0-x64.exe` | 便携版，无需安装，直接运行 |

## 使用方法

### 安装版
1. 双击 `WiFi文件传输-Setup-1.0.0.exe`
2. 按照安装向导选择安装目录
3. 安装完成后，桌面会创建快捷方式
4. 双击快捷方式运行

### 便携版
1. 双击 `WiFi文件传输-便携版-1.0.0-x64.exe`
2. 程序直接启动，无需安装
3. 可以复制到 U 盘随身携带

## 注意事项

1. **首次运行**：Windows 可能会显示"Windows 已保护你的电脑"，点击"更多信息" -> "仍要运行"

2. **防火墙提示**：首次运行时，Windows 防火墙可能会询问是否允许访问网络，请选择"允许"

3. **端口占用**：程序使用以下端口：
   - `9091` - HTTP 服务
   - `9092` - WebSocket 服务
   - 如果端口被占用，程序会自动尝试其他端口

4. **跨设备访问**：
   - 确保所有设备在同一 WiFi 网络
   - 发送端（运行 exe 的电脑）会显示连接地址
   - 接收端在浏览器中输入该地址即可访问

## 技术架构

```
WiFi文件传输.exe
├── Electron 主进程
│   ├── 启动 Express 后端服务 (端口 9091)
│   ├── 打开窗口加载本地页面
│   └── 管理应用生命周期
├── Express 后端
│   ├── REST API (/api/v1/*)
│   ├── WebSocket 服务 (端口 9092)
│   └── 静态文件服务 (前端页面)
└── React Native Web 前端
    ├── 发送文件界面
    └── 接收文件界面
```

## 自定义配置

### 修改应用信息
编辑 `electron/package.json`：
```json
{
  "name": "your-app-name",
  "version": "1.0.0",
  "description": "Your description",
  "author": "Your Name"
}
```

### 修改图标
1. 准备图标文件：`icon.ico` (256x256 或更大)
2. 放入 `assets/` 目录
3. 重新打包

### 修改窗口大小
编辑 `electron/main.js`：
```javascript
mainWindow = new BrowserWindow({
  width: 1400,  // 修改宽度
  height: 900,  // 修改高度
  // ...
});
```

## 故障排除

### 问题 1：打包失败，提示找不到依赖
**解决方案**：
```bash
cd electron
npm install
cd ..
./scripts/build-electron.sh
```

### 问题 2：运行后白屏
**解决方案**：
1. 检查端口 9091 是否被占用
2. 查看 `dist-electron` 目录下的日志文件
3. 确保防火墙允许程序访问网络

### 问题 3：其他设备无法访问
**解决方案**：
1. 确保所有设备在同一 WiFi 网络
2. 检查 Windows 防火墙设置
3. 暂时关闭杀毒软件测试

## 开发者说明

### 项目结构
```
workspace/projects/
├── client/          # 前端代码 (Expo + RN)
├── server/          # 后端代码 (Express)
├── electron/        # Electron 代码
│   ├── main.js      # 主进程
│   ├── preload.js   # 预加载脚本
│   └── package.json # Electron 配置
├── scripts/         # 打包脚本
│   ├── build-electron.sh    # Linux/macOS 脚本
│   └── build-electron.bat   # Windows 脚本
└── dist-electron/   # 打包输出目录
```

### 开发模式运行
```bash
# 终端 1：启动后端
cd server
pnpm run dev

# 终端 2：启动前端
cd client
npx expo start --web

# 终端 3：启动 Electron
cd electron
npm run dev
```

## 参考链接

- [Electron 文档](https://www.electronjs.org/docs)
- [electron-builder 文档](https://www.electron.build/)
- [Expo 文档](https://docs.expo.dev/)
