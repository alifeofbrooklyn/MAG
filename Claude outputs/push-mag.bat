@echo off
chcp 65001 >nul
REM ===== push-mag.bat : อัปโหลดเว็บ MAG ขึ้น GitHub (Vercel จะ deploy ให้อัตโนมัติ) =====
cd /d D:\MAG
if errorlevel 1 (
  echo ไม่พบโฟลเดอร์ D:\MAG
  pause
  exit /b 1
)

echo.
echo === ไฟล์ที่เปลี่ยน ===
git status --short
echo.

git add -A
git commit -m "Multi-page site, page loader, English only, new navbar, Management Team page, PMS 300 colour"
git push origin main

echo.
if errorlevel 1 (
  echo *** push ไม่สำเร็จ - ถ่ายภาพหน้าจอนี้ส่งมาได้เลย ***
) else (
  echo *** push สำเร็จ - รอ Vercel deploy ประมาณ 1-2 นาที ***
)
echo.
pause
