"""
Desktop launcher for Space Mission Design Game.
Used when packaging with PyInstaller as a standalone desktop executable (native window).
"""

import os
import sys
import threading
import time
import socket
import webview

# Set up Django environment
os.environ.setdefault("DJANGO_SETTINGS_MODULE", "space_mission_backend.settings")

def find_free_port() -> int:
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
        s.bind(('127.0.0.1', 0))
        return s.getsockname()[1]

def run_django_server(port: int):
    from django.core.management import execute_from_command_line
    # Suppress verbose terminal outputs when packed without console or running inside window
    execute_from_command_line(["manage.py", "runserver", f"127.0.0.1:{port}", "--noreload"])

def wait_for_server(port: int, timeout: float = 10.0) -> bool:
    start_time = time.time()
    while time.time() - start_time < timeout:
        try:
            with socket.create_connection(('127.0.0.1', port), timeout=0.5):
                return True
        except (OSError, ConnectionRefusedError):
            time.sleep(0.1)
    return False

if __name__ == "__main__":
    port = find_free_port()
    
    # Launch Django server thread
    server_thread = threading.Thread(target=run_django_server, args=(port,), daemon=True)
    server_thread.start()

    # Wait until Django is ready to respond
    wait_for_server(port)

    # Launch native desktop window via pywebview (Edge WebView2)
    webview.create_window(
        title="Space Mission Design Game — Mission Command Center",
        url=f"http://127.0.0.1:{port}/",
        width=1280,
        height=820,
        min_size=(960, 640),
        background_color='#070b14'
    )
    webview.start()
