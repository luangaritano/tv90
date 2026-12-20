@echo off
title TV 90 local
cd /d "%~dp0"
if not exist "%~dp0index.html" (
  echo.
  echo  Nao achei o index.html nesta pasta.
  echo  Descompacte o zip inteiro primeiro ^(botao direito ^> Extrair tudo^) e rode o iniciar.bat de dentro da pasta extraida.
  echo.
  pause
  exit /b 1
)
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0servidor.ps1" -Porta 9090
if errorlevel 1 pause
