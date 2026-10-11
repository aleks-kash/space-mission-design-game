"""
Desktop launcher for Space Mission Design Game.
Used when packaging with PyInstaller as a standalone desktop executable.
"""

import os
import sys
import webbrowser
import threading
import time

# Set up Django environment
os.environ.setdefault("DJANGO_SETTINGS_MODULE", "space_mission_backend.settings")

def open_browser():
    time.sleep(1.5)
    webbrowser.open("http://127.0.0.1:8000/")

if __name__ == "__main__":
    from django.core.management import execute_from_command_line
    threading.Thread(target=open_browser, daemon=True).start()
    execute_from_command_line(["manage.py", "runserver", "127.0.0.1:8000", "--noreload"])
