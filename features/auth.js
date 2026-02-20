/**
 * Authentication Feature
 * Handles login, register, and logout functionality
 */

function renderLoginRoleSelection() {
  return `
    <div class="auth-wrapper min-vh-100">
      <div class="auth-blob" style="top: -10%; left: -10%;"></div>
      <div class="card border-0 shadow-lg" style="width: 450px; border-radius: 24px; z-index: 10; background: rgba(255, 255, 255, 0.95); backdrop-filter: blur(20px);">
        <div class="card-body p-5">
          <div class="text-center mb-5">
            <h3 class="fw-bold text-dark">Select Login Type</h3>
            <p class="text-muted small">Choose your role to continue</p>
          </div>
          
          <div class="row g-3 mb-4">
            <div class="col-6">
              <button class="btn btn-outline-primary w-100 p-4 rounded-3" style="border-width: 2px;" onclick="selectLoginRole('Admin')">
                <i class="bi bi-shield-lock display-5 text-primary mb-2"></i>
                <p class="fw-bold mb-0">Admin</p>
                <p class="small text-muted mb-0">Manage System</p>
              </button>
            </div>
            <div class="col-6">
              <button class="btn btn-outline-info w-100 p-4 rounded-3" style="border-width: 2px;" onclick="selectLoginRole('Student')">
                <i class="bi bi-mortarboard display-5 text-info mb-2"></i>
                <p class="fw-bold mb-0">Student</p>
                <p class="small text-muted mb-0">View Portal</p>
              </button>
            </div>
          </div>

          <p class="text-center small text-muted mb-0">Don't have an account? <a href="javascript:void(0)" onclick="switchView('${ViewType.REGISTER}')" class="text-primary fw-bold text-decoration-none">Create one</a></p>
        </div>
      </div>
    </div>
  `;
}

function renderLogin() {
  return `
    <div class="auth-wrapper min-vh-100">
      <div class="auth-blob" style="top: -10%; left: -10%;"></div>
      <div class="card border-0 shadow-lg" style="width: 400px; border-radius: 24px; z-index: 10; background: rgba(255, 255, 255, 0.95); backdrop-filter: blur(20px);">
        <div class="card-body p-5">
          <div class="text-center mb-4">
            <button class="btn btn-light btn-sm mb-3" onclick="selectLoginRole(null)"><i class="bi bi-arrow-left me-2"></i>Back</button>
            <h4 class="fw-bold text-dark">Login as ${APP_STATE.loginRole}</h4>
            <p class="text-muted small">Enter your credentials</p>
          </div>
          <form onsubmit="event.preventDefault(); handleLogin();">
            <div class="mb-3">
              <label class="form-label small fw-bold text-secondary">EMAIL</label>
              <input type="email" id="loginEmail" class="form-control bg-light border-0" placeholder="Enter your email" required>
            </div>
            <div class="mb-4">
              <label class="form-label small fw-bold text-secondary">PASSWORD</label>
              <input type="password" id="loginPass" class="form-control bg-light border-0" placeholder="Enter your password" required>
            </div>
            <button class="btn btn-primary btn-lg w-100 shadow fw-bold" type="submit">Login Securely</button>
            <p class="text-center small text-muted mt-3 mb-0">Don't have an account? <a href="javascript:void(0)" onclick="switchView('${ViewType.REGISTER}')" class="text-primary fw-bold text-decoration-none">Create one</a></p>
          </form>
        </div>
      </div>
    </div>
  `;
}

function renderRegisterRoleSelection() {
  return `
    <div class="auth-wrapper min-vh-100">
      <div class="auth-blob" style="top: 20%; left: 10%;"></div>
      <div class="card border-0 shadow-lg" style="width: 450px; border-radius: 24px; z-index: 10; background: rgba(255, 255, 255, 0.95); backdrop-filter: blur(20px);">
        <div class="card-body p-5">
          <div class="text-center mb-5">
            <h3 class="fw-bold text-dark">Create Account</h3>
            <p class="text-muted small">Choose your registration type</p>
          </div>
          
          <div class="row g-3 mb-4">
            <div class="col-6">
              <button class="btn btn-outline-primary w-100 p-4 rounded-3" style="border-width: 2px;" onclick="selectRegisterRole('Admin')">
                <i class="bi bi-shield-lock display-5 text-primary mb-2"></i>
                <p class="fw-bold mb-0">Admin</p>
                <p class="small text-muted mb-0">System Manager</p>
              </button>
            </div>
            <div class="col-6">
              <button class="btn btn-outline-info w-100 p-4 rounded-3" style="border-width: 2px;" onclick="selectRegisterRole('Student')">
                <i class="bi bi-mortarboard display-5 text-info mb-2"></i>
                <p class="fw-bold mb-0">Student</p>
                <p class="small text-muted mb-0">Portal User</p>
              </button>
            </div>
          </div>

          <p class="text-center small text-muted mb-0">Already have an account? <a href="javascript:void(0)" onclick="switchView('${ViewType.LOGIN}')" class="text-primary fw-bold text-decoration-none">Login</a></p>
        </div>
      </div>
    </div>
  `;
}

