@echo off
rem Opens StickerLab in its own app window. Nothing to install: uses Microsoft Edge (built into Windows) or Chrome.
set "APP=%~dp0StickerLab\index.html"
set "URL=file:///%APP:\=/%"
set "PROFILE=%LOCALAPPDATA%\StickerLab-app"
for %%E in ("%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe" "%ProgramFiles%\Microsoft\Edge\Application\msedge.exe" "%ProgramFiles%\Google\Chrome\Application\chrome.exe" "%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe" "%LOCALAPPDATA%\Google\Chrome\Application\chrome.exe") do (
    if exist %%E (
        start "" %%E --app="%URL%" --user-data-dir="%PROFILE%" --window-size=1500,950 --no-first-run --no-default-browser-check
        exit /b 0
    )
)
start "" "%APP%"
