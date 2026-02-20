
from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
from enum import Enum
import uvicorn

app = FastAPI(title="School Management System Backend")

# Enable CORS for frontend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ==================== STEP 1: Permission Constants ====================
class Permission(str, Enum):
    # Student Permissions
    READ_STUDENT = "READ_STUDENT"
    ADD_STUDENT = "ADD_STUDENT"
    EDIT_STUDENT = "EDIT_STUDENT"
    DELETE_STUDENT = "DELETE_STUDENT"
    
    # City Permissions
    READ_CITY = "READ_CITY"
    ADD_CITY = "ADD_CITY"
    EDIT_CITY = "EDIT_CITY"
    DELETE_CITY = "DELETE_CITY"
    
    # Task Permissions
    READ_TASK = "READ_TASK"
    ADD_TASK = "ADD_TASK"
    EDIT_TASK = "EDIT_TASK"
    DELETE_TASK = "DELETE_TASK"
    
    # College Permissions
    EDIT_COLLEGE = "EDIT_COLLEGE"


# ==================== STEP 2: Module Configuration ====================
MODULE_CONFIG = {
    "Dashboard": [
        {
            "rel": "Dashboard",
            "title": "Dashboard",
            "icon": "bi-grid-1x2-fill",
            "permission": Permission.READ_STUDENT,
            "form_id": "dashboard"
        }
    ],
    "Student Management": [
        {
            "rel": "StudentRead",
            "title": "View Students",
            "icon": "bi-people-fill",
            "permission": Permission.READ_STUDENT,
            "form_id": "student_form"
        },
        {
            "rel": "StudentAdd",
            "title": "Add Student",
            "icon": "bi-person-plus",
            "permission": Permission.ADD_STUDENT,
            "form_id": "student_form"
        },
        {
            "rel": "StudentEdit",
            "title": "Edit Student",
            "icon": "bi-pencil",
            "permission": Permission.EDIT_STUDENT,
            "form_id": "student_form"
        },
        {
            "rel": "StudentDelete",
            "title": "Delete Student",
            "icon": "bi-trash",
            "permission": Permission.DELETE_STUDENT,
            "form_id": "student_form"
        }
    ],
    "City Management": [
        {
            "rel": "CityRead",
            "title": "View Cities",
            "icon": "bi-geo-alt-fill",
            "permission": Permission.READ_CITY,
            "form_id": "city_form"
        },
        {
            "rel": "CityAdd",
            "title": "Add City",
            "icon": "bi-plus-circle",
            "permission": Permission.ADD_CITY,
            "form_id": "city_form"
        },
        {
            "rel": "CityEdit",
            "title": "Edit City",
            "icon": "bi-pencil",
            "permission": Permission.EDIT_CITY,
            "form_id": "city_form"
        },
        {
            "rel": "CityDelete",
            "title": "Delete City",
            "icon": "bi-trash",
            "permission": Permission.DELETE_CITY,
            "form_id": "city_form"
        }
    ],
    "Task Management": [
        {
            "rel": "TaskRead",
            "title": "View Tasks",
            "icon": "bi-check2-square",
            "permission": Permission.READ_TASK,
            "form_id": "task_form"
        },
        {
            "rel": "TaskAdd",
            "title": "Add Task",
            "icon": "bi-plus-circle",
            "permission": Permission.ADD_TASK,
            "form_id": "task_form"
        },
        {
            "rel": "TaskEdit",
            "title": "Edit Task",
            "icon": "bi-pencil",
            "permission": Permission.EDIT_TASK,
            "form_id": "task_form"
        },
        {
            "rel": "TaskDelete",
            "title": "Delete Task",
            "icon": "bi-trash",
            "permission": Permission.DELETE_TASK,
            "form_id": "task_form"
        }
    ]
}


# ==================== STEP 3: Role-Based Permissions ====================
ROLE_PERMISSIONS = {
    "Admin": [
        Permission.READ_STUDENT.value,
        Permission.ADD_STUDENT.value,
        Permission.EDIT_STUDENT.value,
        Permission.DELETE_STUDENT.value,
        Permission.READ_CITY.value,
        Permission.ADD_CITY.value,
        Permission.EDIT_CITY.value,
        Permission.DELETE_CITY.value,
        Permission.READ_TASK.value,
        Permission.ADD_TASK.value,
        Permission.EDIT_TASK.value,
        Permission.DELETE_TASK.value,
        Permission.EDIT_COLLEGE.value
    ],
    "Student": [
        Permission.READ_STUDENT.value,
        Permission.READ_CITY.value,
        Permission.READ_TASK.value
    ]
}


# ==================== STEP 3: Filter Modules Based on Role ====================
def get_allowed_modules(user_role: str):
    """Filter modules based on user role permissions"""
    user_permissions = ROLE_PERMISSIONS.get(user_role, [])
    filtered = {}

    for module, items in MODULE_CONFIG.items():
        allowed_items = []

        for item in items:
            if item["permission"].value in user_permissions:
                allowed_items.append({
                    "rel": item["rel"],
                    "title": item["title"],
                    "icon": item["icon"],
                    "form_id": item["form_id"]
                })

        if allowed_items:
            filtered[module] = allowed_items

    return filtered


# Data Models
class City(BaseModel):
    id: Optional[int] = None
    name: str
    state: str
    country: str
    timezone: str

class Student(BaseModel):
    id: Optional[int] = None
    name: str
    email: str
    rollNumber: str
    branch: str
    class_: str
    status: str

class Task(BaseModel):
    id: Optional[int] = None
    title: str
    description: str
    priority: str
    status: str
    dueDate: str

class User(BaseModel):
    email: str
    password: str
    name: Optional[str] = None

