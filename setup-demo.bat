@echo off
REM RMR Contract Management - Quick Deployment Script (Windows)
REM This script sets up the application for testing

echo 🚀 RMR Contract Management System - Quick Setup
echo ==============================================

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js 18+ first.
    echo    Download from: https://nodejs.org/
    pause
    exit /b 1
)

echo ✅ Node.js found
node --version

REM Check if npm is installed
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ npm is not installed.
    pause
    exit /b 1
)

echo ✅ npm found
npm --version

REM Install dependencies
echo.
echo 📦 Installing dependencies...

REM Root dependencies
echo    Installing root dependencies...
call npm install --silent

REM Client dependencies
echo    Installing client dependencies...
cd client
call npm install --silent
cd ..

REM Server dependencies
echo    Installing server dependencies...
cd server
call npm install --silent
cd ..

echo ✅ All dependencies installed!

REM Initialize database
echo.
echo 🗄️ Setting up database...
cd server
call npm run init-db
cd ..

echo ✅ Database initialized with sample data!

REM Create environment file if it doesn't exist
if not exist server\.env (
    echo.
    echo ⚙️ Creating environment configuration...
    (
        echo NODE_ENV=development
        echo PORT=5000
        echo JWT_SECRET=rmr-demo-jwt-secret-key-for-testing-only
        echo DATABASE_PATH=./database/vendor_contracts.db
        echo GOOGLE_MAPS_API_KEY=your-google-maps-api-key-here
    ) > server\.env
    echo ✅ Environment file created!
)

echo.
echo 🎯 Setup Complete!
echo ==================
echo.
echo 🌐 To start the application:
echo    npm run dev
echo.
echo 📱 Access points:
echo    Frontend: http://localhost:3000
echo    Backend:  http://localhost:5000
echo.
echo 👤 Test accounts:
echo    Admin:   admin@rmr.com / password123
echo    Manager: manager@rmr.com / password123
echo    Viewer:  viewer@rmr.com / password123
echo.
echo 📚 Documentation:
echo    Setup Guide: docs\Testing-Setup-Guide.md
echo    User Guide:  docs\Training-Materials.md
echo.
echo 🚀 Ready to test! Run 'npm run dev' to start.
echo.
pause
