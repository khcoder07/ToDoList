/**
 * app.js — Taskflow Frontend
 *
 * Communicates with the Django REST API using fetch().
 * All CRUD operations (Create, Read, Update, Delete) are handled here.
 *
 * API Base URL: /api/tasks/
 */

// ─── Constants ────────────────────────────────────────
const API_URL = '/api/tasks/';

// ─── State ────────────────────────────────────────────
let tasks = [];          // All tasks from the server
let currentFilter = 'all'; // 'all' | 'pending' | 'completed'
let editingTaskId = null;  // ID of task being edited in modal

// ─── DOM References ───────────────────────────────────
const taskInput    = document.getElementById('task-input');
const addBtn       = document.getElementById('add-btn');
const taskList     = document.getElementById('task-list');
const emptyState   = document.getElementById('empty-state');
const modalOverlay = document.getElementById('modal-overlay');
const editInput    = document.getElementById('edit-input');
const modalCancel  = document.getElementById('modal-cancel');
const modalSave    = document.getElementById('modal-save');
const statTotal    = document.getElementById('stat-total');
const statDone     = document.getElementById('stat-done');
const statPending  = document.getElementById('stat-pending');


// ═══════════════════════════════════════════════════════
//  API FUNCTIONS
// ═══════════════════════════════════════════════════════

/**
 * Fetch all tasks from the server.
 * GET /api/tasks/
 */
async function fetchTasks() {
  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error('Failed to fetch tasks');
    tasks = await res.json();
    renderTasks();
  } catch (err) {
    console.error('Error fetching tasks:', err);
    showToast('Could not load tasks. Is the server running?', 'error');
  }
}

/**
 * Create a new task.
 * POST /api/tasks/ with body: { title }
 */
async function createTask(title) {
  try {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title }),
    });

    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.title?.[0] || 'Failed to create task');
    }

    const newTask = await res.json();
    tasks.unshift(newTask); // Add to front of local array
    renderTasks();
    showToast('Task added!');
  } catch (err) {
    console.error('Error creating task:', err);
    showToast(err.message, 'error');
  }
}

/**
 * Update a task (title, completed status, or both).
 * PUT /api/tasks/<id>/ with body: { ...fields }
 */
