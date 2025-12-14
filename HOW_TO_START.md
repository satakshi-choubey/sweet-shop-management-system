# How to Start the Project - PERMANENT FIX

## 🚀 Quick Start (Easiest Method)

**Double-click: `START_PROJECT_COMPLETE.bat`**

This script will:
1. ✅ Kill any existing backend processes
2. ✅ Start the backend server
3. ✅ Wait for backend to be ready (up to 60 seconds)
4. ✅ Start the frontend server
5. ✅ Open browser automatically

## 📋 Prerequisites

1. **MySQL** must be running on `localhost:3306`
   - Default credentials: `root/root`
   - Database will be auto-created: `sweetshop_db`

2. **Java 17** must be installed
   - Check: `java -version`

3. **Maven** must be installed (for backend)
   - Check: `mvn -version`

4. **Node.js** must be installed (for frontend)
   - Check: `node -version`

## 🔧 Manual Start (If Script Doesn't Work)

### Step 1: Start Backend

```bash
cd backend
mvn spring-boot:run
```

**Wait for:** `Started SweetShopApplication` message

### Step 2: Start Frontend

In a NEW terminal:

```bash
cd frontend
npm run dev
```

**Wait for:** `Local: http://localhost:5173` message

### Step 3: Open Browser

Go to: **http://localhost:5173**

## ✅ Verify Backend is Running

The frontend will show a status indicator:
- **Green/No message**: Backend is running ✅
- **Red warning**: Backend is not running ❌

Or test manually:
```bash
curl http://localhost:8080/api/health
```

Should return: `{"status":"UP","message":"Backend server is running"}`

## 🐛 Troubleshooting

### Backend won't start
1. Check MySQL is running
2. Check port 8080 is free
3. Look at backend window for error messages
4. Verify Java and Maven are installed

### Registration/Login fails
1. **Check backend is running** - Look for "Started SweetShopApplication"
2. **Wait longer** - Backend takes 30-60 seconds to start
3. **Check MySQL** - Ensure MySQL service is running
4. **Check frontend status bar** - Shows if backend is online

### Frontend shows connection errors
1. Backend must be running first
2. Wait for backend to fully start
3. Check backend window for MySQL connection errors
4. Verify backend is accessible at http://localhost:8080

## 📝 Important Notes

- **Always start backend BEFORE frontend**
- **Wait for backend to fully start** (30-60 seconds)
- **MySQL must be running** for backend to work
- **Check the status indicator** on login/register pages

## 🎯 Success Indicators

When everything is working:
- ✅ Backend window shows "Started SweetShopApplication"
- ✅ Frontend window shows "Local: http://localhost:5173"
- ✅ Browser opens to login page
- ✅ No red warning messages on login/register pages
- ✅ Registration and login work without errors



