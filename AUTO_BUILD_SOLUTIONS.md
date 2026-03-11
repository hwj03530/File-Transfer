# 自动打包解决方案

## 方案一：使用 GitHub Actions 自动打包（推荐）

创建 `.github/workflows/build-windows.yml` 文件，每次推送代码时自动打包。

### 1. 创建 GitHub Actions 配置文件

将以下内容保存到 `.github/workflows/build-windows.yml`：

```yaml
name: Build Windows EXE

on:
  push:
    branches: [ main, master ]
  pull_request:
    branches: [ main, master ]
  workflow_dispatch:  # 允许手动触发

jobs:
  build:
    runs-on: windows-latest
    
    steps:
    - name: Checkout code
      uses: actions/checkout@v4
      
    - name: Setup Node.js
      uses: actions/setup-node@v4
      with:
        node-version: '18'
        
    - name: Setup pnpm
      uses: pnpm/action-setup@v2
      with:
        version: 8
        
    - name: Install dependencies (Client)
      run: |
        cd client
        npm install
        
    - name: Install dependencies (Server)
      run: |
        cd server
        pnpm install
        
    - name: Build Frontend
      run: |
        cd client
        npx expo export --platform web
        
    - name: Build Backend
      run: |
        cd server
        pnpm run build
        
    - name: Copy frontend to server
      run: |
        mkdir -p server/public
        xcopy /s /e /i /y client\dist\* server\public\
        
    - name: Install Electron dependencies
      run: |
        cd electron
        npm install
        
    - name: Build Windows EXE
      run: |
        cd electron
        npm run build:win
      env:
        GH_TOKEN: ${{ secrets.GITHUB_TOKEN }}
        
    - name: Upload artifacts
      uses: actions/upload-artifact@v4
      with:
        name: WiFi文件传输-Windows
        path: dist-electron/*.exe
        
    - name: Create Release
      if: github.event_name == 'push' && startsWith(github.ref, 'refs/tags/v')
      uses: softprops/action-gh-release@v1
      with:
        files: dist-electron/*.exe
      env:
        GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
```

### 2. 使用方法

1. 将代码推送到 GitHub 仓库
2. 进入 GitHub 仓库页面 -> Actions 标签
3. 找到 "Build Windows EXE" 工作流
4. 点击 "Run workflow" 手动触发
5. 等待约 5-10 分钟
6. 在 Actions 页面下载打包好的 exe 文件

## 方案二：使用 Docker 打包

如果您有 Docker 环境，可以使用 Windows 容器打包：

```dockerfile
# Dockerfile.build
FROM mcr.microsoft.com/windows/servercore:ltsc2022

# 安装 Node.js
ADD https://nodejs.org/dist/v18.19.0/node-v18.19.0-x64.msi node.msi
RUN msiexec /i node.msi /qn

# 安装 pnpm
RUN npm install -g pnpm

# 复制项目文件
COPY . /app
WORKDIR /app

# 构建
RUN cd client && npm install && npx expo export --platform web
RUN cd server && pnpm install && pnpm run build
RUN mkdir -p server/public && xcopy /s /e /i /y client\dist\* server\public\
RUN cd electron && npm install && npm run build:win

# 输出目录
VOLUME ["/app/dist-electron"]
```

## 方案三：在本地 Windows 电脑打包

按照 PACKAGING_GUIDE.md 的说明，在 Windows 电脑上执行：

```batch
# 1. 克隆代码
git clone <your-repo-url>
cd wifi-file-transfer

# 2. 运行打包脚本
scripts\build-electron.bat

# 3. 获取 exe 文件（在 dist-electron 目录）
```

## 方案四：使用在线 CI/CD 服务

### 使用 AppVeyor（免费 Windows CI）

创建 `appveyor.yml`：

```yaml
image: Visual Studio 2022

environment:
  nodejs_version: "18"

install:
  - ps: Install-Product node $env:nodejs_version
  - npm install -g pnpm
  - cd client && npm install
  - cd ../server && pnpm install
  - cd ../electron && npm install

build_script:
  - cd client && npx expo export --platform web
  - cd ../server && pnpm run build
  - mkdir -p server/public
  - xcopy /s /e /i /y client\dist\* server\public\
  - cd electron && npm run build:win

artifacts:
  - path: dist-electron\*.exe
    name: WiFi文件传输
```

## 推荐的方案

**GitHub Actions** 是最简单、免费的方案：
- ✅ 完全免费
- ✅ 自动打包
- ✅ 每次推送代码自动触发
- ✅ 可以下载打包好的文件
- ✅ 支持发布 Release

我已为您创建了 GitHub Actions 配置文件，您只需要：
1. 将代码推送到 GitHub
2. 在 Actions 页面点击运行
3. 下载生成的 exe 文件
