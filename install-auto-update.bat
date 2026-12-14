@echo off
rem Pasang update otomatis tiap 10 menit lewat Windows Task Scheduler (jalan walau jendela ditutup / setelah restart).
schtasks /Create /F /TN "RolnukProgressUpdate" /SC MINUTE /MO 10 ^
  /TR "powershell.exe -NoProfile -WindowStyle Hidden -ExecutionPolicy Bypass -File \"%~dp0update-data.ps1\""
if %errorlevel%==0 (
  schtasks /Run /TN "RolnukProgressUpdate" >nul
  echo Berhasil! Data website akan update otomatis tiap 10 menit.
  echo Untuk mematikan: schtasks /Delete /TN "RolnukProgressUpdate" /F
) else (
  echo Gagal. Coba klik kanan file ini lalu "Run as administrator".
)
pause
