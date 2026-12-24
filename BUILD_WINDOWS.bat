@echo off
setlocal
title Building MolSketch and StickerLab for Windows
cd /d "%~dp0"
echo.
echo ============================================================
echo   MolSketch + StickerLab - Windows build
echo   Prof. Dr. Murad A. AlDamen, The University of Jordan
echo ============================================================
echo.
echo   You do NOT need to install Node.js. If it is missing, this
echo   script downloads a private copy into the ".tools" folder
echo   (about 30 MB, used only for this build, nothing is installed).
echo.

set "NODEVER=v20.18.1"
set "NODEDIR=%~dp0.tools\node-%NODEVER%-win-x64"

where node >nul 2>nul
if not errorlevel 1 goto havenode
if exist "%NODEDIR%\node.exe" goto usetools

echo [0/3] Downloading Node.js %NODEVER% (portable)...
if not exist "%~dp0.tools" mkdir "%~dp0.tools"
powershell -NoProfile -ExecutionPolicy Bypass -Command "$ProgressPreference='SilentlyContinue'; [Net.ServicePointManager]::SecurityProtocol='Tls12'; Invoke-WebRequest -UseBasicParsing 'https://nodejs.org/dist/%NODEVER%/node-%NODEVER%-win-x64.zip' -OutFile '%~dp0.tools\node.zip'; Expand-Archive -Force '%~dp0.tools\node.zip' '%~dp0.tools'; Remove-Item '%~dp0.tools\node.zip'"
if not exist "%NODEDIR%\node.exe" (
    echo   Could not download Node.js. Check your internet connection,
    echo   or use the cloud build on GitHub instead - see README.md, Route A.
    pause
    exit /b 1
)

:usetools
set "PATH=%NODEDIR%;%PATH%"

:havenode
echo [1/3] Installing build tools (first time takes a few minutes)...
call npm install --no-audit --no-fund
if errorlevel 1 (
    echo   npm install failed. Check your internet connection and try again.
    pause
    exit /b 1
)
echo.
echo [2/3] Building MolSketch.exe and StickerLab.exe ...
set CSC_IDENTITY_AUTO_DISCOVERY=false
call npx electron-builder --win --config builder-molsketch.json
if errorlevel 1 goto failed
call npx electron-builder --win --config builder-stickerlab.json
if errorlevel 1 goto failed
echo.
echo [3/3] Done. In the dist folder:
echo   MolSketch-1.0.0-portable.exe   and  MolSketch-1.0.0-setup.exe
echo   StickerLab-1.0.0-portable.exe  and  StickerLab-1.0.0-setup.exe
echo   (portable = runs without installing; setup = installer with Start-menu shortcut)
echo.
explorer dist
pause
exit /b 0

:failed
echo   The build failed. Scroll up for the first red error line.
pause
exit /b 1
