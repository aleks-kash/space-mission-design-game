@echo off
REM Windows Make wrapper for Space Mission Design Game

SET PYTHON=venv\Scripts\python.exe
SET PYINSTALLER=venv\Scripts\pyinstaller.exe

IF "%1"=="" GOTO help
IF "%1"=="help" GOTO help
IF "%1"=="install" GOTO install
IF "%1"=="build" GOTO build
IF "%1"=="build-frontend" GOTO build_frontend
IF "%1"=="build-itch" GOTO build_itch
IF "%1"=="dev-react-game" GOTO dev_react_game
IF "%1"=="build-react-game" GOTO build_react_game
IF "%1"=="build-react-itch" GOTO build_react_itch
IF "%1"=="exe" GOTO build_exe
IF "%1"=="dev" GOTO dev
IF "%1"=="up" GOTO up
IF "%1"=="down" GOTO down
IF "%1"=="rag-index" GOTO rag_index
IF "%1"=="rag-search" GOTO rag_search

echo Unknown target: %1
GOTO help

:help
echo ====================================================================
echo Space Mission Design Game - Commands
echo ====================================================================
echo   make install             - Setup venv, backend and frontend deps
echo   make dev                 - Run local servers and open browser
echo   make build               - Build React frontend
echo   make build-itch          - Build and compress HTML5 ZIP for itch.io (legacy)
echo   make dev-react-game      - Run standalone React game dev server (Vite)
echo   make build-react-game    - Build standalone React game (game_on_react)
echo   make build-react-itch    - Package game_on_react into itch.io ZIP
echo   make exe                 - Build standalone EXE with PyInstaller
echo   make up                  - Start Docker Compose stack
echo   make down                - Stop Docker Compose stack
echo   make rag-index           - Reindex knowledge base in ChromaDB
echo   make rag-search "query"  - Search ChromaDB archive
echo ====================================================================
GOTO end

:install
echo [1/3] Setting up Python virtual environment...
python -m venv venv
echo [2/3] Installing Python dependencies...
%PYTHON% -m pip install -r game\backend\requirements.txt
echo [3/3] Installing Frontend dependencies...
cd game\frontend && npm install && cd ..\..
echo [OK] Installed!
GOTO end

:build
:build_frontend
echo Building React TypeScript frontend...
cd game\frontend && npm run build && cd ..\..
echo [OK] Built in game/frontend/dist/
GOTO end

:build_itch
CALL :build_frontend
echo Packaging for itch.io HTML5...
powershell -Command "Compress-Archive -Path game/frontend/dist/* -DestinationPath game/space-mission-itch-html5.zip -Force"
echo [OK] Created game/space-mission-itch-html5.zip!
GOTO end

:dev_react_game
echo Starting Vite dev server for game_on_react...
powershell -Command "Start-Process 'http://localhost:5174/'"
npm --prefix game_on_react run dev
GOTO end

:build_react_game
echo Building standalone React TypeScript game in game_on_react...
npm --prefix game_on_react run build
echo [OK] Built in game_on_react/dist/
GOTO end

:build_react_itch
CALL npm --prefix game_on_react run build
echo Packaging game_on_react for itch.io HTML5 (cross-platform zip)...
powershell -Command "cd game_on_react/dist; tar -a -c -f ../space-mission-itch.zip *"
echo [OK] Created game_on_react/space-mission-itch.zip ready for itch.io!
GOTO end


:build_exe
CALL :build_frontend
echo Building executable with PyInstaller...
cd game && ..\%PYINSTALLER% --noconfirm space-mission.spec && cd ..
echo [OK] Executable generated in game/dist/
GOTO end

:dev
CALL :build_frontend
echo Starting Django server...
powershell -Command "Start-Process 'http://127.0.0.1:8000/api/status/'"
cd game\backend && ..\..\%PYTHON% manage.py runserver 0.0.0.0:8000
GOTO end

:up
docker compose up --build -d
GOTO end

:down
docker compose down
GOTO end

:rag_index
%PYTHON% mission_command_center\tools\archive_rag.py index
GOTO end

:rag_search
%PYTHON% mission_command_center\tools\archive_rag.py search "%2"
GOTO end

:end
