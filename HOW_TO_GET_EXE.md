# 获取 Windows EXE 文件的三种方式

## 方式一：使用 GitHub Actions 自动打包（推荐，最简单）

### 步骤 1：上传代码到 GitHub
```bash
# 初始化 git 仓库
git init

# 添加所有文件
git add .

# 提交
git commit -m "Initial commit"

# 推送到 GitHub（假设您已创建仓库）
git remote add origin https://github.com/yourusername/wifi-file-transfer.git
git push -u origin main
```

### 步骤 2：在 GitHub 上运行打包
1. 打开浏览器，访问 `https://github.com/yourusername/wifi-file-transfer`
2. 点击顶部的 **Actions** 标签
3. 在左侧找到 **Build Windows EXE** 工作流
4. 点击右侧的 **Run workflow** 按钮
5. 选择分支（main），然后点击绿色按钮运行

![运行工作流](https://docs.github.com/assets/images/help/actions/workflow-dispatch.png)

### 步骤 3：下载打包好的文件
1. 等待约 5-10 分钟（可以在 Actions 页面看到进度）
2. 工作流完成后，点击进入该次运行记录
3. 在页面底部找到 **Artifacts** 区域
4. 点击 **WiFi文件传输-Windows** 下载 zip 文件
5. 解压后即可得到 exe 文件

![下载产物](https://docs.github.com/assets/images/help/actions/artifacts.png)

---

## 方式二：在本地 Windows 电脑打包

如果您有 Windows 电脑，可以直接在本地打包：

### 准备工作
1. 安装 [Node.js 18+](https://nodejs.org/)
2. 安装 [Git](https://git-scm.com/)

### 打包步骤
1. 复制项目到 Windows 电脑
2. 打开命令提示符或 PowerShell
3. 进入项目目录
4. 运行打包脚本：

```batch
cd scripts
build-electron.bat
```

5. 等待约 3-5 分钟
6. 在 `dist-electron` 目录找到 exe 文件

---

## 方式三：请我帮您打包（需手动协助）

如果您无法使用上述两种方式，我可以尝试通过以下方式帮您：

### 方案 A：使用 Windows 虚拟机
我可以尝试启动一个临时的 Windows 环境来打包，但这需要一些时间。

### 方案 B：使用在线 Windows 环境
有一些在线服务提供 Windows 环境，如：
- [Gitpod](https://gitpod.io) (需要配置 Windows 容器)
- [CodeSandbox](https://codesandbox.io) (可能不支持)

### 方案 C：使用 Azure DevOps
我可以配置 Azure DevOps 流水线来打包，但您需要一个 Microsoft 账户。

---

## 推荐方案

**强烈建议使用方式一（GitHub Actions）**，因为：
- ✅ 完全免费
- ✅ 不需要 Windows 电脑
- ✅ 自动完成，无需人工干预
- ✅ 打包环境标准化，不会出错
- ✅ 每次更新代码都可以自动重新打包

## 需要帮助？

如果您在打包过程中遇到任何问题，请告诉我：
1. 您选择使用哪种方式？
2. 遇到了什么错误？
3. 您在哪个步骤卡住了？

我会尽力协助您解决！
