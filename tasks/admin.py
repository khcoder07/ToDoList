"""
admin.py - Register our Task model with Django's admin panel.
After running the server, visit /admin/ to manage tasks via a GUI.
"""

from django.contrib import admin
from .models import Task


@admin.register(Task)
class TaskAdmin(admin.ModelAdmin):
    # Columns to show in the task list in admin
    list_display = ['id', 'title', 'completed', 'created_at']

    # Allow filtering by completion status
    list_filter = ['completed']

    # Allow searching by title
    search_fields = ['title']

    # Allow clicking 'completed' to toggle it directly in the list
    list_editable = ['completed']
