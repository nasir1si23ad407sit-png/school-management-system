/**
 * Core Utilities & Shared Functions
 * API calls, data loading, filtering, notifications
 */

/**
 * API Communication
 */
async function apiFetch(endpoint, options = {}) {
  if (APP_STATE.isMockMode) return handleMock(endpoint, options);
  try {
    const res = await fetch(`${API_BASE}${endpoint}`, {
      ...options,
      headers: { 'Content-Type': 'application/json', ...options.headers }
    });
    if (!res.ok) throw new Error('API Error');
    return await res.json();
  } catch (err) {
    APP_STATE.isMockMode = true;
    return handleMock(endpoint, options);
  }
}

function handleMock(endpoint, options) {
  const method = options.method || 'GET';
  if (endpoint === '/cities') {
    if (method === 'GET') return APP_STATE.cities.length > 0 ? APP_STATE.cities : [...MOCK_CITIES];
    if (method === 'POST') return { ...JSON.parse(options.body || '{}'), id: Date.now() };
  }
  if (endpoint === '/students') {
    if (method === 'GET') return APP_STATE.students.length > 0 ? APP_STATE.students : [...MOCK_STUDENTS];
    if (method === 'POST') return { ...JSON.parse(options.body || '{}'), id: Date.now() };
  }
  if (endpoint === '/tasks') {
    if (method === 'GET') return APP_STATE.tasks.length > 0 ? APP_STATE.tasks : [...MOCK_TASKS];
    if (method === 'POST') return { ...JSON.parse(options.body || '{}'), id: Date.now() };
  }
  if (endpoint.includes('/cities/') || endpoint.includes('/students/') || endpoint.includes('/tasks/')) {
    if (method === 'DELETE') return { success: true };
    if (method === 'PUT') return { ...JSON.parse(options.body || '{}'), id: APP_STATE.editingId };
  }
  return null;
}

async function loadData() {
  if (!APP_STATE.isAuthenticated) return render();
  APP_STATE.isLoading = true;
  render();
  try {
    if (APP_STATE.currentView === ViewType.CITY) {
      const data = await apiFetch('/cities');
      if (data) APP_STATE.cities = data;
    } else if (APP_STATE.currentView === ViewType.STUDENT) {
      const data = await apiFetch('/students');
      if (data) APP_STATE.students = data;
    } else if (APP_STATE.currentView === ViewType.TASKS) {
      const data = await apiFetch('/tasks');
      if (data) APP_STATE.tasks = data;
    }
  } finally {
    APP_STATE.isLoading = false;
    render();
  }
}

/**
 * Navigation & View Management
 */
function switchView(view) {
  APP_STATE.currentView = view;
  APP_STATE.selectedCityIds = [];
  APP_STATE.selectedStudentIds = [];
  APP_STATE.selectedTaskIds = [];
  APP_STATE.editingId = null;
  loadData();
  showToast(`Navigated to ${view}`, 'info');
}

function updateFilter(filterType, value) {
  APP_STATE.filters[filterType] = value;
  render();
}

function updateStateSuggestions(country) {
  const datalist = document.getElementById('sList');
  if (!datalist) return;
  const states = COUNTRY_STATE_MAP[country] || [];
  datalist.innerHTML = states.map(s => `<option value="${s}">`).join('');
}

/**
 * Toast Notification System
 */
function showToast(message, type = 'success') {
  const toastContainer = document.getElementById('toast-container');
  const toast = document.createElement('div');
  const bgColor = type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : type === 'warning' ? '#f59e0b' : '#3b82f6';
  
  toast.className = 'toast-message';
  toast.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: ${bgColor};
    color: white;
    padding: 16px 24px;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    z-index: 9999;
    font-weight: 500;
    animation: slideIn 0.3s ease-out;
    max-width: 400px;
    word-wrap: break-word;
  `;
  toast.textContent = message;
  toastContainer.appendChild(toast);
  
  setTimeout(() => {
    toast.style.animation = 'slideOut 0.3s ease-out';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

/**
 * Main Render Function
 */
function render() {
  const root = document.getElementById('root');
  if (!root) return;

  if (!APP_STATE.isAuthenticated) {
    if (APP_STATE.currentView === ViewType.LOGIN) {
      if (APP_STATE.loginRole === null) {
        root.innerHTML = renderLoginRoleSelection();
      } else {
        root.innerHTML = renderLogin();
      }
    } else if (APP_STATE.currentView === ViewType.REGISTER) {
      if (APP_STATE.registerRole === null) {
        root.innerHTML = renderRegisterRoleSelection();
      } else {
        root.innerHTML = renderRegister();
      }
    }
    return;
  }

  if (APP_STATE.isSelectingCollege) {
    root.innerHTML = renderCollegeSelection();
    return;
  }

  root.innerHTML = renderMainLayout();
  attachEventListeners();
}

function attachEventListeners() {
  // Event listeners are attached inline in the HTML
}

// Initialize the app
document.addEventListener('DOMContentLoaded', render);