function renderRegister() {
  return `
    <div class="auth-wrapper min-vh-100">
      <div class="auth-blob" style="top: 20%; left: 10%;"></div>
      <div class="card border-0 shadow-lg" style="width: 450px; border-radius: 24px; z-index: 10; background: rgba(255, 255, 255, 0.95); backdrop-filter: blur(20px);">
        <div class="card-body p-5">
          <div class="text-center mb-4">
            <button class="btn btn-light btn-sm mb-3" onclick="selectRegisterRole(null)"><i class="bi bi-arrow-left me-2"></i>Back</button>
            <h4 class="fw-bold text-dark">Register as ${APP_STATE.registerRole}</h4>
            <p class="text-muted small">Create your account</p>
          </div>
          <form onsubmit="event.preventDefault(); handleRegister();">
            <div class="mb-3">
              <label class="form-label small fw-bold text-secondary">FULL NAME</label>
              <input type="text" id="regName" class="form-control bg-light border-0" required>
            </div>
            <div class="mb-3">
              <label class="form-label small fw-bold text-secondary">EMAIL</label>
              <input type="email" id="regEmail" class="form-control bg-light border-0" required>
            </div>
            <div class="mb-3">
              <label class="form-label small fw-bold text-secondary">PASSWORD</label>
              <input type="password" id="regPass" class="form-control bg-light border-0" required>
            </div>
            <button class="btn btn-primary btn-lg w-100 shadow fw-bold" type="submit">Create Account</button>
            <p class="text-center small text-muted mt-3 mb-0">Already registered? <a href="javascript:void(0)" onclick="switchView('${ViewType.LOGIN}')" class="text-primary fw-bold text-decoration-none">Login</a></p>
          </form>
        </div>
      </div>
    </div>
  `;
}

function handleLogin() {
  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPass').value;
  const role = APP_STATE.loginRole;

  if (!email.trim() || !password.trim()) {
    showToast('Please enter email and password', 'error');
    return;
  }

  // STEP 5: Store permissions from login response
  const loginResponse = {
    status: "success",
    token: "mock-jwt-token",
    role: role,
    permissions: role === 'Admin' ? [
      "READ_STUDENT", "ADD_STUDENT", "EDIT_STUDENT", "DELETE_STUDENT",
      "READ_CITY", "ADD_CITY", "EDIT_CITY", "DELETE_CITY",
      "READ_TASK", "ADD_TASK", "EDIT_TASK", "DELETE_TASK",
      "EDIT_COLLEGE"
    ] : ["READ_STUDENT", "READ_CITY", "READ_TASK"],
    modules: {}
  };

  APP_STATE.isAuthenticated = true;
  APP_STATE.isSelectingCollege = true;
  APP_STATE.user = { name: email.split('@')[0], email: email };
  APP_STATE.userRole = role;
  APP_STATE.token = loginResponse.token;
  APP_STATE.permissions = loginResponse.permissions;
  APP_STATE.modules = loginResponse.modules;
  
  render();
  showToast(`Welcome as ${role}! Please select your college`, 'success');
}

function handleRegister() {
  const name = document.getElementById('regName').value;
  const email = document.getElementById('regEmail').value;
  const password = document.getElementById('regPass').value;

  if (!name.trim() || !email.trim() || !password.trim()) {
    showToast('Please fill all fields', 'error');
    return;
  }

  APP_STATE.isAuthenticated = true;
  APP_STATE.isSelectingCollege = true;
  APP_STATE.user = { name, email };
  APP_STATE.userRole = APP_STATE.registerRole;
  render();
  showToast(`Welcome ${name}! Please select your college`, 'success');
}

function logout() {
  APP_STATE.isAuthenticated = false;
  APP_STATE.isSelectingCollege = false;
  APP_STATE.loginRole = null;
  APP_STATE.registerRole = null;
  APP_STATE.currentView = ViewType.LOGIN;
  render();
  showToast('Logged out successfully', 'success');
}

function selectLoginRole(role) {
  APP_STATE.loginRole = role;
  render();
}

function selectRegisterRole(role) {
  APP_STATE.registerRole = role;
  render();
}
