@echo off
setlocal
cd /d "%~dp0"
set "PORT=3321"
where node.exe >nul 2>&1
if errorlevel 1 (
  echo Node.js is required to preview this site.
  pause
  exit /b 1
)
node -e "fetch('http://127.0.0.1:3321/Portfolio/',{signal:AbortSignal.timeout(1200)}).then(r=>r.text()).then(t=>process.exit(t.includes('Muhammad Usama')?0:2)).catch(()=>process.exit(1))"
if errorlevel 2 (
  echo A different application is using port 3321.
  pause
  exit /b 1
)
if not errorlevel 1 (
  start "" "http://127.0.0.1:3321/Portfolio/"
  exit /b 0
)
echo Keep this window open while viewing the portfolio. Press Ctrl+C to stop.
start "" "http://127.0.0.1:3321/Portfolio/"
node scripts\serve.mjs
