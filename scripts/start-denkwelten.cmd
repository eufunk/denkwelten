@echo off
rem Startet Denkwelten lokal und oeffnet die Seite im Browser.
rem Laeuft der Server bereits (Port 3000), wird nur der Browser geoeffnet.
title Denkwelten
cd /d "%~dp0.."

rem Sprachunabhaengige Pruefung (netstat zeigt je nach Windows-Sprache LISTENING oder ABHOEREN).
powershell -NoProfile -Command "if (Get-NetTCPConnection -LocalPort 3000 -State Listen -ErrorAction SilentlyContinue) { exit 0 } else { exit 1 }"
if %errorlevel%==0 (
  start "" http://localhost:3000
  exit /b
)

if not exist node_modules (
  echo Abhaengigkeiten werden installiert ...
  call npm install
)

echo Denkwelten startet auf http://localhost:3000
echo Zum Beenden dieses Fenster schliessen oder Strg+C druecken.
start "" cmd /c "timeout /t 8 /nobreak >nul & start http://localhost:3000"
npm run dev
