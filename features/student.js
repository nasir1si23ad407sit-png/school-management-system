/**
 * Student Master Feature
 * Handles student management: add, edit, delete, filter
 * STEP 7: Protected with permissions
 */

function renderStudentPage() {
  // Check read permission
  if (!canRead('student')) {
    return `
      <div class="alert alert-danger" role="alert">
        <i class="bi bi-exclamation-circle me-2"></i>
        You don't have permission to access Student Master. Contact administrator.
      </div>
    `;
  }

  const filtered = APP_STATE.students.filter(s =>
    s.name.toLowerCase().includes(APP_STATE.filters.studentName.toLowerCase()) &&
    s.class.toLowerCase().includes(APP_STATE.filters.studentClass.toLowerCase()) &&
    s.status.toLowerCase().includes(APP_STATE.filters.studentStatus.toLowerCase())
  );
  
  return `
    <div class="mb-4">
      <h2 class="fw-bold mb-0 text-dark">Student Master</h2>
      <p class="text-muted small">Manage student records and academic information</p>
    </div>
    <div class="row mb-4 g-3">
      <div class="col-md-3"><input type="text" class="form-control" placeholder="Filter by Name" value="${APP_STATE.filters.studentName}" onkeyup="updateFilter('studentName', this.value)"></div>
      <div class="col-md-3"><input type="text" class="form-control" placeholder="Filter by Class" value="${APP_STATE.filters.studentClass}" onkeyup="updateFilter('studentClass', this.value)"></div>
      <div class="col-md-3">
        <select class="form-control" onchange="updateFilter('studentStatus', this.value)">
          <option value="">All Status</option>
          <option value="Active" ${APP_STATE.filters.studentStatus === 'Active' ? 'selected' : ''}>Active</option>
          <option value="Inactive" ${APP_STATE.filters.studentStatus === 'Inactive' ? 'selected' : ''}>Inactive</option>
        </select>
      </div>
      <div class="col-md-3">${canAdd('student') ? '<button class="btn btn-primary w-100" data-bs-toggle="modal" data-bs-target="#studentModal"><i class="bi bi-plus-circle"></i> Add Student</button>' : '<button class="btn btn-secondary w-100" disabled><i class="bi bi-lock"></i> Add Restricted</button>'}</div>
    </div>
    <div class="card border-0">
      <div class="table-responsive">
        <table class="table table-hover mb-0">
          <thead class="table-light"><tr><th>Name</th><th>Email</th><th>Roll Number</th><th>Branch</th><th>Class</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            ${(filtered.length > 0 ? filtered : MOCK_STUDENTS).map(student => `
              <tr>
                <td class="fw-bold">${student.name}</td>
                <td>${student.email}</td>
                <td>${student.rollNumber}</td>
                <td>${student.branch}</td>
                <td>${student.class}</td>
                <td><span class="badge ${student.status === 'Active' ? 'bg-success' : 'bg-danger'}">${student.status}</span></td>
                <td>
                  ${canEdit('student') ? `<button class="btn btn-sm btn-warning" onclick="editStudent(${student.id})">Edit</button>` : ''}
                  ${canDelete('student') ? `<button class="btn btn-sm btn-danger" onclick="deleteStudent(${student.id})">Delete</button>` : ''}
                  ${!canEdit('student') && !canDelete('student') ? '<span class="text-muted small">No actions</span>' : ''}
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function saveStudent() {
  const student = {
    name: document.getElementById('studentName').value,
    email: document.getElementById('studentEmail').value,
    rollNumber: document.getElementById('studentRoll').value,
    branch: document.getElementById('studentBranch').value,
    class: document.getElementById('studentClass').value,
    status: document.getElementById('studentStatus').value
  };
  if (!student.name || !student.email || !student.rollNumber) {
    showToast('Please fill all required fields', 'error');
    return;
  }
  
  if (APP_STATE.editingId) {
    const index = APP_STATE.students.findIndex(s => s.id === APP_STATE.editingId);
    if (index !== -1) {
      student.id = APP_STATE.editingId;
      APP_STATE.students[index] = student;
      apiFetch(`/students/${APP_STATE.editingId}`, { method: 'PUT', body: JSON.stringify(student) });
      showToast('Student updated successfully', 'success');
      APP_STATE.editingId = null;
    }
  } else {
    apiFetch('/students', { method: 'POST', body: JSON.stringify(student) });
    APP_STATE.students.push({ ...student, id: Date.now() });
    showToast('Student added successfully', 'success');
  }
  
  bootstrap.Modal.getInstance(document.getElementById('studentModal')).hide();
  render();
}

function editStudent(id) {
  const student = APP_STATE.students.find(s => s.id === id);
  if (!student) {
    showToast('Student not found', 'error');
    return;
  }
  
  APP_STATE.editingId = id;
  document.getElementById('studentName').value = student.name;
  document.getElementById('studentEmail').value = student.email;
  document.getElementById('studentRoll').value = student.rollNumber;
  document.getElementById('studentBranch').value = student.branch;
  document.getElementById('studentClass').value = student.class;
  document.getElementById('studentStatus').value = student.status;
  
  const modal = new bootstrap.Modal(document.getElementById('studentModal'));
  modal.show();
  showToast('Edit mode: Update the details and save', 'info');
}

function deleteStudent(id) {
  if (confirm('Delete this student?')) {
    apiFetch(`/students/${id}`, { method: 'DELETE' });
    APP_STATE.students = APP_STATE.students.filter(s => s.id !== id);
    render();
    showToast('Student deleted successfully', 'success');
  }
}
