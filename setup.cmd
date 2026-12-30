@echo off
setlocal
cd /d "%~dp0"
where pwsh.exe >nul 2>&1
if errorlevel 1 (
  if exist "%ProgramFiles%\PowerShell\7\pwsh.exe" goto installed
  where winget.exe >nul 2>&1
  if errorlevel 1 (
    echo Codex perlu memasang PowerShell 7 dari sumber resmi.
    exit /b 1
  )
  winget.exe install --exact --id Microsoft.PowerShell --source winget --silent --disable-interactivity --accept-package-agreements --accept-source-agreements
  if errorlevel 1 exit /b 1
  goto installed
)
pwsh.exe -NoProfile -File "%~dp0setup.ps1"
exit /b %errorlevel%
:installed
set "PATH=%ProgramFiles%\PowerShell\7;%PATH%"
pwsh.exe -NoProfile -File "%~dp0setup.ps1"
exit /b %errorlevel%
