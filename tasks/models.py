"""
models.py - Defines the database structure for our Task.

Each Task has:
  - title      : The text of the to-do item
  - completed  : Whether the task is done (True/False)
  - created_at : When the task was created (auto-filled)
"""

from django.db import models


class Task(models.Model):
    # The task text (max 255 characters, required)
    title = models.CharField(max_length=255)

    # Is this task done? Defaults to False when created
    completed = models.BooleanField(default=False)

    # Automatically set when the task is first created
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        # Show newest tasks first when querying
        ordering = ['-created_at']

    def __str__(self):
        # Human-readable label in the Django admin
        status = "✓" if self.completed else "○"
        return f"{status} {self.title}"
