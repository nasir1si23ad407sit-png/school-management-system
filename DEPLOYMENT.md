# 🚀 Deployment Guide - Make Your School Management System Live

This guide will help you deploy the School Management System to the internet for FREE using Vercel (frontend) and Railway (backend).

---

## **📋 Prerequisites**

- GitHub account ([github.com](https://github.com))
- Vercel account ([vercel.com](https://vercel.com)) - FREE
- Railway account ([railway.app](https://railway.app)) - FREE
- Git installed on your computer

---

## **Step 1️⃣: Push Code to GitHub**

```bash
# Navigate to project directory
cd "/Users/nasirhusen/Downloads/school-management-system (1)"

# Initialize git repository
git init

# Add all files
git add .

# Create first commit
git commit -m "Initial commit: School Management System"

# Create new repository on GitHub at github.com/new
# Then connect your local repo:
git remote add origin https://github.com/YOUR_USERNAME/school-management-system.git
git branch -M main
git push -u origin main
```

**Expected Result:** Your code is now on GitHub

---

## **Step 2️⃣: Deploy Backend to Railway**

### A. Sign Up & Connect GitHub

1. Go to [railway.app](https://railway.app)
2. Click **"New Project"**
3. Select **"Deploy from GitHub"**
4. Authorize Railway to access your GitHub account
5. Select **"school-management-system"** repository

### B. Configure Railway Project

1. Select **Python** as the environment
2. Railway auto-detects `main.py` as entry point ✅
3. Click **"Deploy"**

### C. Get Your Backend URL

1. After deployment completes, go to **Deployments** tab
2. Find the live URL (looks like `https://school-management-api-production.up.railway.app`)
3. **Copy this URL** - you'll need it next

---

## **Step 3️⃣: Deploy Frontend to Vercel**

### A. Sign Up & Connect GitHub

1. Go to [vercel.com](https://vercel.com)
2. Click **"New Project"**
3. Select your **"school-management-system"** repository from GitHub
4. Vercel auto-detects it as a Vite project ✅

### B. Configure Build Settings

- **Framework Preset:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Install Command:** `npm install`

### C. Add Environment Variable

1. Go to **Settings → Environment Variables**
2. Add new variable:
   - **Name:** `VITE_API_BASE`
   - **Value:** `https://your-railway-backend-url` (from Step 2C)

3. Click **"Save"** and **"Redeploy"**

---

## **Step 4️⃣: Update Frontend Code**

Update `app.js` to use environment variables:

```javascript
// Replace this line:
const API_BASE = 'http://localhost:8000';

// With this:
const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8000';
```

**Then push to GitHub:**
```bash
git add app.js
git commit -m "Update: Use environment variable for API base URL"
git push origin main
```

Vercel will **auto-redeploy** when you push to GitHub ✅

---

## **Step 5️⃣: Test Your Live System**

1. Visit your Vercel deployment URL (shown in Vercel dashboard)
2. Test login with any email and password
3. Select a role (Admin or Student)
4. You should see the dashboard load with real backend data

### **Example URLs After Deployment:**
- **Frontend:** `https://school-management-system.vercel.app`
- **Backend API:** `https://school-management-api-production.up.railway.app`

---

## **🔧 Configuration Files Explained**

### **vercel.json**
Tells Vercel how to build your frontend:
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist"
}
```

### **requirements.txt**
Python dependencies for backend:
```
fastapi==0.104.1
uvicorn==0.24.0
pydantic==2.5.0
python-multipart==0.0.6
```

### **Dockerfile**
Containerized backend (optional, but good practice):
```dockerfile
FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY main.py .
EXPOSE 8000
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

---

## **📊 Architecture After Deployment**

```
┌─────────────────────────────────────────────┐
│         User's Browser                      │
│     (https://your-vercel-url.vercel.app)   │
└──────────────────┬──────────────────────────┘
                   │
        ┌──────────┴──────────┐
        │ Vercel (Frontend)   │
        │ ✓ Static files      │
        │ ✓ HTML/CSS/JS       │
        │ ✓ CDN Optimized     │
        └──────────┬──────────┘
                   │
                   │ API Calls
                   │
        ┌──────────▼──────────┐
        │ Railway (Backend)    │
        │ ✓ FastAPI Server    │
        │ ✓ Python Runtime    │
        │ ✓ Database Ready    │
        └─────────────────────┘
```

---

## **🔐 CORS Already Configured**

Your `main.py` already has CORS enabled:
```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

This allows your Vercel frontend to communicate with Railway backend ✅

---

## **🆘 Troubleshooting**

### **"Failed to fetch" Error**
- ❌ Check if Railway backend is running
- ✅ Verify API_BASE URL in Vercel environment variables
- ✅ Check CORS is enabled in main.py

### **Vercel Build Fails**
- ✅ Run `npm run build` locally to debug
- ✅ Check `vercel.json` configuration
- ✅ Ensure `dist` folder is created

### **Railway Deployment Fails**
- ✅ Check `requirements.txt` has all dependencies
- ✅ Verify `main.py` is in root directory
- ✅ Check Railway logs in Deployment tab

### **Blank Page After Login**
- ✅ Open browser DevTools (F12)
- ✅ Check Console tab for JavaScript errors
- ✅ Check Network tab to see API responses

---

## **📈 After Going Live**

### **Monitor Your Deployments**
- **Vercel Dashboard:** Track frontend deploys, analytics, performance
- **Railway Dashboard:** Monitor backend CPU, memory, logs

### **Enable Auto-Deploys**
Both Vercel and Railway auto-deploy when you push to GitHub 🎉

### **Next Steps**
- Add custom domain (vercel.com/docs/concepts/projects/domains)
- Set up environment-specific variables
- Add password hashing for production
- Implement JWT token validation
- Add database instead of in-memory storage

---

## **✨ Congratulations!**

Your School Management System is now **LIVE on the internet** 🚀

### **Share Your Live Link:**
- Frontend URL: Share with your institution
- Backend API: Keep for development

---

## **📞 Support**

- **Vercel Docs:** [vercel.com/docs](https://vercel.com/docs)
- **Railway Docs:** [railway.app/docs](https://railway.app/docs)
- **FastAPI Docs:** [fastapi.tiangolo.com](https://fastapi.tiangolo.com)

