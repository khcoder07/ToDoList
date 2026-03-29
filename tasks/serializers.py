"""
serializers.py - Converts Task objects to/from JSON.

The serializer handles:
  - Turning a Task database object → JSON (for API responses)
  - Turning JSON request data → a validated Task object (for creating/updating)
"""

from rest_framework import serializers
from .models import Task


class TaskSerializer(serializers.ModelSerializer):
    class Meta:
        model = Task  # Which model to serialize

        # Which fields to include in the JSON output
        fields = ['id', 'title', 'completed', 'created_at']

        # 'id' and 'created_at' are auto-generated, so make them read-only
        read_only_fields = ['id', 'created_at']
