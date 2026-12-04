@echo off
chcp 65001 >nul
title Dziesiec Kluczy - serwer dla telefonu
cd /d "%~dp0"
where python >nul 2>nul
if errorlevel 1 (
  echo Do uruchomienia gry na telefonie potrzebny jest Python: https://www.python.org/downloads/
  echo Mozesz tez wrzucic caly folder na darmowy hosting (Netlify Drop / GitHub Pages) - patrz README.txt
  pause
  exit /b 1
)
echo.
echo  Komputer i telefon musza byc w tej samej sieci Wi-Fi.
echo  Na telefonie otworz w przegladarce jeden z adresow:
for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /c:"IPv4"') do echo     http://%%a:8000
echo.
echo  Zamknij to okno, aby zatrzymac serwer.
echo.
start "" "http://localhost:8000"
python -m http.server 8000
