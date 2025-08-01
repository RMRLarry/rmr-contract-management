# 🔧 RMR Contract Management System
## Troubleshooting Guide

**Last Updated**: August 1, 2025  
**Version**: 1.0  
**GitHub Repository**: https://github.com/RMRLarry/rmr-contract-management

---

## 📋 **Table of Contents**
1. [System Requirements](#system-requirements)
2. [Installation Issues](#installation-issues)
3. [Application Startup Problems](#application-startup-problems)
4. [Database Connection Issues](#database-connection-issues)
5. [Authentication Problems](#authentication-problems)
6. [UI/UX Issues](#uiux-issues)
7. [Performance Problems](#performance-problems)
8. [Google Maps Integration Issues](#google-maps-integration-issues)
9. [File Upload Problems](#file-upload-problems)
10. [Common Error Messages](#common-error-messages)
11. [Browser Compatibility](#browser-compatibility)
12. [Network and Connectivity](#network-and-connectivity)
13. [Data Backup and Recovery](#data-backup-and-recovery)
14. [Getting Help](#getting-help)

---

## 🖥️ **System Requirements**

### **Minimum Requirements**
- **Operating System**: Windows 10, macOS 10.15, Ubuntu 18.04 or later
- **Node.js**: Version 18.0 or higher
- **RAM**: 4GB minimum, 8GB recommended
- **Storage**: 2GB free space
- **Internet**: Broadband connection for Google Maps integration

### **Supported Browsers**
- ✅ **Chrome**: Version 90+
- ✅ **Firefox**: Version 88+
- ✅ **Safari**: Version 14+
- ✅ **Edge**: Version 90+
- ❌ **Internet Explorer**: Not supported

---

## 📦 **Installation Issues**

### **Problem**: npm install fails with permission errors
```bash
Error: EACCES: permission denied, access '/usr/local/lib/node_modules'
```

**Solution**:
```bash
# Option 1: Use npm with --unsafe-perm flag
sudo npm install -g --unsafe-perm

# Option 2: Change npm's default directory (Recommended)
mkdir ~/.npm-global
npm config set prefix '~/.npm-global'
export PATH=~/.npm-global/bin:$PATH

# Option 3: Use nvm (Node Version Manager)
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
nvm install node
```

### **Problem**: Dependencies not installing correctly
```bash
npm ERR! peer dep missing
```

**Solution**:
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall dependencies
npm install

# If issues persist, try legacy peer deps
npm install --legacy-peer-deps
```

### **Problem**: SQLite installation fails on Windows
```bash
Error: Microsoft Visual C++ 14.0 is required
```

**Solution**:
1. Install **Microsoft Visual C++ Build Tools**
2. Or install **Visual Studio Community** with C++ workload
3. Alternative: Use pre-compiled SQLite binaries
```bash
npm install sqlite3 --build-from-source
```

---

## 🚀 **Application Startup Problems**

### **Problem**: Frontend won't start (Port 3000 in use)
```bash
Error: Something is already running on port 3000
```

**Solution**:
```bash
# Option 1: Kill process on port 3000
# On Windows:
netstat -ano | findstr :3000
taskkill /PID <PID_NUMBER> /F

# On macOS/Linux:
lsof -ti:3000 | xargs kill -9

# Option 2: Use different port
PORT=3001 npm start
```

### **Problem**: Backend server won't start (Port 5000 in use)
```bash
Error: listen EADDRINUSE: address already in use :::5000
```

**Solution**:
```bash
# Check what's using port 5000
# On Windows:
netstat -ano | findstr :5000

# On macOS/Linux:
lsof -i :5000

# Kill the process or change port in server/.env
PORT=5001
```

### **Problem**: Concurrently not starting both servers
```bash
Error: 'concurrently' is not recognized as an internal or external command
```

**Solution**:
```bash
# Install concurrently globally
npm install -g concurrently

# Or run servers individually
# Terminal 1:
cd client && npm start

# Terminal 2:
cd server && npm run dev
```

---

## 💾 **Database Connection Issues**

### **Problem**: SQLite database file not found
```bash
Error: SQLITE_CANTOPEN: unable to open database file
```

**Solution**:
```bash
# Check if database directory exists
ls -la database/

# Create database directory if missing
mkdir -p database

# Initialize database
cd server && npm run init-db

# Verify database file exists
ls -la database/vendor_contracts.db
```

### **Problem**: Database schema not initialized
```bash
Error: no such table: vendors
```

**Solution**:
```bash
# Run database initialization script
cd server && node src/utils/initDatabase.js

# Or manually run schema
sqlite3 database/vendor_contracts.db < database/schema.sql

# Verify tables exist
sqlite3 database/vendor_contracts.db ".tables"
```

### **Problem**: Database permission errors
```bash
Error: SQLITE_READONLY: attempt to write a readonly database
```

**Solution**:
```bash
# Check file permissions
ls -la database/vendor_contracts.db

# Fix permissions (Unix/macOS)
chmod 664 database/vendor_contracts.db
chmod 775 database/

# On Windows, check folder properties and ensure write access
```

---

## 🔐 **Authentication Problems**

### **Problem**: Login fails with correct credentials
```bash
Error: Invalid credentials
```

**Troubleshooting Steps**:
1. Check if JWT_SECRET is set in `.env`
2. Verify password hashing is working
3. Check database user table

**Solution**:
```bash
# Check environment variables
cat server/.env | grep JWT_SECRET

# Reset user password (if needed)
sqlite3 database/vendor_contracts.db
> UPDATE users SET password = '$2b$10$...' WHERE email = 'user@example.com';

# Verify user exists
> SELECT * FROM users WHERE email = 'user@example.com';
```

### **Problem**: JWT token expires immediately
```bash
Error: jwt expired
```

**Solution**:
```javascript
// In server/.env, adjust token expiration
JWT_EXPIRES_IN=24h

// Or in auth middleware, check token validation
const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '24h' });
```

### **Problem**: Session not persisting across browser refresh
**Solution**:
```javascript
// Check localStorage token storage
console.log(localStorage.getItem('token'));

// Verify token format
console.log(jwt.decode(token));

// Ensure proper token storage in login component
localStorage.setItem('token', response.data.token);
```

---

## 🎨 **UI/UX Issues**

### **Problem**: CSS styles not loading correctly
**Symptoms**: Unstyled components, broken layout

**Solution**:
```bash
# Clear browser cache
Ctrl+Shift+R (Windows/Linux)
Cmd+Shift+R (macOS)

# Check if CSS files are served correctly
curl http://localhost:3000/static/css/main.[hash].css

# Rebuild CSS
cd client && npm run build
```

### **Problem**: Components not rendering
```bash
Error: Cannot read property 'map' of undefined
```

**Solution**:
```javascript
// Add null checks in components
{contracts && contracts.map(contract => (
  <div key={contract.id}>{contract.name}</div>
))}

// Or use default values
const [contracts, setContracts] = useState([]);
```

### **Problem**: Responsive design not working on mobile
**Solution**:
```html
<!-- Verify viewport meta tag in public/index.html -->
<meta name="viewport" content="width=device-width, initial-scale=1" />
```

```css
/* Check CSS media queries */
@media (max-width: 768px) {
  .container {
    padding: 10px;
  }
}
```

---

## ⚡ **Performance Problems**

### **Problem**: Slow page load times
**Diagnosis**:
```bash
# Check bundle size
cd client && npm run analyze

# Profile React components
# Add to component:
import { Profiler } from 'react';

function onRenderCallback(id, phase, actualDuration) {
  console.log('Render time:', actualDuration);
}
```

**Solution**:
```javascript
// Implement lazy loading
const Dashboard = lazy(() => import('./components/Dashboard'));

// Add loading states
{loading ? <Spinner /> : <ComponentContent />}

// Optimize database queries
// Add indexes to frequently queried columns
CREATE INDEX idx_contracts_vendor_id ON contracts(vendor_id);
```

### **Problem**: Memory leaks in React components
**Solution**:
```javascript
// Cleanup useEffect
useEffect(() => {
  const subscription = subscribeToSomething();
  
  return () => {
    subscription.unsubscribe();
  };
}, []);

// Cancel pending requests
useEffect(() => {
  const abortController = new AbortController();
  
  fetch('/api/data', {
    signal: abortController.signal
  });
  
  return () => abortController.abort();
}, []);
```

---

## 🗺️ **Google Maps Integration Issues**

### **Problem**: Maps not loading
```bash
Error: Google Maps JavaScript API error: InvalidKeyMapError
```

**Solution**:
```javascript
// Check API key in .env
REACT_APP_GOOGLE_MAPS_API_KEY=your_api_key_here

// Verify API key permissions in Google Cloud Console
// Enable Maps JavaScript API
// Enable Places API (if using places)
// Set up billing account
```

### **Problem**: Geocoding not working
```bash
Error: ZERO_RESULTS
```

**Solution**:
```javascript
// Add error handling to geocoding
const geocodeAddress = async (address) => {
  try {
    const response = await geocoder.geocode({ address });
    if (response.results.length === 0) {
      console.log('No results found for address:', address);
      return null;
    }
    return response.results[0];
  } catch (error) {
    console.error('Geocoding error:', error);
    return null;
  }
};
```

### **Problem**: Map markers not displaying
**Solution**:
```javascript
// Verify marker creation
const marker = new google.maps.Marker({
  position: { lat: parseFloat(lat), lng: parseFloat(lng) },
  map: map,
  title: property.name
});

// Check if coordinates are valid numbers
console.log('Coordinates:', typeof lat, typeof lng);
```

---

## 📁 **File Upload Problems**

### **Problem**: File uploads failing
```bash
Error: MulterError: File too large
```

**Solution**:
```javascript
// Increase file size limit in server config
const upload = multer({
  storage: storage,
  limits: {
    fileSize: 10 * 1024 * 1024 // 10MB
  }
});

// Check client-side file validation
const handleFileUpload = (file) => {
  if (file.size > 10 * 1024 * 1024) {
    alert('File too large. Maximum size is 10MB.');
    return;
  }
};
```

### **Problem**: Uploaded files not accessible
**Solution**:
```javascript
// Verify upload directory exists and has permissions
const uploadDir = './uploads';
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Check static file serving
app.use('/uploads', express.static('uploads'));
```

---

## ❌ **Common Error Messages**

### **Frontend Errors**

#### `Module not found: Can't resolve 'react-router-dom'`
```bash
# Solution:
npm install react-router-dom @types/react-router-dom
```

#### `TypeError: Cannot read property 'setState' of undefined`
```javascript
// Solution: Bind methods or use arrow functions
handleClick = () => {
  this.setState({ clicked: true });
}

// Or use hooks
const [clicked, setClicked] = useState(false);
```

#### `Warning: Each child in a list should have a unique "key" prop`
```javascript
// Solution: Add unique keys
{items.map((item, index) => (
  <div key={item.id || index}>{item.name}</div>
))}
```

### **Backend Errors**

#### `Error: Cannot set headers after they are sent`
```javascript
// Problem: Multiple responses sent
res.json({ success: true });
res.json({ error: 'Something went wrong' }); // This causes the error

// Solution: Use return statements
if (error) {
  return res.status(400).json({ error: 'Something went wrong' });
}
res.json({ success: true });
```

#### `UnhandledPromiseRejectionWarning`
```javascript
// Solution: Add proper error handling
try {
  const result = await someAsyncOperation();
  res.json(result);
} catch (error) {
  console.error(error);
  res.status(500).json({ error: 'Internal server error' });
}
```

---

## 🌐 **Browser Compatibility**

### **Chrome Issues**
- **CORS errors**: Check server CORS configuration
- **Local storage full**: Clear browser data
- **Extension conflicts**: Disable ad blockers temporarily

### **Firefox Issues**
- **CSP violations**: Check Content Security Policy headers
- **Cache issues**: Hard refresh with Ctrl+Shift+R

### **Safari Issues**
- **Date parsing**: Use standardized date formats
- **Fetch API**: Add polyfills for older versions

### **Edge Issues**
- **ES6 features**: Ensure babel transpilation
- **CSS Grid**: Check for fallbacks

---

## 🌐 **Network and Connectivity**

### **Problem**: API calls failing with CORS errors
```bash
Access to fetch at 'http://localhost:5000/api/vendors' from origin 'http://localhost:3000' has been blocked by CORS policy
```

**Solution**:
```javascript
// In server app.js, configure CORS
const cors = require('cors');
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));
```

### **Problem**: Network timeouts
**Solution**:
```javascript
// Add timeout to fetch requests
const fetchWithTimeout = (url, options = {}) => {
  const timeout = 10000; // 10 seconds
  
  return Promise.race([
    fetch(url, options),
    new Promise((_, reject) =>
      setTimeout(() => reject(new Error('Request timeout')), timeout)
    )
  ]);
};
```

---

## 💾 **Data Backup and Recovery**

### **Creating Database Backup**
```bash
# SQLite backup
sqlite3 database/vendor_contracts.db ".backup backup_$(date +%Y%m%d).db"

# Or copy file
cp database/vendor_contracts.db database/backup_$(date +%Y%m%d).db
```

### **Restoring from Backup**
```bash
# Stop the application first
# Replace current database
cp database/backup_20250801.db database/vendor_contracts.db

# Restart application
npm run dev
```

### **Export Data**
```bash
# Export to CSV
sqlite3 database/vendor_contracts.db ".headers on" ".mode csv" ".output contracts.csv" "SELECT * FROM contracts;"

# Export to JSON
node -e "
const Database = require('better-sqlite3');
const fs = require('fs');
const db = new Database('database/vendor_contracts.db');
const contracts = db.prepare('SELECT * FROM contracts').all();
fs.writeFileSync('contracts.json', JSON.stringify(contracts, null, 2));
"
```

---

## 🆘 **Getting Help**

### **Self-Help Resources**
1. **GitHub Issues**: https://github.com/RMRLarry/rmr-contract-management/issues
2. **Documentation**: `/docs` folder in project
3. **Code Comments**: Inline documentation in source files
4. **Console Logs**: Check browser developer tools

### **Diagnostic Information**
When reporting issues, include:

```bash
# System information
node --version
npm --version
git --version

# Project information
npm list --depth=0

# Error logs
# Browser console logs
# Server terminal output
# Network tab in developer tools
```

### **Creating Bug Reports**
Use this template:

```markdown
**Environment:**
- OS: [Windows 10/macOS/Ubuntu]
- Node.js: [version]
- Browser: [Chrome 91.0]

**Steps to Reproduce:**
1. Navigate to...
2. Click on...
3. Error occurs...

**Expected Behavior:**
[What should happen]

**Actual Behavior:**
[What actually happens]

**Screenshots:**
[If applicable]

**Console Logs:**
[Browser console output]
[Server terminal output]
```

### **Emergency Contacts**
- **Technical Issues**: Create GitHub issue
- **Security Concerns**: Email security@rmr-contracts.com
- **General Support**: Check documentation first

---

## 🔄 **Maintenance Tasks**

### **Regular Maintenance**
```bash
# Weekly: Update dependencies
npm update

# Monthly: Check for security vulnerabilities
npm audit
npm audit fix

# Quarterly: Backup database
sqlite3 database/vendor_contracts.db ".backup quarterly_backup.db"
```

### **Performance Monitoring**
```javascript
// Add performance monitoring
console.time('API Response');
fetch('/api/contracts')
  .then(response => {
    console.timeEnd('API Response');
    return response.json();
  });
```

---

**💡 Remember**: Most issues can be resolved by:
1. Checking console logs
2. Verifying environment variables
3. Ensuring all dependencies are installed
4. Clearing cache and restarting servers

For additional support, consult the project documentation or create an issue on GitHub.
