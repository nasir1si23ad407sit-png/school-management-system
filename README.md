<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# School Management System

A modern, modular school management system built with vanilla JavaScript, Bootstrap, and FastAPI backend.

## 📁 Project Structure

```
school-management-system/
├── index.html                 # Main HTML entry point
├── app.js                     # Global configuration and state management
├── main.py                    # FastAPI backend server
├── package.json               # Node.js dependencies
├── vite.config.ts             # Vite build configuration
├── tsconfig.json              # TypeScript configuration
├── MODULAR_STRUCTURE.md       # Detailed architecture documentation
│
├── features/                  # Feature-specific modules
│   ├── core.js               # Shared utilities, API calls, notifications
│   ├── auth.js               # Authentication (login, register, logout)
│   ├── college.js            # College selection modal
│   ├── dashboard.js          # Dashboard and college management
│   ├── city.js               # City Master CRUD operations
│   ├── student.js            # Student Master CRUD operations
│   ├── task.js               # Tasks Master CRUD operations
│   └── ui.js                 # UI components and modal templates
│
└── node_modules/             # npm dependencies
```

## 🏗️ Architecture Overview

### **Root Files**
- **app.js** - Global state (APP_STATE), user database, colleges list, mock data
- **index.html** - Bootstrap CDN links, CSS, script loading order
- **main.py** - FastAPI backend (runs on port 8000)

### **Feature Modules (features/)**

| Module | Responsibility |
|--------|-----------------|
| **core.js** | API communication, data loading, toast notifications, main render function |
| **auth.js** | Login/register forms, role selection, authentication logic |
| **college.js** | College selection modal after login |
| **dashboard.js** | System overview, college name editing |
| **city.js** | City CRUD (Create, Read, Update, Delete) with filtering |
| **student.js** | Student CRUD with filtering and status management |
| **task.js** | Task CRUD with priority levels |
| **ui.js** | Sidebar, topbar, all modal templates |

## 🚀 Getting Started

### Prerequisites
- Node.js (v14+)
- npm or yarn

### Installation & Running

```bash
# Install dependencies
npm install

# Start development server (runs on http://localhost:3000/)
npm run dev
```

### Demo Credentials

**Admin User:**
- Email: `admin@school.com`
- Password: `password`

**Student User:**
- Email: `student@school.com`
- Password: `password123`

## 🛠️ Technologies Used

### Frontend
- **Vanilla JavaScript (ES6+)** - No TypeScript, no React
- **HTML5** - Semantic markup
- **Bootstrap 5.3.2** - Responsive CSS framework
- **Bootstrap Icons 1.11.1** - SVG icons
- **Google Fonts** - Plus Jakarta Sans typography
- **Vite 6.4.1** - Build tool and dev server

### Backend
- **FastAPI** - Python web framework
- **Uvicorn** - ASGI server (port 8000)
- **Pydantic** - Data validation
- **CORS** - Cross-origin requests

## 📋 Features

✅ **Authentication System**
- Login with role selection (Admin/Student)
- Registration with role selection
- Demo credentials for testing

✅ **Role-Based Access**
- Admin role (Red badge) - Full system access
- Student role (Blue badge) - Limited portal access

✅ **College Management**
- College selection after login
- Edit college name from dashboard
- 15 predefined colleges + custom input

✅ **Dashboard**
- Summary cards (students, cities, tasks, uptime)
- College name display and editing
- Welcome message with user info

✅ **City Master**
- Add new cities with country, state, timezone
- Edit existing cities
- Delete cities with confirmation
- Filter by city name, state, country

✅ **Student Master**
- Manage student records
- Fields: Name, Email, Roll Number, Branch, Class, Status
- Filter by name, class, status
- Status badges (Active/Inactive)

✅ **Tasks Master**
- Create and manage tasks
- Priority levels: High, Medium, Low
- Status tracking: Pending, In Progress, Completed
- Due date management
- Priority-based filtering

✅ **User Experience**
- Toast notifications (success, error, warning, info)
- Form validation
- Edit mode with pre-filled forms
- Modal dialogs for CRUD operations
- Responsive sidebar (collapses on mobile)
- Loading states and feedback

## 📱 Responsive Design

- Desktop-first layout with Bootstrap
- Mobile-friendly sidebar toggle
- Adaptive navigation
- Touch-friendly buttons and inputs

## 🔒 Data Management

- **Mock Data** - Falls back to client-side mock data when API unavailable
- **Global State** - Single APP_STATE object for state management
- **Form Validation** - Client-side validation before submission
- **User Session** - Session data stored in APP_STATE during login

## 📂 File Organization

### Script Loading Order (index.html)
1. `app.js` - Global setup (must be first)
2. `features/core.js` - Shared utilities (before feature files)
3. `features/auth.js` - Authentication
4. `features/college.js` - College selection
5. `features/dashboard.js` - Dashboard
6. `features/city.js` - City CRUD
7. `features/student.js` - Student CRUD
8. `features/task.js` - Task CRUD
9. `features/ui.js` - UI components (must be last)

## 🔄 State Management

### APP_STATE Properties
```javascript
{
  isAuthenticated: false,      // Login status
  currentView: 'LOGIN',        // Current page view
  loginRole: null,             // Selected login role
  registerRole: null,          // Selected registration role
  user: null,                  // Current user info
  userRole: 'Admin' | 'Student', // User role
  collegeName: '',             // Selected college
  cities: [],                  // Cities data
  students: [],                // Students data
  tasks: [],                   // Tasks data
  filters: {},                 // Active filters
  editingId: null              // ID of item being edited
}
```

## 🎨 Styling

- **Glassmorphism** - Frosted glass effect on modals
- **Gradient Background** - Mesh gradient animation
- **Bootstrap Components** - Cards, buttons, badges, modals
- **Custom CSS** - Sidebar blur, toast animations
- **Color Scheme** - Primary blue, success green, error red, warning orange

## 📝 Notes

- No TypeScript compilation needed
- Pure vanilla JavaScript for simplicity
- Modular architecture for easy maintenance
- Mock data enables offline development
- CORS enabled for API requests
- Toast system for user feedback

## 🤝 Contributing

The code is organized by feature for easy navigation and contribution:
1. Find the relevant feature file in `features/`
2. Identify duplicate patterns (CRUD operations share similar structure)
3. Implement changes and test in dev server
4. Toast notifications provide instant feedback

## 📚 Learn More

See `MODULAR_STRUCTURE.md` for detailed information about:
- Module responsibilities
- Identified duplicate patterns
- Optimization opportunities
- CRUD factory patterns
- Development workflow

