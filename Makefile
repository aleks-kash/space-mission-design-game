# Makefile — Space Mission Design Game & Mission Command Center
.PHONY: help install up down dev build build-frontend build-itch dev-react-game build-react-game build-react-itch exe rag-index rag-search clean

# Platform detection & binaries
PYTHON ?= .\venv\Scripts\python.exe
PYINSTALLER ?= .\venv\Scripts\pyinstaller.exe

help:
	@echo ====================================================================
	@echo 🛰️ Space Mission Design Game — Build & Command Automation
	@echo ====================================================================
	@echo   make install        - Install python venv, backend & frontend deps
	@echo   make dev            - Build frontend & run local Django server
	@echo   make build          - Build production frontend (HTML5 for itch.io)
	@echo   make build-itch     - Package dist/ into itch.io deployable ZIP bundle
	@echo   make dev-react-game - Run Vite dev server for standalone game_on_react
	@echo   make build-react-game - Build standalone game_on_react
	@echo   make build-react-itch - Package game_on_react into itch.io deployable ZIP
	@echo   make exe            - Build standalone desktop executable via PyInstaller
	@echo   make up             - Start containers via Docker Compose
	@echo   make down           - Stop Docker Compose containers
	@echo   make rag-index      - Reindex raw/ & wiki/ knowledge base in ChromaDB
	@echo   make rag-search Q="query" - Run semantic search across knowledge base
	@echo ====================================================================

install:
	@echo [1/3] Setting up Python virtual environment...
	python -m venv venv
	@echo [2/3] Installing Python backend & ChromaDB dependencies...
	$(PYTHON) -m pip install --upgrade pip
	$(PYTHON) -m pip install -r game/backend/requirements.txt
	@echo [3/3] Installing React Frontend dependencies...
	cd game/frontend && npm install
	@echo [OK] Installation complete!

build: build-frontend

build-frontend:
	@echo Building React TypeScript frontend...
	cd game/frontend && npm run build
	@echo [OK] Frontend built to game/frontend/dist/

build-itch: build-frontend
	@echo Packaging game/frontend/dist for itch.io HTML5 upload...
	powershell -Command "Compress-Archive -Path game/frontend/dist/* -DestinationPath game/space-mission-itch-html5.zip -Force"
	@echo [OK] Created game/space-mission-itch-html5.zip ready for itch.io!

dev-react-game:
	@echo Starting Vite dev server for game_on_react...
	npm --prefix game_on_react run dev

build-react-game:
	@echo Building standalone React TypeScript game in game_on_react...
	npm --prefix game_on_react run build
	@echo [OK] Built in game_on_react/dist/

build-react-itch: build-react-game
	@echo Packaging game_on_react for itch.io HTML5...
	powershell -Command "Compress-Archive -Path game_on_react/dist/* -DestinationPath game_on_react/space-mission-itch.zip -Force"
	@echo [OK] Created game_on_react/space-mission-itch.zip ready for itch.io!


exe: build-frontend
	@echo Building standalone Windows desktop executable with PyInstaller...
	cd game && ..\$(PYINSTALLER) --noconfirm space-mission.spec
	@echo [OK] Executable generated in game/dist/space-mission-design-game.exe

dev: build-frontend
	@echo Starting local development server on http://127.0.0.1:8000/
	powershell -Command "Start-Process 'http://127.0.0.1:8000/api/status/'"
	cd game/backend && ..\..\$(PYTHON) manage.py runserver 0.0.0.0:8000

up:
	@echo Starting Docker Compose stack...
	docker compose up --build -d
	@echo [OK] Services started: Backend at :8000, Frontend at :5173

down:
	@echo Stopping Docker Compose stack...
	docker compose down

rag-index:
	@echo Indexing mission_command_center knowledge base into ChromaDB...
	$(PYTHON) mission_command_center/tools/archive_rag.py index

rag-search:
	$(PYTHON) mission_command_center/tools/archive_rag.py search "$(Q)"
