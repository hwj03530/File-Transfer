@echo off
chcp 65001 >nul
echo ===================================
echo WiFi 文件传输工具 - 打包脚本
echo ===================================
echo.

set "ROOT_DIR=%~dp0.."
set "CLIENT_DIR=%ROOT_DIR%\client"
set "SERVER_DIR=%ROOT_DIR%\server"
set "ELECTRON_DIR=%ROOT_DIR%\electron"
set "OUTPUT_DIR=%ROOT_DIR%\dist-electron"

echo [步骤 1/5] 清理旧文件...
if exist "%OUTPUT_DIR%" rmdir /s /q "%OUTPUT_DIR%"
if exist "%CLIENT_DIR%\dist" rmdir /s /q "%CLIENT_DIR%\dist"
if exist "%SERVER_DIR%\dist" rmdir /s /q "%SERVER_DIR%\dist"
echo [OK] 清理完成
echo.

echo [步骤 2/5] 构建前端...
cd /d "%CLIENT_DIR%"
call npx expo export --platform web
if errorlevel 1 (
    echo [错误] 前端构建失败
    pause
    exit /b 1
)
echo [OK] 前端构建完成
echo.

echo [步骤 3/5] 构建后端...
cd /d "%SERVER_DIR%"
call pnpm run build
if errorlevel 1 (
    echo [错误] 后端构建失败
    pause
    exit /b 1
)
echo [OK] 后端构建完成
echo.

echo [步骤 4/5] 复制前端文件到后端...
if not exist "%SERVER_DIR%\public" mkdir "%SERVER_DIR%\public"
xcopy /s /e /y "%CLIENT_DIR%\dist\*" "%SERVER_DIR%\public\"
echo [OK] 文件复制完成
echo.

echo [步骤 5/5] 打包 Electron...
cd /d "%ELECTRON_DIR%"

:: 安装依赖
if not exist "node_modules" (
    echo 安装 Electron 依赖...
    call npm install
)

:: 执行打包
call npm run build:win
if errorlevel 1 (
    echo [错误] Electron 打包失败
    pause
    exit /b 1
)

echo [OK] 打包完成
echo.

echo ===================================
echo 打包成功!
echo ===================================
echo.
echo 输出文件位置:
echo   %OUTPUT_DIR%
echo.
echo 使用方法:
echo   1. 安装版: 运行 WiFi文件传输-Setup-*.exe
echo   2. 便携版: 运行 WiFi文件传输-便携版-*.exe
echo.
pause
