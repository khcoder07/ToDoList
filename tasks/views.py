"""
views.py - The API logic for handling HTTP requests.

Two view classes handle all CRUD operations:

  TaskListView     → GET /api/tasks/       (list all tasks)
                   → POST /api/tasks/      (create a new task)

  TaskDetailView   → PUT /api/tasks/<id>/  (update a task)
                   → DELETE /api/tasks/<id>/ (delete a task)
"""

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from django.shortcuts import get_object_or_404

from .models import Task
from .serializers import TaskSerializer


class TaskListView(APIView):
    """
    Handles listing all tasks and creating new ones.
    """

    def get(self, request):
        """
        GET /api/tasks/
        Returns a JSON list of all tasks, ordered newest first.
        """
        tasks = Task.objects.all()
        serializer = TaskSerializer(tasks, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

    def post(self, request):
        """
        POST /api/tasks/
        Creates a new task from the JSON body: { "title": "Buy milk" }
        Returns the created task with its new ID.
        """
        serializer = TaskSerializer(data=request.data)

        if serializer.is_valid():
            serializer.save()  # Saves to the database
            return Response(serializer.data, status=status.HTTP_201_CREATED)

        # If data was invalid (e.g. missing title), return errors
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class TaskDetailView(APIView):
    """
    Handles updating and deleting a specific task by its ID.
    """

    def put(self, request, pk):
        """
        PUT /api/tasks/<id>/
        Updates an existing task. Accepts partial updates (only changed fields).
        Example body: { "completed": true }
        """
        # Get the task or return 404 if not found
        task = get_object_or_404(Task, pk=pk)

        # partial=True allows updating just some fields (e.g. only 'completed')
        serializer = TaskSerializer(task, data=request.data, partial=True)

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_200_OK)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def delete(self, request, pk):
        """
        DELETE /api/tasks/<id>/
        Permanently deletes a task from the database.
        """
        task = get_object_or_404(Task, pk=pk)
        task.delete()

        # 204 No Content = success, nothing to return
        return Response(status=status.HTTP_204_NO_CONTENT)
