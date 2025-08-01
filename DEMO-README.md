# 🏢 RMR Contract Management System - Demo Setup

## 🚀 Quick Start (For Testers)

### **Option 1: Automated Setup**
**Windows Users:**
```bash
# Download and run the setup script
setup-demo.bat
```

**Mac/Linux Users:**
```bash
# Make script executable and run
chmod +x setup-demo.sh
./setup-demo.sh
```

### **Option 2: Manual Setup**
```bash
# 1. Install all dependencies
npm run install:all

# 2. Start the application
npm run dev
```

## 🌐 Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

## 👤 Test Accounts

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@rmr.com | password123 |
| Manager | manager@rmr.com | password123 |
| Viewer | viewer@rmr.com | password123 |

## 🎯 Key Features to Test

### 📋 **Contract Management**
- Create new contracts
- Upload documents  
- Set expiration alerts
- Search and filter

### 🏪 **Vendor Profiles**
- Add vendor information
- Assign service categories
- Track performance metrics

### 🏘️ **Property Management**
- Add properties with Google Maps
- Link contracts to properties
- View property analytics

### 📊 **Reports & Analytics**
- Dashboard overview
- Financial reports
- Performance metrics

## 📱 Mobile Testing
The application is fully responsive. Test on:
- Mobile browsers
- Tablet devices
- Different screen sizes

## 🐛 Known Demo Limitations
- Google Maps requires API key for full functionality
- File uploads work locally only
- Email notifications disabled in demo mode

## 💬 Feedback & Support
- 📧 Issues: Create GitHub issues
- 💡 Suggestions: Use GitHub discussions
- 🔧 Support: Check docs/Troubleshooting-Guide.md

---

## 🌐 **Live Demo Options**

If you prefer not to run locally, here are cloud deployment options:

### **Free Hosting Platforms:**

1. **Netlify + Railway**
   - Frontend: Deploy to Netlify
   - Backend: Deploy to Railway
   - Database: SQLite included

2. **Vercel + Render**
   - Frontend: Deploy to Vercel  
   - Backend: Deploy to Render
   - Auto-scaling included

3. **Heroku (Full Stack)**
   - Single platform deployment
   - Built-in database support
   - Easy environment management

### **One-Click Deploy:**

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/RMRLarry/rmr-contract-management)

[![Deploy to Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/RMRLarry/rmr-contract-management)

[![Deploy to Heroku](https://www.herokucdn.com/deploy/button.svg)](https://heroku.com/deploy?template=https://github.com/RMRLarry/rmr-contract-management)

---

*🚀 Ready to revolutionize your contract management? Start testing now!*
