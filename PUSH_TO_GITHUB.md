# 推送代码到 GitHub 的两种方法

## 方法一：直接推送当前项目（推荐）

在项目根目录执行以下命令：

```bash
# 1. 初始化 git 仓库（如果还没初始化）
git init

# 2. 添加所有文件到暂存区
git add .

# 3. 提交代码
git commit -m "Initial commit: WiFi文件传输工具"

# 4. 添加远程仓库（将 YOUR_USERNAME 替换为您的 GitHub 用户名）
git remote add origin https://github.com/YOUR_USERNAME/wifi-file-transfer.git

# 5. 推送到 GitHub
git push -u origin main
```

**注意**：推送前需要先在 GitHub 上创建空仓库。

---

## 方法二：如果您还没有 GitHub 仓库

### 步骤 1：在 GitHub 上创建仓库
1. 访问 https://github.com/new
2. 填写仓库名称：`wifi-file-transfer`
3. 选择 **Public**（公开）或 **Private**（私有）
4. **不要勾选** "Initialize this repository with a README"
5. 点击 **Create repository**
6. 复制仓库地址（类似 `https://github.com/您的用户名/wifi-file-transfer.git`）

### 步骤 2：推送代码
在项目目录执行：

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/您的用户名/wifi-file-transfer.git
git push -u origin main
```

---

## 常见问题

### Q: 提示 "git: command not found"
**解决**：安装 Git
- Windows: https://git-scm.com/download/win
- Mac: `brew install git`
- Linux: `sudo apt install git`

### Q: 提示 "fatal: not a git repository"
**解决**：先执行 `git init`

### Q: 提示 "failed to push some refs"
**解决**：可能是远程仓库已有文件，执行：
```bash
git pull origin main --allow-unrelated-histories
git push -u origin main
```

### Q: 提示 "Permission denied"
**解决**：需要使用 HTTPS 地址，或配置 SSH 密钥

---

## 推送成功后

1. 访问 `https://github.com/您的用户名/wifi-file-transfer`
2. 确认代码已上传
3. 点击 **Actions** 标签
4. 运行打包工作流

---

## 如果您真的需要压缩包

虽然**不推荐**，但如果您坚持：

### 在项目根目录创建压缩包：
```bash
# 创建 zip 压缩包（不包含 node_modules）
zip -r wifi-file-transfer.zip . -x "*/node_modules/*" -x "*/.expo/*" -x "*/.git/*"

# 或者使用 tar
tar -czvf wifi-file-transfer.tar.gz --exclude="node_modules" --exclude=".expo" --exclude=".git" .
```

### 解压后上传：
1. 下载压缩包
2. 解压到本地
3. 按上述方法推送到 GitHub

**但直接推送更简单，无需下载和压缩！**
