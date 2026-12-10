@echo off
chcp 65001 >nul
REM ===== push-mag.bat : อัปโหลดเว็บ MAG ขึ้น GitHub (Vercel จะ deploy ให้อัตโนมัติ) =====
cd /d D:\MAG
if errorlevel 1 (
  echo ไม่พบโฟลเดอร์ D:\MAG
  pause
  exit /b 1
)
set "MSG=%~1"
if "%MSG%"=="" set "MSG=Update website"

echo ==== %date% %time% ==== > push-log.txt
git status --short >> push-log.txt 2>&1
git add -A >> push-log.txt 2>&1
git commit -m "%MSG%" >> push-log.txt 2>&1
git push origin main >> push-log.txt 2>&1
echo EXIT %errorlevel% >> push-log.txt
git log --oneline -3 >> push-log.txt 2>&1
type push-log.txt
echo.
echo เสร็จแล้ว - ปิดหน้าต่างนี้ได้เลย
timeout /t 15
