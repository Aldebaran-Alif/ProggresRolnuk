@echo off
title Rolnuk Progress - Auto Update (tiap 10 menit)
echo Auto update data website Rolnuk aktif. Tutup jendela ini untuk berhenti.
:loop
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0update-data.ps1"
echo [%date% %time%] update selesai, tunggu 10 menit...
powershell -NoProfile -Command "Start-Sleep -Seconds 600"
goto loop
