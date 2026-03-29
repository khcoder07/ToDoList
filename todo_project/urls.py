"""
Main URL configuration for todo_project.
Routes:
  /         → serves the frontend HTML page
  /api/     → all REST API endpoints
  /admin/   → Django admin panel
"""

from django.contrib import admin
from django.urls import path, include
from django.views.generic import TemplateView

urlpatterns = [
    # Django admin
    path('admin/', admin.site.urls),

    # API endpoints (delegated to tasks/urls.py)
    path('api/', include('tasks.urls')),

    # Frontend - serve index.html at the root URL
    path('', TemplateView.as_view(template_name='index.html'), name='home'),
]
