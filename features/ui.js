/**
 * UI Components & Modals
 * Renders reusable modals and UI elements
 */

function renderModals() {
  return `
    <div class="modal fade" id="cityModal" tabindex="-1"><div class="modal-dialog"><div class="modal-content">
      <div class="modal-header"><h5 class="modal-title">Add City</h5><button type="button" class="btn-close" data-bs-dismiss="modal"></button></div>
      <div class="modal-body">
        <input type="text" class="form-control mb-3" id="cityName" placeholder="City Name">
        <select class="form-control mb-3" id="cityCountry" onchange="updateStateSuggestions(this.value)">
          <option value="">Select Country</option>
          ${Object.keys(COUNTRY_STATE_MAP).map(c => `<option value="${c}">${c}</option>`).join('')}
        </select>
        <input type="text" class="form-control mb-3" id="cityState" list="sList" placeholder="State">
        <datalist id="sList"></datalist>
        <input type="text" class="form-control mb-3" id="cityTimezone" placeholder="Timezone (e.g., IST (UTC+5:30))">
      </div>
      <div class="modal-footer"><button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button><button type="button" class="btn btn-primary" onclick="saveCity()">Save</button></div>
    </div></div></div>

    <div class="modal fade" id="studentModal" tabindex="-1"><div class="modal-dialog"><div class="modal-content">
      <div class="modal-header"><h5 class="modal-title">Add Student</h5><button type="button" class="btn-close" data-bs-dismiss="modal"></button></div>
      <div class="modal-body">
        <input type="text" class="form-control mb-3" id="studentName" placeholder="Full Name">
        <input type="email" class="form-control mb-3" id="studentEmail" placeholder="Email">
        <input type="text" class="form-control mb-3" id="studentRoll" placeholder="Roll Number">
        <input type="text" class="form-control mb-3" id="studentBranch" placeholder="Branch">
        <input type="text" class="form-control mb-3" id="studentClass" placeholder="Class">
        <select class="form-control mb-3" id="studentStatus"><option value="Active">Active</option><option value="Inactive">Inactive</option></select>
      </div>
      <div class="modal-footer"><button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button><button type="button" class="btn btn-primary" onclick="saveStudent()">Save</button></div>
    </div></div></div>

    <div class="modal fade" id="taskModal" tabindex="-1"><div class="modal-dialog"><div class="modal-content">
      <div class="modal-header"><h5 class="modal-title">Add Task</h5><button type="button" class="btn-close" data-bs-dismiss="modal"></button></div>
      <div class="modal-body">
        <input type="text" class="form-control mb-3" id="taskTitle" placeholder="Task Title">
        <textarea class="form-control mb-3" id="taskDescription" placeholder="Description" rows="3"></textarea>
        <select class="form-control mb-3" id="taskPriority"><option value="High">High</option><option value="Medium" selected>Medium</option><option value="Low">Low</option></select>
        <select class="form-control mb-3" id="taskStatus"><option value="Pending">Pending</option><option value="In Progress">In Progress</option><option value="Completed">Completed</option></select>
        <input type="date" class="form-control mb-3" id="taskDueDate">
      </div>
      <div class="modal-footer"><button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button><button type="button" class="btn btn-primary" onclick="saveTask()">Save</button></div>
    </div></div></div>
  `;
}

function renderMainLayout() {
  return `
    <div class="d-flex">
      <nav id="sidebar">
        <div class="p-4 text-center border-bottom border-secondary border-opacity-10">
          <h4 class="text-white fw-bold mb-0">SMS PORTAL</h4>
          <small class="text-primary fw-bold" style="font-size: 10px; letter-spacing: 2px;">MANAGEMENT SYSTEM</small>
        </div>
        <div class="nav flex-column mt-3">
          <a class="nav-link ${APP_STATE.currentView === ViewType.DASHBOARD ? 'active' : ''}" href="javascript:void(0)" onclick="switchView('${ViewType.DASHBOARD}')">
            <i class="bi bi-grid-1x2-fill"></i> Dashboard
          </a>
          <a class="nav-link ${APP_STATE.currentView === ViewType.STUDENT ? 'active' : ''}" href="javascript:void(0)" onclick="switchView('${ViewType.STUDENT}')">
            <i class="bi bi-people-fill"></i> Student Master
          </a>
          <a class="nav-link ${APP_STATE.currentView === ViewType.CITY ? 'active' : ''}" href="javascript:void(0)" onclick="switchView('${ViewType.CITY}')">
            <i class="bi bi-geo-alt-fill"></i> City Master
          </a>
          <a class="nav-link ${APP_STATE.currentView === ViewType.TASKS ? 'active' : ''}" href="javascript:void(0)" onclick="switchView('${ViewType.TASKS}')">
            <i class="bi bi-check2-square"></i> Tasks Master
          </a>
        </div>

        <div class="border-top border-secondary border-opacity-10 mt-4 pt-3 px-3">
          <p class="small fw-bold text-secondary text-uppercase mb-2">Role</p>
          <div class="badge ${APP_STATE.userRole === 'Admin' ? 'bg-danger' : 'bg-info'}" style="font-size: 12px; padding: 6px 10px;">
            ${APP_STATE.userRole || 'User'}
          </div>
        </div>
        <div class="sidebar-footer">
          <button class="btn btn-outline-danger btn-sm w-100 py-2 border-opacity-25" onclick="logout()">
            <i class="bi bi-box-arrow-left me-2"></i> Logout
          </button>
        </div>
      </nav>

      <div id="main-content" class="w-100">
        <header id="topbar">
          <div class="d-flex align-items-center gap-3">
            <button class="btn btn-light d-lg-none" onclick="document.getElementById('sidebar').classList.toggle('show')">
              <i class="bi bi-list"></i>
            </button>
            <h5 class="mb-0 fw-bold text-dark opacity-75">${APP_STATE.collegeName}</h5>
          </div>
          <div class="d-flex align-items-center gap-3">
            <div class="text-end d-none d-sm-block">
              <p class="mb-0 fw-bold small text-dark">${APP_STATE.user?.name || 'User'}</p>
              <p class="mb-0 text-muted" style="font-size: 11px;">${APP_STATE.userRole || 'User'}</p>
            </div>
            <div class="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center shadow-sm" style="width: 40px; height: 40px;">
              <i class="bi bi-person-circle fs-5"></i>
            </div>
          </div>
        </header>

        <main id="content-area" class="p-4">
          ${APP_STATE.currentView === ViewType.DASHBOARD ? renderDashboard() :
            APP_STATE.currentView === ViewType.STUDENT ? renderStudentPage() :
            APP_STATE.currentView === ViewType.CITY ? renderCityPage() :
            APP_STATE.currentView === ViewType.TASKS ? renderTasksPage() : ''}
        </main>
      </div>
    </div>
    ${renderModals()}
  `;
}
