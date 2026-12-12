@echo off
setlocal
cd /d "%~dp0"
title Vitrina - servidor local
where node >nul 2>&1
if errorlevel 1 goto missing
where npm >nul 2>&1
if errorlevel 1 goto missing
if not exist "node_modules\.bin\vite.cmd" (
  echo Instalando dependencias. Se necesita Internet la primera vez.
  call npm install
  if errorlevel 1 goto failed
)
echo Abriendo Vitrina. Mantenga esta ventana abierta mientras usa el catalogo.
call npm run dev -- --host 127.0.0.1 --open
if errorlevel 1 goto failed
exit /b 0
:missing
echo Instale Node.js 22 LTS o superior desde https://nodejs.org/ y vuelva a abrir este archivo.
pause
exit /b 1
:failed
echo No se pudo iniciar Vitrina. Revise el mensaje anterior y la conexion a Internet.
pause
exit /b 1
