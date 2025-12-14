# Quick Start Guide

## Step 1: Start MySQL
Ensure MySQL is running on `localhost:3306`

## Step 2: Start Backend

**Option A: Double-click `start-backend.bat`**

**Option B: Manual command**
```bash
cd backend
mvn spring-boot:run
```

Wait for: `Started SweetShopApplication` message

## Step 3: Start Frontend

**Option A: Double-click `start-frontend.bat`**

**Option B: Manual command**
```bash
cd frontend
npm run dev
```

Wait for: `Local: http://localhost:5173` message

## Step 4: Open Browser

Go to: **http://localhost:5173**

## All-in-One Start

Double-click: **`START_PROJECT.bat`** to start everything at once!

## Troubleshooting

### Backend won't start
- Check MySQL is running
- Check port 8080 is free
- Look for errors in the backend window

### Frontend shows connection errors
- Wait 30-60 seconds for backend to fully start
- Check backend window shows "Started SweetShopApplication"
- Verify backend is accessible at http://localhost:8080

### Login/Registration fails
- Ensure backend is running
- Check browser console for errors (F12)
- Verify MySQL connection in backend logs



