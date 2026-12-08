@echo off
setlocal
cd /d "%~dp0"
if not exist ".venv-tria\Scripts\python.exe" (
  call iniciar_tria_windows.cmd
  exit /b
)
".venv-tria\Scripts\python.exe" -c "import torch, torchxrayvision, uvicorn, tria.api" || exit /b 1
set "TRIA_MODEL_BACKEND=xrv"
echo TrIA NF4: http://127.0.0.1:8000
".venv-tria\Scripts\python.exe" -m uvicorn tria.api:app --host 127.0.0.1 --port 8000
