@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo Dang mo app Giao an Song ngu tai http://localhost:8765 ...
echo (Dong cua so nay de tat app)
start "" http://localhost:8765
python -m http.server 8765
if errorlevel 1 (
  echo.
  echo Khong tim thay Python. Hay cai Python tu https://www.python.org hoac dung ban tren web.
  pause
)
