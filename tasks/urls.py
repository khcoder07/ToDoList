"""
tasks/urls.py - URL routing for the Tasks API.

All these URLs are prefixed with /api/ (set in todo_project/urls.py):

  GET    /api/tasks/       → list all tasks
  POST   /api/tasks/       → create a new task
  PUT    /api/tasks/<id>/  → update task with given id
  DELETE /api/tasks/<id>/  → delete task with given id
"""

from django.urls import path
from .views import TaskListView, TaskDetailView

urlpatterns = [
    # List & create
    path('tasks/', TaskListView.as_view(), name='task-list'),

    # Update & delete (requires a task ID in the URL)
    path('tasks/<int:pk>/', TaskDetailView.as_view(), name='task-detail'),
]
