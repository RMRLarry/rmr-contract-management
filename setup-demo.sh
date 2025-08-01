#!/bin/bash

# RMR Contract Management - Quick Deployment Script
# This script sets up the application for testing

echo "🚀 RMR Contract Management System - Quick Setup"
echo "=============================================="

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    echo "   Download from: https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js found: $(node --version)"

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed."
    exit 1
fi

echo "✅ npm found: $(npm --version)"

# Install dependencies
echo ""
echo "📦 Installing dependencies..."

# Root dependencies
echo "   Installing root dependencies..."
npm install --silent

# Client dependencies
echo "   Installing client dependencies..."
cd client
npm install --silent
cd ..

# Server dependencies  
echo "   Installing server dependencies..."
cd server
npm install --silent
cd ..

echo "✅ All dependencies installed!"

# Initialize database
echo ""
echo "🗄️  Setting up database..."
cd server
npm run init-db --silent
cd ..

echo "✅ Database initialized with sample data!"

# Create environment file if it doesn't exist
if [ ! -f server/.env ]; then
    echo ""
    echo "⚙️  Creating environment configuration..."
    cat > server/.env << EOF
NODE_ENV=development
PORT=5000
JWT_SECRET=rmr-demo-jwt-secret-key-for-testing-only
DATABASE_PATH=./database/vendor_contracts.db
GOOGLE_MAPS_API_KEY=your-google-maps-api-key-here
EOF
    echo "✅ Environment file created!"
fi

echo ""
echo "🎯 Setup Complete!"
echo "=================="
echo ""
echo "🌐 To start the application:"
echo "   npm run dev"
echo ""
echo "📱 Access points:"
echo "   Frontend: http://localhost:3000"
echo "   Backend:  http://localhost:5000"
echo ""
echo "👤 Test accounts:"
echo "   Admin:   admin@rmr.com / password123"
echo "   Manager: manager@rmr.com / password123"
echo "   Viewer:  viewer@rmr.com / password123"
echo ""
echo "📚 Documentation:"
echo "   Setup Guide: docs/Testing-Setup-Guide.md"
echo "   User Guide:  docs/Training-Materials.md"
echo ""
echo "🚀 Ready to test! Run 'npm run dev' to start."
