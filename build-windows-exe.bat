@echo off
cd /d "%~dp0"
call npm ci
if errorlevel 1 goto :error
call npm run build:win
if errorlevel 1 goto :error
dir /b dist-electron\*.exe
pause
exit /b 0
:error
echo Build failed. Check the first error above.
pause
exit /b 1
