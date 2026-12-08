@echo off
title Dziesiec Kluczy
cd /d "%~dp0"
if not exist "index.html" (
  echo Nie znaleziono pliku index.html. Wypakuj caly ZIP do jednego folderu.
  pause
  exit /b 1
)
start "" "%~dp0index.html"
exit /b 0