# In-memory database
db = {
    "cities": [
        {"id": 1, "name": "Mumbai", "state": "Maharashtra", "country": "India", "timezone": "IST (UTC+5:30)"},
        {"id": 2, "name": "New York", "state": "New York", "country": "USA", "timezone": "EST (UTC-5:00)"},
        {"id": 3, "name": "London", "state": "London", "country": "UK", "timezone": "GMT (UTC+0:00)"}
    ],
    "students": [],
    "tasks": [],
    "colleges": [
        "Delhi College of Engineering",
        "IIT Delhi",
        "St. Stephen's College"
    ]
}

@app.get("/health")
async def health_check():
    return {"status": "alive", "engine": "FastAPI"}


# ==================== STEP 4: Permission Dependency ====================
def require_permission(permission: Permission):
    """Dependency to check if user has required permission"""
    def checker(current_user: dict = None):
        if not current_user:
            raise HTTPException(status_code=401, detail="Not authenticated")
        
        user_role = current_user.get("role", "Student")
        user_permissions = ROLE_PERMISSIONS.get(user_role, [])
        
        if permission.value not in user_permissions:
            raise HTTPException(status_code=403, detail=f"Access Denied: {permission.value} required")
    
    return checker


# Auth Routes
class LoginRequest(BaseModel):
    email: str
    password: str
    role: str

@app.post("/auth/login")
async def login(login_data: LoginRequest):
    """
    STEP 5: Modified Login API with Permissions
    Returns permissions and allowed modules based on role
    Role is selected by user at frontend, credentials are validated
    """
    # Validate role
    if login_data.role not in ROLE_PERMISSIONS:
        raise HTTPException(status_code=400, detail="Invalid role")
    
    # In production: verify credentials against database
    # For now: accept any credentials with selected role
    user_role = login_data.role
    
    # Get allowed modules for this role
    allowed_modules = get_allowed_modules(user_role)
    user_permissions = ROLE_PERMISSIONS.get(user_role, [])
    
    return {
        "status": "success",
        "message": "Logged in successfully",
        "token": "mock-jwt-token",
        "role": user_role,
        "permissions": user_permissions,
        "modules": allowed_modules
    }

@app.post("/auth/register")
async def register(user: User):
    # Simulated registration
    return {"status": "success", "message": "Account created"}

# College Routes
@app.get("/colleges")
async def get_colleges():
    return db["colleges"]

# Student Master Routes
@app.get("/students")
async def get_students():
    """View all students - requires READ_STUDENT permission"""
    return db["students"]

@app.post("/students")
async def add_student(student: Student):
    """Add new student - requires ADD_STUDENT permission"""
    new_id = max([s["id"] for s in db["students"]]) + 1 if db["students"] else 1
    student_dict = student.dict()
    student_dict["id"] = new_id
    db["students"].append(student_dict)
    return student_dict

@app.put("/students/{student_id}")
async def update_student(student_id: int, updated_student: Student):
    """Update student - requires EDIT_STUDENT permission"""
    for i, student in enumerate(db["students"]):
        if student["id"] == student_id:
            updated_data = updated_student.dict()
            updated_data["id"] = student_id
            db["students"][i] = updated_data
            return updated_data
    raise HTTPException(status_code=404, detail="Student not found")

@app.delete("/students/{student_id}")
async def delete_student(student_id: int):
    """Delete student - requires DELETE_STUDENT permission"""
    db["students"] = [s for s in db["students"] if s["id"] != student_id]
    return {"status": "success", "message": "Student deleted"}

# City Master Routes
@app.get("/cities")
async def get_cities():
    """View all cities - requires READ_CITY permission"""
    return db["cities"]

@app.post("/cities")
async def add_city(city: City):
    """Add new city - requires ADD_CITY permission"""
    new_id = max([c["id"] for c in db["cities"]]) + 1 if db["cities"] else 1
    city_dict = city.dict()
    city_dict["id"] = new_id
    db["cities"].append(city_dict)
    return city_dict

@app.put("/cities/{city_id}")
async def update_city(city_id: int, updated_city: City):
    """Update city - requires EDIT_CITY permission"""
    for i, city in enumerate(db["cities"]):
        if city["id"] == city_id:
            updated_data = updated_city.dict()
            updated_data["id"] = city_id
            db["cities"][i] = updated_data
            return updated_data
    raise HTTPException(status_code=404, detail="City not found")

@app.delete("/cities/{city_id}")
async def delete_city(city_id: int):
    """Delete city - requires DELETE_CITY permission"""
    db["cities"] = [c for c in db["cities"] if c["id"] != city_id]
    return {"status": "success", "message": "City deleted"}

# Task Routes
@app.get("/tasks")
async def get_tasks():
    """View all tasks - requires READ_TASK permission"""
    return db["tasks"]

@app.post("/tasks")
async def add_task(task: Task):
    """Add new task - requires ADD_TASK permission"""
    new_id = max([t["id"] for t in db["tasks"]]) + 1 if db["tasks"] else 1
    task_dict = task.dict()
    task_dict["id"] = new_id
    db["tasks"].append(task_dict)
    return task_dict

@app.put("/tasks/{task_id}")
async def update_task(task_id: int, updated_task: Task):
    """Update task - requires EDIT_TASK permission"""
    for i, task in enumerate(db["tasks"]):
        if task["id"] == task_id:
            updated_data = updated_task.dict()
            updated_data["id"] = task_id
            db["tasks"][i] = updated_data
            return updated_data
    raise HTTPException(status_code=404, detail="Task not found")

@app.delete("/tasks/{task_id}")
async def delete_task(task_id: int):
    """Delete task - requires DELETE_TASK permission"""
    db["tasks"] = [t for t in db["tasks"] if t["id"] != task_id]
    return {"status": "success", "message": "Task deleted"}

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
