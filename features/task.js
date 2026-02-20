/**
 * Tasks Master Feature
 * Handles task management: add, edit, delete, filter
 */

function renderTasksPage() {
  const filtered = APP_STATE.tasks.filter(t =>
    t.priority.toLowerCase().includes(APP_STATE.filters.taskPriority.toLowerCase())
  );
  
  return `
    <div class="mb-4">
      <h2 class="fw-bold mb-0 text-dark">Tasks Master</h2>
      <p class="text-muted small">Track and manage academic and administrative tasks</p>
    </div>
    <div class="row mb-4 g-3">
      <div class="col-md-3">
        <select class="form-control" onchange="updateFilter('taskPriority', this.value)">
          <option value="">All Priorities</option>
          <option value="High" ${APP_STATE.filters.taskPriority === 'High' ? 'selected' : ''}>High</option>
          <option value="Medium" ${APP_STATE.filters.taskPriority === 'Medium' ? 'selected' : ''}>Medium</option>
          <option value="Low" ${APP_STATE.filters.taskPriority === 'Low' ? 'selected' : ''}>Low</option>
        </select>
      </div>
      <div class="col-md-9"><button class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#taskModal"><i class="bi bi-plus-circle"></i> Add Task</button></div>
    </div>
    <div class="row g-3">
      ${(filtered.length > 0 ? filtered : MOCK_TASKS).map(task => `
        <div class="col-md-6">
          <div class="card border-0 h-100">
            <div class="card-body">
              <div class="d-flex justify-content-between align-items-start mb-2">
                <h5 class="fw-bold mb-0">${task.title}</h5>
                <span class="badge ${task.priority === 'High' ? 'bg-danger' : task.priority === 'Medium' ? 'bg-warning' : 'bg-info'}">${task.priority}</span>
              </div>
              <p class="text-muted small mb-2">${task.description}</p>
              <div class="d-flex justify-content-between align-items-center">
                <small class="text-muted">Due: ${task.dueDate}</small>
                <span class="badge ${task.status === 'Completed' ? 'bg-success' : 'bg-secondary'}">${task.status}</span>
              </div>
              <div class="mt-3">
                <button class="btn btn-sm btn-warning" onclick="editTask(${task.id})">Edit</button>
                <button class="btn btn-sm btn-danger" onclick="deleteTask(${task.id})">Delete</button>
              </div>
            </div>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

function saveTask() {
  const task = {
    title: document.getElementById('taskTitle').value,
    description: document.getElementById('taskDescription').value,
    priority: document.getElementById('taskPriority').value,
    dueDate: document.getElementById('taskDueDate').value,
    status: document.getElementById('taskStatus')?.value || 'Pending'
  };
  if (!task.title || !task.dueDate) {
    showToast('Please fill all required fields', 'error');
    return;
  }
  
  if (APP_STATE.editingId) {
    const index = APP_STATE.tasks.findIndex(t => t.id === APP_STATE.editingId);
    if (index !== -1) {
      task.id = APP_STATE.editingId;
      APP_STATE.tasks[index] = task;
      apiFetch(`/tasks/${APP_STATE.editingId}`, { method: 'PUT', body: JSON.stringify(task) });
      showToast('Task updated successfully', 'success');
      APP_STATE.editingId = null;
    }
  } else {
    apiFetch('/tasks', { method: 'POST', body: JSON.stringify(task) });
    APP_STATE.tasks.push({ ...task, id: Date.now() });
    showToast('Task added successfully', 'success');
  }
  
  bootstrap.Modal.getInstance(document.getElementById('taskModal')).hide();
  // Clear form
  document.getElementById('taskTitle').value = '';
  document.getElementById('taskDescription').value = '';
  document.getElementById('taskPriority').value = 'Medium';
  document.getElementById('taskDueDate').value = '';
  if (document.getElementById('taskStatus')) {
    document.getElementById('taskStatus').value = 'Pending';
  }
  render();
}

function editTask(id) {
  const task = APP_STATE.tasks.find(t => t.id === id);
  if (!task) {
    showToast('Task not found', 'error');
    return;
  }
  
  APP_STATE.editingId = id;
  document.getElementById('taskTitle').value = task.title;
  document.getElementById('taskDescription').value = task.description;
  document.getElementById('taskPriority').value = task.priority;
  document.getElementById('taskDueDate').value = task.dueDate;
  if (document.getElementById('taskStatus')) {
    document.getElementById('taskStatus').value = task.status;
  }
  
  const modal = new bootstrap.Modal(document.getElementById('taskModal'));
  modal.show();
  showToast('Edit mode: Update the details and save', 'info');
}

function deleteTask(id) {
  if (confirm('Delete this task?')) {
    apiFetch(`/tasks/${id}`, { method: 'DELETE' });
    APP_STATE.tasks = APP_STATE.tasks.filter(t => t.id !== id);
    render();
    showToast('Task deleted successfully', 'success');
  }
}
