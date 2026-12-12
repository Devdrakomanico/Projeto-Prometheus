@echo off
setlocal
cd /d "%~dp0"
where py >nul 2>nul
if not errorlevel 1 (
  py -3 -c "import http.server" >nul 2>nul
  if not errorlevel 1 goto launch_py
)
where python >nul 2>nul
if errorlevel 1 goto missing
python -c "import http.server" >nul 2>nul
if errorlevel 1 goto missing
goto launch_python
:launch_py
start "" cmd /c "timeout /t 2 /nobreak >nul & start http://127.0.0.1:8765/"
echo Abra http://127.0.0.1:8765/ no navegador. Mantenha esta janela aberta.
py -3 -m http.server 8765 --bind 127.0.0.1
goto done
:launch_python
start "" cmd /c "timeout /t 2 /nobreak >nul & start http://127.0.0.1:8765/"
echo Abra http://127.0.0.1:8765/ no navegador. Mantenha esta janela aberta.
python -m http.server 8765 --bind 127.0.0.1
goto done
:missing
echo Python 3 nao encontrado. Instale Python 3 ou use um servidor HTTP local.
:done
pause