async function updateTask(id, data) {
  try {
    const res = await fetch(`${API_URL}${id}/`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    if (!res.ok) throw new Error('Failed to update task');

    const updated = await res.json();

    // Replace old task in local array with updated one
    tasks = tasks.map(t => t.id === id ? updated : t);
    renderTasks();
  } catch (err) {
    console.error('Error updating task:', err);
    showToast('Could not update task.', 'error');
  }
}

/**
 * Delete a task permanently.
 * DELETE /api/tasks/<id>/
 */
async function deleteTask(id) {
  try {
    const res = await fetch(`${API_URL}${id}/`, {
      method: 'DELETE',
    });

    if (!res.ok) throw new Error('Failed to delete task');

    // Remove from local array
    tasks = tasks.filter(t => t.id !== id);
    renderTasks();
    showToast('Task deleted.');
  } catch (err) {
    console.error('Error deleting task:', err);
    showToast('Could not delete task.', 'error');
  }
}


// ═══════════════════════════════════════════════════════
//  RENDER FUNCTIONS
// ═══════════════════════════════════════════════════════

/**
 * Re-render the task list based on current filter.
 * Also updates stats counters.
 */
function renderTasks() {
  // Filter tasks based on active tab
  const filtered = tasks.filter(task => {
    if (currentFilter === 'pending')   return !task.completed;
    if (currentFilter === 'completed') return task.completed;
    return true; // 'all'
  });

  // Update stats
  const doneCount    = tasks.filter(t => t.completed).length;
  const pendingCount = tasks.filter(t => !t.completed).length;
  statTotal.textContent   = tasks.length;
  statDone.textContent    = doneCount;
  statPending.textContent = pendingCount;

  // Clear current list
  taskList.innerHTML = '';

  // Show/hide empty state
  if (filtered.length === 0) {
    emptyState.style.display = 'block';
    return;
  }
  emptyState.style.display = 'none';

  // Build and append each task item
  filtered.forEach((task, index) => {
    const li = buildTaskElement(task, index);
    taskList.appendChild(li);
  });
}

/**
 * Build a single <li> element for a task.
 */
function buildTaskElement(task, index) {
  const li = document.createElement('li');
  li.className = `task-item${task.completed ? ' completed' : ''}`;
  li.dataset.id = task.id;

  // Stagger the fade-in animation
  li.style.animationDelay = `${index * 0.04}s`;

  li.innerHTML = `
    <!-- Checkbox circle -->
    <button class="task-check" title="${task.completed ? 'Mark as pending' : 'Mark as done'}" aria-label="Toggle completion">
      ${task.completed ? '✓' : ''}
    </button>

    <!-- Task title text -->
    <span class="task-title">${escapeHtml(task.title)}</span>

    <!-- Edit / Delete buttons -->
    <div class="task-actions">
      <button class="btn-icon edit" title="Edit task" aria-label="Edit task">
        ✎
      </button>
      <button class="btn-icon delete" title="Delete task" aria-label="Delete task">
        ✕
      </button>
    </div>
  `;

  // Toggle completed when clicking the checkbox
  li.querySelector('.task-check').addEventListener('click', () => {
    updateTask(task.id, { completed: !task.completed });
  });

  // Open edit modal
  li.querySelector('.btn-icon.edit').addEventListener('click', () => {
    openEditModal(task);
  });

  // Delete the task
  li.querySelector('.btn-icon.delete').addEventListener('click', () => {
    deleteTask(task.id);
  });

  return li;
}


// ═══════════════════════════════════════════════════════
//  EDIT MODAL
// ═══════════════════════════════════════════════════════

/** Open the edit modal and pre-fill the input with existing title. */
function openEditModal(task) {
  editingTaskId = task.id;
  editInput.value = task.title;
  modalOverlay.classList.add('active');
  editInput.focus();
  editInput.select(); // Select all text for easy replacement
}

/** Close the edit modal. */
function closeEditModal() {
  modalOverlay.classList.remove('active');
  editingTaskId = null;
  editInput.value = '';
}

/** Save the edited title. */
async function saveEdit() {
  const newTitle = editInput.value.trim();
  if (!newTitle) {
    editInput.classList.add('shake');
    setTimeout(() => editInput.classList.remove('shake'), 400);
    return;
  }

  closeEditModal();
  await updateTask(editingTaskId, { title: newTitle });
  showToast('Task updated!');
}

// Modal event listeners
modalCancel.addEventListener('click', closeEditModal);
modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) closeEditModal();
});
modalSave.addEventListener('click', saveEdit);

// Save on Enter key in modal
editInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') saveEdit();
  if (e.key === 'Escape') closeEditModal();
});


// ═══════════════════════════════════════════════════════
//  EVENT LISTENERS
// ═══════════════════════════════════════════════════════

/** Add task when clicking the + button. */
addBtn.addEventListener('click', handleAddTask);

/** Add task when pressing Enter in the input. */
taskInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') handleAddTask();
});

/** Handle adding a task: validate, then call createTask(). */
async function handleAddTask() {
  const title = taskInput.value.trim();
  if (!title) {
    // Briefly highlight the input to indicate it's required
    taskInput.focus();
    taskInput.style.borderColor = 'var(--danger)';
    setTimeout(() => (taskInput.style.borderColor = ''), 1000);
    return;
  }

  taskInput.value = ''; // Clear input immediately for better UX
  await createTask(title);
}

/** Handle filter tab switching. */
document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    currentFilter = tab.dataset.filter;
    renderTasks();
  });
});


// ═══════════════════════════════════════════════════════
//  UTILITY FUNCTIONS
// ═══════════════════════════════════════════════════════

/**
 * Escape HTML special characters to prevent XSS attacks.
 * Always escape user-provided content before inserting into the DOM!
 */
function escapeHtml(text) {
  const div = document.createElement('div');
  div.appendChild(document.createTextNode(text));
  return div.innerHTML;
}

/**
 * Show a temporary toast notification.
 * @param {string} message - The message to display
 * @param {string} type    - 'success' (default) or 'error'
 */
function showToast(message, type = 'success') {
  // Remove any existing toast
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  toast.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    background: ${type === 'error' ? 'var(--danger)' : 'var(--success)'};
    color: #000;
    padding: 10px 18px;
    border-radius: 10px;
    font-size: 14px;
    font-weight: 500;
    z-index: 999;
    animation: fadeIn 0.3s ease;
    box-shadow: 0 4px 20px rgba(0,0,0,0.3);
  `;

  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 2500);
}


// ═══════════════════════════════════════════════════════
//  INIT — Load tasks when the page first loads
// ═══════════════════════════════════════════════════════
fetchTasks();
