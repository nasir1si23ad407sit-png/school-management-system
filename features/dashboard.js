/**
 * Dashboard Feature
 * Displays summary and college name management
 */

function renderDashboard() {
  return `
    <div class="row g-4">
      <div class="col-12">
        <div class="card border-0 p-5 text-center mb-2 overflow-hidden position-relative">
          ${APP_STATE.isEditingCollege ? `
            <div class="d-flex justify-content-center align-items-center gap-2 mb-3" style="max-width: 600px; margin: 0 auto;">
              <input type="text" id="editCollegeInput" class="form-control form-control-lg text-center fw-bold shadow-sm fs-4" value="${APP_STATE.collegeName}" placeholder="Enter College Name">
              <button class="btn btn-success btn-lg shadow-sm px-4" onclick="saveCollegeName()"><i class="bi bi-check-lg"></i> Save</button>
              <button class="btn btn-light btn-lg shadow-sm px-3" onclick="toggleEditCollegeName()"><i class="bi bi-x-lg"></i></button>
            </div>
          ` : `
            <div class="d-flex justify-content-center align-items-center gap-3 mb-2">
              <h1 class="fw-bold text-dark display-6 mb-0">${APP_STATE.collegeName}</h1>
              <button class="btn btn-light rounded-circle shadow-sm d-flex align-items-center justify-content-center" style="width: 45px; height: 45px;" onclick="toggleEditCollegeName()" title="Edit College Name">
                <i class="bi bi-pencil fs-5 text-secondary"></i>
              </button>
            </div>
          `}
          <p class="text-muted lead mb-0">Academic Excellence Through Modern Administration</p>
        </div>
      </div>
      <div class="col-md-3"><div class="card border-0 p-4"><h3 class="fw-bold mb-0">${APP_STATE.students.length || MOCK_STUDENTS.length}</h3><small class="text-uppercase fw-bold text-muted small">Students</small></div></div>
      <div class="col-md-3"><div class="card border-0 p-4"><h3 class="fw-bold mb-0">${APP_STATE.cities.length || MOCK_CITIES.length}</h3><small class="text-uppercase fw-bold text-muted small">Cities</small></div></div>
      <div class="col-md-3"><div class="card border-0 p-4"><h3 class="fw-bold mb-0">${(APP_STATE.tasks.length || MOCK_TASKS.length)}</h3><small class="text-uppercase fw-bold text-muted small">Tasks Assigned</small></div></div>
      <div class="col-md-3"><div class="card border-0 p-4"><h3 class="fw-bold mb-0">99.9%</h3><small class="text-uppercase fw-bold text-muted small">Uptime</small></div></div>
    </div>
  `;
}

function toggleEditCollegeName() {
  APP_STATE.isEditingCollege = !APP_STATE.isEditingCollege;
  render();
}

function saveCollegeName() {
  const input = document.getElementById('editCollegeInput');
  if (input && input.value.trim()) {
    APP_STATE.collegeName = input.value.trim();
    showToast(`College name updated to: ${APP_STATE.collegeName}`, 'success');
  } else {
    showToast('Please enter a college name', 'error');
  }
  APP_STATE.isEditingCollege = false;
  render();
}
