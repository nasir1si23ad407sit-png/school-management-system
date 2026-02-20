/**
 * Permission Management Utilities
 * STEP 7: Protect feature files and hide UI based on permissions
 */

/**
 * Check if user has a specific permission
 * @param {string} permission - Permission to check
 * @returns {boolean} - True if user has permission
 */
function hasPermission(permission) {
  return APP_STATE.permissions && APP_STATE.permissions.includes(permission);
}

/**
 * Check if user can perform read operations
 */
function canRead(feature) {
  const permissionMap = {
    'student': 'READ_STUDENT',
    'city': 'READ_CITY',
    'task': 'READ_TASK'
  };
  return hasPermission(permissionMap[feature]);
}

/**
 * Check if user can add items
 */
function canAdd(feature) {
  const permissionMap = {
    'student': 'ADD_STUDENT',
    'city': 'ADD_CITY',
    'task': 'ADD_TASK'
  };
  return hasPermission(permissionMap[feature]);
}

/**
 * Check if user can edit items
 */
function canEdit(feature) {
  const permissionMap = {
    'student': 'EDIT_STUDENT',
    'city': 'EDIT_CITY',
    'task': 'EDIT_TASK'
  };
  return hasPermission(permissionMap[feature]);
}

/**
 * Check if user can delete items
 */
function canDelete(feature) {
  const permissionMap = {
    'student': 'DELETE_STUDENT',
    'city': 'DELETE_CITY',
    'task': 'DELETE_TASK'
  };
  return hasPermission(permissionMap[feature]);
}

/**
 * Check if user can edit college
 */
function canEditCollege() {
  return hasPermission('EDIT_COLLEGE');
}

/**
 * Get visibility class based on permission
 * @param {string} permission - Permission to check
 * @returns {string} - CSS class (empty if visible, 'd-none' if hidden)
 */
function getVisibility(permission) {
  return hasPermission(permission) ? '' : 'd-none';
}

/**
 * Protect a feature - log warning if user lacks permission
 * @param {string} feature - Feature name
 * @param {string} action - Action being performed
 * @returns {boolean} - True if user has permission
 */
function checkFeatureAccess(feature, action = 'access') {
  if (!hasPermission(`${action.toUpperCase()}_${feature.toUpperCase()}`)) {
    console.warn(`Access denied: Cannot ${action} ${feature}`);
    showToast(`You don't have permission to ${action} ${feature}`, 'error');
    return false;
  }
  return true;
}

/**
 * Build filtered sidebar based on user permissions
 * @returns {string} - HTML for sidebar navigation
 */
function buildDynamicSidebar() {
  const modules = {
    'Dashboard': [
      { title: 'Dashboard', icon: 'bi-grid-1x2-fill', view: 'DASHBOARD', permission: 'READ_STUDENT' }
    ],
    'Management': [
      { title: 'Student Master', icon: 'bi-people-fill', view: 'STUDENT', permission: 'READ_STUDENT' },
      { title: 'City Master', icon: 'bi-geo-alt-fill', view: 'CITY', permission: 'READ_CITY' },
      { title: 'Tasks Master', icon: 'bi-check2-square', view: 'TASKS', permission: 'READ_TASK' }
    ]
  };

  let html = '<div class="nav flex-column mt-3">';

  for (const [category, items] of Object.entries(modules)) {
    let categoryItems = items.filter(item => hasPermission(item.permission));
    
    if (categoryItems.length > 0) {
      categoryItems.forEach(item => {
        const isActive = APP_STATE.currentView === ViewType[item.view] ? 'active' : '';
        html += `
          <a class="nav-link ${isActive}" href="javascript:void(0)" onclick="switchView('${ViewType[item.view]}')">
            <i class="bi ${item.icon}"></i> ${item.title}
          </a>
        `;
      });
    }
  }

  html += '</div>';
  return html;
}

/**
 * Get action buttons based on permissions
 * @param {string} feature - Feature (student, city, task)
 * @param {number} itemId - Item ID
 * @returns {string} - HTML for action buttons
 */
function getActionButtons(feature, itemId) {
  let html = '';

  if (canEdit(feature)) {
    html += `<button class="btn btn-sm btn-warning" onclick="edit${capitalize(feature)}(${itemId})">Edit</button> `;
  }

  if (canDelete(feature)) {
    html += `<button class="btn btn-sm btn-danger" onclick="delete${capitalize(feature)}(${itemId})">Delete</button>`;
  }

  return html || `<span class="text-muted small">No actions available</span>`;
}

/**
 * Helper function to capitalize string
 */
function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * Check permission for API call before sending
 * @param {string} method - HTTP method (GET, POST, PUT, DELETE)
 * @param {string} feature - Feature being accessed
 * @returns {boolean} - True if request should proceed
 */
function checkAPIPermission(method, feature) {
  const permissionMap = {
    'GET': `READ_${feature.toUpperCase()}`,
    'POST': `ADD_${feature.toUpperCase()}`,
    'PUT': `EDIT_${feature.toUpperCase()}`,
    'DELETE': `DELETE_${feature.toUpperCase()}`
  };

  const required = permissionMap[method];
  if (!hasPermission(required)) {
    showToast(`Access denied: ${required}`, 'error');
    return false;
  }

  return true;
}
