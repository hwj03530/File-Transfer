#!/bin/bash

# WiFi 文件传输工具 - Windows EXE 打包脚本
# 使用方法: ./scripts/build-electron.sh

set -e

echo "==================================="
echo "WiFi 文件传输工具 - 打包脚本"
echo "==================================="
echo ""

# 颜色定义
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# 项目根目录
ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
CLIENT_DIR="$ROOT_DIR/client"
SERVER_DIR="$ROOT_DIR/server"
ELECTRON_DIR="$ROOT_DIR/electron"
OUTPUT_DIR="$ROOT_DIR/dist-electron"

echo -e "${YELLOW}步骤 1/5: 清理旧文件...${NC}"
rm -rf "$OUTPUT_DIR"
rm -rf "$CLIENT_DIR/dist"
rm -rf "$SERVER_DIR/dist"
echo -e "${GREEN}✓ 清理完成${NC}"
echo ""

echo -e "${YELLOW}步骤 2/5: 构建前端...${NC}"
cd "$CLIENT_DIR"
npx expo export --platform web
echo -e "${GREEN}✓ 前端构建完成${NC}"
echo ""

echo -e "${YELLOW}步骤 3/5: 构建后端...${NC}"
cd "$SERVER_DIR"
pnpm run build
echo -e "${GREEN}✓ 后端构建完成${NC}"
echo ""

echo -e "${YELLOW}步骤 4/5: 复制前端文件到后端...${NC}"
mkdir -p "$SERVER_DIR/public"
cp -r "$CLIENT_DIR/dist/"* "$SERVER_DIR/public/"
echo -e "${GREEN}✓ 文件复制完成${NC}"
echo ""

echo -e "${YELLOW}步骤 5/5: 打包 Electron...${NC}"
cd "$ELECTRON_DIR"

# 安装依赖
if [ ! -d "node_modules" ]; then
    echo "安装 Electron 依赖..."
    npm install
fi

# 执行打包
npm run build:win

echo -e "${GREEN}✓ 打包完成${NC}"
echo ""

echo "==================================="
echo -e "${GREEN}打包成功!${NC}"
echo "==================================="
echo ""
echo "输出文件:"
echo "  - 安装版: $OUTPUT_DIR/WiFi文件传输-Setup-1.0.0.exe"
echo "  - 便携版: $OUTPUT_DIR/WiFi文件传输-便携版-1.0.0-x64.exe"
echo ""
echo "使用方法:"
echo "  1. 安装版: 运行 Setup 文件，按向导安装"
echo "  2. 便携版: 直接运行 exe 文件，无需安装"
echo ""
