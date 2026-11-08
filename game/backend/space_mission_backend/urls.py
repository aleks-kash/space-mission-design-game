import os
from django.conf import settings
from django.contrib import admin
from django.http import HttpResponse, Http404
from django.urls import path, re_path, include
from django.views.static import serve

def serve_spa_index(request):
    index_file = settings.FRONTEND_DIST_DIR / 'index.html'
    if index_file.exists():
        with open(index_file, 'rb') as f:
            return HttpResponse(f.read(), content_type='text/html')
    return HttpResponse(
        "<h1>Space Mission Design Game</h1><p>Frontend dist not found. Please build frontend first.</p>",
        status=200
    )

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include('simulator.urls')),
    # Serve assets and static files from frontend/dist
    re_path(r'^(?P<path>(assets|favicon\.svg|icons\.svg)/.*)$', serve, {'document_root': str(settings.FRONTEND_DIST_DIR)}),
    # Serve single-page app index.html for root and other client routes
    re_path(r'^(?!api/|admin/).*$', serve_spa_index),
]
