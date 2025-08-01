# 🚀 RMR Contract Management System - Testing Guide

## Quick Start for Testers

### Prerequisites
- Node.js 18.0+ installed
- Git installed
- Web browser (Chrome, Firefox, Safari, Edge)

### Setup Instructions

1. **Clone the Repository**
   ```bash
   git clone https://github.com/RMRLarry/rmr-contract-management.git
   cd rmr-contract-management
   ```

2. **Install Dependencies**
   ```bash
   # Install root dependencies
   npm install
   
   # Install client dependencies
   cd client
   npm install
   
   # Install server dependencies
   cd ../server
   npm install
   cd ..
   ```

3. **Start the Application**
   ```bash
   # Start both frontend and backend servers
   npm run dev
   ```

4. **Access the Application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

### Test Accounts
- **Admin**: admin@rmr.com / password123
- **Manager**: manager@rmr.com / password123  
- **Viewer**: viewer@rmr.com / password123

---

## 🌐 Deployment Options

### Option A: Free Cloud Hosting (Recommended)

#### **Netlify + Railway Deployment**

**Frontend (Netlify):**
1. Fork the repository on GitHub
2. Connect to Netlify
3. Build command: `cd client && npm run build`
4. Publish directory: `client/build`

**Backend (Railway):**
1. Connect Railway to your GitHub repo
2. Deploy the `/server` directory
3. Set environment variables

#### **Vercel + Render Deployment**

**Frontend (Vercel):**
1. Import from GitHub
2. Framework: React
3. Root directory: `client`

**Backend (Render):**
1. Create new Web Service
2. Connect GitHub repo
3. Root directory: `server`

### Option B: Single Platform Deployment

#### **Heroku (Full Stack)**
```bash
# Install Heroku CLI
npm install -g heroku

# Create Heroku app
heroku create rmr-contracts-demo

# Set buildpacks
heroku buildpacks:add heroku/nodejs

# Deploy
git push heroku main
```

#### **DigitalOcean App Platform**
1. Connect GitHub repository
2. Auto-detect Node.js
3. Configure environment variables
4. Deploy with one click

---

## 📱 Demo Environment Setup

### **Live Demo URL Options:**

1. **Netlify Demo**: https://rmr-contracts-demo.netlify.app
2. **Vercel Demo**: https://rmr-contracts.vercel.app  
3. **Railway Demo**: https://rmr-contracts.up.railway.app

### **Environment Variables for Deployment:**
```env
NODE_ENV=production
PORT=5000
JWT_SECRET=your-production-jwt-secret
GOOGLE_MAPS_API_KEY=your-maps-api-key
DATABASE_URL=sqlite:./database/vendor_contracts.db
FRONTEND_URL=https://your-frontend-url.com
```

---

## 🔧 Testing Scenarios

### **Core Functionality Tests:**

1. **User Authentication**
   - Login with different role accounts
   - Test password reset functionality
   - Verify role-based access

2. **Contract Management**
   - Create new contracts
   - Edit existing contracts
   - Upload contract documents
   - Test search and filtering

3. **Vendor Management**
   - Add new vendors
   - Edit vendor information
   - Assign service categories
   - Track vendor performance

4. **Property Management**
   - Add properties with Google Maps
   - Link contracts to properties
   - View property analytics

5. **Reports & Analytics**
   - Generate financial reports
   - View dashboard metrics
   - Export data functionality

### **Browser Compatibility:**
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

### **Mobile Testing:**
- ✅ iOS Safari
- ✅ Android Chrome
- ✅ Responsive design validation

---

## 📞 Support & Feedback

### **For Testers:**
- 📧 Email: testing@rmrcontracts.com
- 🐛 Bug Reports: GitHub Issues
- 💬 Feature Requests: GitHub Discussions

### **Common Issues:**
1. **Port conflicts**: Change port in package.json
2. **Database errors**: Delete and reinitialize database
3. **API errors**: Check environment variables

---

## 🎯 Quick Demo Script

### **5-Minute Demo Flow:**

1. **Login** (1 min)
   - Show role-based access
   - Navigate dashboard

2. **Contracts** (2 min)
   - Create sample contract
   - Show search/filter features
   - Demonstrate alerts

3. **Vendors** (1 min)
   - Add vendor profile
   - Show service categories

4. **Properties** (1 min)
   - Add property with Google Maps
   - Link to contract

### **Demo Data:**
Sample contracts, vendors, and properties are pre-loaded for immediate testing.

---

*For production deployment assistance, contact the development team.*
