# ✦ Taskflow — Django To-Do App

A clean, full-stack To-Do List application built with **Django REST Framework** (backend) and **Vanilla JavaScript** (frontend).

---

## 📁 Project Structure

```
todo_project/
│
├── manage.py                    # Django management utility
├── requirements.txt             # Python dependencies
│
├── todo_project/                # Main Django project settings
│   ├── __init__.py
│   ├── settings.py              # App configuration
│   ├── urls.py                  # Root URL routing
│   └── wsgi.py
│
├── tasks/                       # The tasks Django app
│   ├── __init__.py
│   ├── admin.py                 # Django admin config
│   ├── apps.py
│   ├── models.py                # Task database model
│   ├── serializers.py           # JSON <-> Python conversion
│   ├── views.py                 # API logic (CRUD)
│   └── urls.py                  # API URL routing
│
├── templates/
│   └── index.html               # Single-page HTML frontend
│
└── static/
    ├── css/
    │   └── style.css            # App styles
    └── js/
        └── app.js               # Frontend JavaScript (Fetch API)
```

---

## 🚀 Setup Instructions (Step by Step)

### Step 1 — Prerequisites

Make sure you have **Python 3.10+** installed:

```bash
python --version
# Should show Python 3.10.x or higher
```

### Step 2 — Navigate to the project folder

```bash
cd todo_project
```

### Step 3 — Create a virtual environment

```bash
# Create the virtual environment
python -m venv venv

# Activate it:
# On macOS/Linux:
source venv/bin/activate

# On Windows:
venv\Scripts\activate
```

You should see `(venv)` appear in your terminal.

### Step 4 — Install dependencies

```bash
pip install -r requirements.txt
```

This installs:
- `Django` — web framework
- `djangorestframework` — REST API tools
- `django-cors-headers` — allows the frontend to talk to the API

### Step 5 — Run database migrations

```bash
python manage.py migrate
```

This creates the SQLite database (`db.sqlite3`) and sets up the `tasks` table.

### Step 6 — (Optional) Create an admin user

```bash
python manage.py createsuperuser
```

Follow the prompts to set a username and password. You can then visit `/admin/` to manage tasks via Django's admin panel.

### Step 7 — Start the development server

```bash
python manage.py runserver
```

### Step 8 — Open the app in your browser

```
http://127.0.0.1:8000/
```

That's it! 🎉

---

## 🔌 API Endpoints

| Method | URL                   | Description          |
|--------|-----------------------|----------------------|
| GET    | `/api/tasks/`         | Get all tasks        |
| POST   | `/api/tasks/`         | Create a new task    |
| PUT    | `/api/tasks/<id>/`    | Update a task        |
| DELETE | `/api/tasks/<id>/`    | Delete a task        |

### Example API usage (curl)

```bash
# List all tasks
curl http://127.0.0.1:8000/api/tasks/

# Create a task
curl -X POST http://127.0.0.1:8000/api/tasks/ \
  -H "Content-Type: application/json" \
  -d '{"title": "Buy groceries"}'

# Mark task #1 as completed
curl -X PUT http://127.0.0.1:8000/api/tasks/1/ \
  -H "Content-Type: application/json" \
  -d '{"completed": true}'

# Delete task #1
curl -X DELETE http://127.0.0.1:8000/api/tasks/1/
```

---

## 🗄️ Task Model

```python
class Task(models.Model):
    title      = models.CharField(max_length=255)   # Task text
    completed  = models.BooleanField(default=False) # Done?
    created_at = models.DateTimeField(auto_now_add=True) # Timestamp
```

---

## 🔧 Troubleshooting

**"ModuleNotFoundError: No module named 'django'"**
→ Make sure your virtual environment is activated (`source venv/bin/activate`)

**"OperationalError: no such table: tasks_task"**
→ Run `python manage.py migrate`

**Static files (CSS/JS) not loading**
→ Make sure `DEBUG = True` in `settings.py` for development

**CORS errors in browser console**
→ `django-cors-headers` is included and configured — if you're running on a different port, it should still work.

---

## 📦 Tech Stack

| Layer    | Technology                |
|----------|---------------------------|
| Backend  | Python, Django 4.x        |
| REST API | Django REST Framework      |
| Database | SQLite (dev)               |
| Frontend | HTML, CSS, Vanilla JS      |
| Fonts    | Syne + DM Sans (Google)    |
