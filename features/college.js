/**
 * College Selection Feature
 * Handles college selection and custom college name input
 */

function renderCollegeSelection() {
  return `
    <div class="auth-wrapper min-vh-100">
      <div class="auth-blob" style="top: -10%; left: -10%;"></div>
      <div class="card border-0 shadow-lg" style="width: 500px; border-radius: 24px; z-index: 10; background: rgba(255, 255, 255, 0.95); backdrop-filter: blur(20px);">
        <div class="card-body p-5">
          <div class="text-center mb-5">
            <h3 class="fw-bold text-dark">Select Your College</h3>
            <p class="text-muted small">Choose from the list below or enter a custom college name</p>
          </div>
          
          <div class="mb-4">
            <label class="form-label small fw-bold text-secondary mb-3">AVAILABLE COLLEGES</label>
            <div class="row g-2 mb-4" style="max-height: 300px; overflow-y: auto;">
              ${COLLEGES.map(college => `
                <div class="col-12">
                  <button class="btn btn-outline-primary w-100 text-start py-2 px-3" onclick="selectCollege('${college.replace(/'/g, "\\'")}')">
                    <i class="bi bi-building me-2"></i>${college}
                  </button>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="mb-4">
            <label class="form-label small fw-bold text-secondary">OR ENTER CUSTOM NAME</label>
            <div class="d-flex gap-2">
              <input type="text" id="customCollege" class="form-control" placeholder="Enter college name...">
              <button class="btn btn-success px-4" onclick="selectCustomCollege()">Set</button>
            </div>
          </div>

          <button class="btn btn-secondary w-100 py-2" onclick="logout()">
            <i class="bi bi-arrow-left me-2"></i> Back to Login
          </button>
        </div>
      </div>
    </div>
  `;
}

function selectCollege(collegeName) {
  APP_STATE.collegeName = collegeName;
  APP_STATE.isSelectingCollege = false;
  APP_STATE.currentView = ViewType.DASHBOARD;
  loadData();
  showToast(`College selected: ${collegeName}`, 'success');
}

function selectCustomCollege() {
  const customInput = document.getElementById('customCollege');
  if (customInput && customInput.value.trim()) {
    APP_STATE.collegeName = customInput.value.trim();
    APP_STATE.isSelectingCollege = false;
    APP_STATE.currentView = ViewType.DASHBOARD;
    loadData();
    showToast(`College set to: ${APP_STATE.collegeName}`, 'success');
  } else {
    showToast('Please enter a college name', 'error');
  }
}
