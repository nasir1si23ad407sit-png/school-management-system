/**
 * School Management System
 * Pure Vanilla JavaScript - No TypeScript, No React
 * Main Application Setup & Configuration
 */

// Use environment variable or fallback to localhost for development
const API_BASE = import.meta.env.VITE_API_BASE || 'https://school-management-system-production-5496.up.railway.app';

// View Types
const ViewType = {
  LOGIN: 'LOGIN',
  REGISTER: 'REGISTER',
  DASHBOARD: 'DASHBOARD',
  CITY: 'CITY',
  STUDENT: 'STUDENT',
  TASKS: 'TASKS'
};

// Country-State Mapping
const COUNTRY_STATE_MAP = {
  "India": ["Andhra Pradesh", "Maharashtra", "Karnataka", "Tamil Nadu", "Delhi", "Gujarat", "Telangana", "Uttar Pradesh", "West Bengal", "Punjab"],
  "USA": ["California", "Texas", "Florida", "New York", "Illinois", "Ohio", "Georgia", "Washington"],
  "UK": ["England", "Scotland", "Wales", "Northern Ireland"],
  "Canada": ["Ontario", "Quebec", "British Columbia", "Alberta", "Manitoba"],
  "Australia": ["New South Wales", "Victoria", "Queensland", "Western Australia"]
};

// Colleges List
const COLLEGES = [
  'Delhi College of Engineering',
  'Indian Institute of Technology (IIT) Delhi',
  'St. Stephen\'s College',
  'Miranda House',
  'Shaheed Bhagat Singh College',
  'Ramakrishna College of Arts and Sciences',
  'Loyola College',
  'Madras Christian College',
  'Christ University',
  'BITS Pilani',
  'Manipal Institute of Technology',
  'Ashoka University',
  'Amity University',
  'Shobhit University',
  'VIT University'
];

// User Roles
const UserRole = {
  ADMIN: 'Admin',
  STUDENT: 'Student'
};

// Registered Users Database
const USERS_DB = [];

// Global Application State
const APP_STATE = {
  isAuthenticated: false,
  isLoading: false,
  isMockMode: false,
  currentView: ViewType.LOGIN,
  loginRole: null,
  registerRole: null,
  collegeName: 'School Management System',
  isEditingCollege: false,
  isSelectingCollege: false,
  cities: [],
  students: [],
  tasks: [],
  selectedCityIds: [],
  selectedStudentIds: [],
  selectedTaskIds: [],
  editingId: null,
  user: null,
  userRole: null,
  token: null,
  permissions: [],
  modules: {},
  filters: {
    city: '',
    state: '',
    country: '',
    studentName: '',
    studentClass: '',
    studentStatus: '',
    taskPriority: ''
  }
};

// Mock Data for Cities
const MOCK_CITIES = [
  { id: 1, name: 'Mumbai', state: 'Maharashtra', country: 'India', timezone: 'IST (UTC+5:30)' },
  { id: 2, name: 'New York', state: 'New York', country: 'USA', timezone: 'EST (UTC-5:00)' },
  { id: 3, name: 'London', state: 'London', country: 'UK', timezone: 'GMT (UTC+0:00)' },
  { id: 4, name: 'San Francisco', state: 'California', country: 'USA', timezone: 'PST (UTC-8:00)' }
];

// Mock Data for Students
const MOCK_STUDENTS = [
  { id: 101, name: 'Alice Johnson', email: 'alice@example.com', class: '3rd Year', rollNumber: 'CS01', gender: 'Female', branch: 'CSE', age: 20, status: 'Active' },
  { id: 102, name: 'Bob Smith', email: 'bob@example.com', class: '2nd Year', rollNumber: 'AI05', gender: 'Male', branch: 'AIML', age: 19, status: 'Active' },
  { id: 103, name: 'Charlie Davis', email: 'charlie@example.com', class: '1st Year', rollNumber: 'DS15', gender: 'Male', branch: 'AIDS', age: 18, status: 'Inactive' }
];

// Mock Data for Tasks
const MOCK_TASKS = [
  { id: 1, title: 'Update Curriculum', description: 'Revise the syllabus for CSE 3rd Year', priority: 'High', status: 'Pending', dueDate: '2024-06-20' },
  { id: 2, title: 'Host Faculty Meet', description: 'Schedule monthly sync with HODs', priority: 'Medium', status: 'Pending', dueDate: '2024-06-25' },
  { id: 3, title: 'Check Lab Inventory', description: 'Perform audit on ECE Lab equipment', priority: 'Low', status: 'Completed', dueDate: '2024-06-15' }
];

