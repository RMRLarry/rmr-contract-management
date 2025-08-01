# 🔧 RMR Contract Management System
## Administrator Guide

**Last Updated**: August 1, 2025  
**Version**: 1.0  
**GitHub Repository**: https://github.com/RMRLarry/rmr-contract-management

---

## 📋 **Table of Contents**
1. [System Installation](#system-installation)
2. [Configuration Management](#configuration-management)
3. [User Administration](#user-administration)
4. [Database Management](#database-management)
5. [Security Configuration](#security-configuration)
6. [Backup and Recovery](#backup-and-recovery)
7. [Performance Monitoring](#performance-monitoring)
8. [System Maintenance](#system-maintenance)
9. [Integration Setup](#integration-setup)
10. [Troubleshooting](#troubleshooting)

---

## 🚀 **System Installation**

### **Production Environment Setup**

#### **Server Requirements**
```bash
# Minimum Hardware Specifications
CPU:     2 cores, 2.0 GHz minimum
RAM:     4 GB minimum (8 GB recommended)
Storage: 50 GB SSD storage
Network: 10 Mbps bandwidth minimum

# Software Requirements
OS:      Ubuntu 20.04 LTS / CentOS 8 / Windows Server 2019
Node.js: Version 18.0 or higher
SQLite:  Version 3.35 or higher
```

#### **Installation Process**

**Step 1: System Preparation**
```bash
# Update system packages
sudo apt update && sudo apt upgrade -y

# Install Node.js and npm
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Verify installation
node --version  # Should be 18.0+
npm --version   # Should be 8.0+
```

**Step 2: Application Deployment**
```bash
# Clone repository
git clone https://github.com/RMRLarry/rmr-contract-management.git
cd rmr-contract-management

# Install dependencies
npm install

# Build production assets
cd client && npm run build
cd ../server && npm run build
```

**Step 3: Environment Configuration**
```bash
# Create production environment file
cp server/.env.example server/.env.production

# Edit configuration
nano server/.env.production
```

**Production Environment Variables**:
```env
# Server Configuration
NODE_ENV=production
PORT=5000
HOST=0.0.0.0

# Database Configuration
DATABASE_PATH=/opt/rmr-contracts/database/vendor_contracts.db

# Security Configuration
JWT_SECRET=your-super-secure-jwt-secret-256-bits
JWT_EXPIRES_IN=24h
BCRYPT_ROUNDS=12

# Google Maps Integration
GOOGLE_MAPS_API_KEY=your-google-maps-api-key

# File Upload Configuration
MAX_FILE_SIZE=10485760
UPLOAD_PATH=/opt/rmr-contracts/uploads

# CORS Configuration
FRONTEND_URL=https://contracts.yourdomain.com

# Logging Configuration
LOG_LEVEL=info
LOG_FILE=/var/log/rmr-contracts/app.log

# Email Configuration (if applicable)
SMTP_HOST=smtp.yourdomain.com
SMTP_PORT=587
SMTP_USER=noreply@yourdomain.com
SMTP_PASS=your-smtp-password
```

### **Reverse Proxy Setup (Nginx)**

**Nginx Configuration**:
```nginx
# /etc/nginx/sites-available/rmr-contracts
server {
    listen 80;
    server_name contracts.yourdomain.com;
    
    # Redirect HTTP to HTTPS
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name contracts.yourdomain.com;
    
    # SSL Configuration
    ssl_certificate /path/to/ssl/certificate.crt;
    ssl_certificate_key /path/to/ssl/private.key;
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;
    
    # Serve static files (React build)
    location / {
        root /opt/rmr-contracts/client/build;
        try_files $uri $uri/ /index.html;
        
        # Cache static assets
        location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
            expires 1y;
            add_header Cache-Control "public, immutable";
        }
    }
    
    # Proxy API requests to Node.js backend
    location /api/ {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
        
        # Timeouts
        proxy_connect_timeout 60s;
        proxy_send_timeout 60s;
        proxy_read_timeout 60s;
    }
    
    # File uploads
    location /uploads/ {
        alias /opt/rmr-contracts/uploads/;
        expires 1y;
    }
    
    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header Referrer-Policy "no-referrer-when-downgrade" always;
    add_header Content-Security-Policy "default-src 'self' https: data: 'unsafe-inline' 'unsafe-eval'" always;
}
```

### **Process Manager (PM2)**

**PM2 Configuration**:
```javascript
// ecosystem.config.js
module.exports = {
  apps: [{
    name: 'rmr-contracts-api',
    script: './server/dist/index.js',
    cwd: '/opt/rmr-contracts',
    instances: 'max',
    exec_mode: 'cluster',
    env: {
      NODE_ENV: 'production',
      PORT: 5000
    },
    error_file: '/var/log/rmr-contracts/err.log',
    out_file: '/var/log/rmr-contracts/out.log',
    log_file: '/var/log/rmr-contracts/combined.log',
    time: true,
    max_memory_restart: '1G',
    restart_delay: 4000,
    autorestart: true,
    watch: false
  }]
};
```

**PM2 Commands**:
```bash
# Install PM2 globally
npm install -g pm2

# Start application
pm2 start ecosystem.config.js

# Monitor processes
pm2 monit

# View logs
pm2 logs rmr-contracts-api

# Restart application
pm2 restart rmr-contracts-api

# Setup startup script
pm2 startup
pm2 save
```

---

## ⚙️ **Configuration Management**

### **Application Settings**

#### **Database Configuration**
```javascript
// server/src/config/database.js
const config = {
  development: {
    dialect: 'sqlite',
    storage: './database/vendor_contracts.db',
    logging: console.log
  },
  production: {
    dialect: 'sqlite',
    storage: process.env.DATABASE_PATH,
    logging: false,
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000
    }
  }
};
```

#### **CORS Configuration**
```javascript
// server/src/config/cors.js
const corsOptions = {
  origin: function (origin, callback) {
    const allowedOrigins = [
      'http://localhost:3000',
      'https://contracts.yourdomain.com',
      process.env.FRONTEND_URL
    ];
    
    if (!origin || allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
  optionsSuccessStatus: 200
};
```

### **Google Maps API Setup**

#### **API Key Configuration**
1. **Create Google Cloud Project**
   - Visit Google Cloud Console
   - Create new project or select existing
   - Enable billing account

2. **Enable Required APIs**
   ```bash
   # Required APIs:
   - Maps JavaScript API
   - Geocoding API
   - Places API (optional)
   ```

3. **API Key Restrictions**
   ```json
   {
     "application_restrictions": {
       "http_referrers": [
         "*.yourdomain.com/*",
         "localhost:3000/*"
       ]
     },
     "api_restrictions": {
       "apis": [
         "maps_backend",
         "geocoding_backend",
         "places_backend"
       ]
     }
   }
   ```

---

## 👥 **User Administration**

### **User Management Interface**

#### **Creating Administrator Accounts**
```sql
-- Connect to SQLite database
sqlite3 /opt/rmr-contracts/database/vendor_contracts.db

-- Create admin user
INSERT INTO users (
  email, 
  password, 
  first_name, 
  last_name, 
  role, 
  created_at
) VALUES (
  'admin@yourdomain.com',
  '$2b$12$hashed_password_here',
  'System',
  'Administrator',
  'admin',
  datetime('now')
);
```

#### **Password Reset Process**
```bash
# Create password reset script
# /opt/rmr-contracts/scripts/reset-password.js

const bcrypt = require('bcrypt');
const Database = require('better-sqlite3');

const resetPassword = async (email, newPassword) => {
  const db = new Database(process.env.DATABASE_PATH);
  const hashedPassword = await bcrypt.hash(newPassword, 12);
  
  const stmt = db.prepare('UPDATE users SET password = ? WHERE email = ?');
  const result = stmt.run(hashedPassword, email);
  
  if (result.changes > 0) {
    console.log(`Password reset successful for ${email}`);
  } else {
    console.log(`User not found: ${email}`);
  }
  
  db.close();
};

// Usage: node scripts/reset-password.js email@domain.com newpassword
resetPassword(process.argv[2], process.argv[3]);
```

### **Role-Based Access Control**

#### **Permission Matrix**
```javascript
// server/src/middleware/permissions.js
const permissions = {
  admin: {
    contracts: ['create', 'read', 'update', 'delete'],
    vendors: ['create', 'read', 'update', 'delete'],
    properties: ['create', 'read', 'update', 'delete'],
    users: ['create', 'read', 'update', 'delete'],
    reports: ['create', 'read', 'export'],
    system: ['configure', 'backup', 'monitor']
  },
  manager: {
    contracts: ['create', 'read', 'update'],
    vendors: ['create', 'read', 'update'],
    properties: ['create', 'read', 'update'],
    users: ['read'],
    reports: ['create', 'read', 'export'],
    system: ['monitor']
  },
  viewer: {
    contracts: ['read'],
    vendors: ['read'],
    properties: ['read'],
    users: [],
    reports: ['read'],
    system: []
  }
};
```

---

## 💾 **Database Management**

### **Database Schema Management**

#### **Schema Updates and Migrations**
```javascript
// server/src/utils/migrations.js
const migrations = [
  {
    version: '1.0.0',
    up: `
      CREATE TABLE IF NOT EXISTS schema_versions (
        version TEXT PRIMARY KEY,
        applied_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );
    `
  },
  {
    version: '1.1.0',
    up: `
      ALTER TABLE contracts ADD COLUMN auto_renewal BOOLEAN DEFAULT 0;
      ALTER TABLE contracts ADD COLUMN notice_period INTEGER DEFAULT 30;
    `
  }
];

const runMigrations = (db) => {
  migrations.forEach(migration => {
    try {
      db.exec(migration.up);
      db.prepare(
        'INSERT OR REPLACE INTO schema_versions (version) VALUES (?)'
      ).run(migration.version);
      console.log(`Migration ${migration.version} applied successfully`);
    } catch (error) {
      console.error(`Migration ${migration.version} failed:`, error);
    }
  });
};
```

### **Database Backup Strategy**

#### **Automated Backup Script**
```bash
#!/bin/bash
# /opt/rmr-contracts/scripts/backup-database.sh

# Configuration
DB_PATH="/opt/rmr-contracts/database/vendor_contracts.db"
BACKUP_DIR="/opt/rmr-contracts/backups"
DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_FILE="vendor_contracts_${DATE}.db"

# Create backup directory if it doesn't exist
mkdir -p "$BACKUP_DIR"

# Create backup
sqlite3 "$DB_PATH" ".backup ${BACKUP_DIR}/${BACKUP_FILE}"

# Compress backup
gzip "${BACKUP_DIR}/${BACKUP_FILE}"

# Keep only last 30 days of backups
find "$BACKUP_DIR" -name "vendor_contracts_*.db.gz" -mtime +30 -delete

# Log backup completion
echo "$(date): Database backup completed: ${BACKUP_FILE}.gz" >> /var/log/rmr-contracts/backup.log
```

#### **Crontab Configuration**
```bash
# Daily backup at 2 AM
0 2 * * * /opt/rmr-contracts/scripts/backup-database.sh

# Weekly full system backup on Sundays at 3 AM
0 3 * * 0 /opt/rmr-contracts/scripts/full-backup.sh
```

### **Database Maintenance**

#### **Performance Optimization**
```sql
-- Analyze database for query optimization
ANALYZE;

-- Rebuild indexes
REINDEX;

-- Update table statistics
PRAGMA optimize;

-- Check database integrity
PRAGMA integrity_check;

-- Vacuum database to reclaim space
VACUUM;
```

#### **Database Health Monitoring**
```bash
#!/bin/bash
# /opt/rmr-contracts/scripts/db-health-check.sh

DB_PATH="/opt/rmr-contracts/database/vendor_contracts.db"

# Check database file size
DB_SIZE=$(stat -f%z "$DB_PATH" 2>/dev/null || stat -c%s "$DB_PATH" 2>/dev/null)
echo "Database size: $(echo $DB_SIZE | numfmt --to=iec-i --suffix=B)"

# Check database integrity
INTEGRITY=$(sqlite3 "$DB_PATH" "PRAGMA integrity_check;")
if [ "$INTEGRITY" = "ok" ]; then
    echo "Database integrity: OK"
else
    echo "Database integrity: FAILED - $INTEGRITY"
fi

# Check record counts
echo "Record counts:"
sqlite3 "$DB_PATH" "
  SELECT 'Contracts: ' || COUNT(*) FROM contracts;
  SELECT 'Vendors: ' || COUNT(*) FROM vendors;
  SELECT 'Properties: ' || COUNT(*) FROM properties;
  SELECT 'Users: ' || COUNT(*) FROM users;
"
```

---

## 🔒 **Security Configuration**

### **SSL/TLS Setup**

#### **Let's Encrypt SSL Certificate**
```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx

# Obtain SSL certificate
sudo certbot --nginx -d contracts.yourdomain.com

# Test automatic renewal
sudo certbot renew --dry-run

# Automate renewal with cron
echo "0 12 * * * /usr/bin/certbot renew --quiet" | sudo crontab -
```

### **Security Headers**

#### **Application Security Middleware**
```javascript
// server/src/middleware/security.js
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later.'
});

// Security headers
const securityHeaders = helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'", "maps.googleapis.com"],
      imgSrc: ["'self'", "data:", "maps.googleapis.com", "*.googleusercontent.com"],
      connectSrc: ["'self'", "maps.googleapis.com"]
    }
  },
  hsts: {
    maxAge: 31536000,
    includeSubDomains: true,
    preload: true
  }
});
```

### **Authentication Security**

#### **JWT Configuration**
```javascript
// server/src/config/auth.js
const authConfig = {
  jwt: {
    secret: process.env.JWT_SECRET,
    expiresIn: process.env.JWT_EXPIRES_IN || '24h',
    algorithm: 'HS256'
  },
  bcrypt: {
    rounds: parseInt(process.env.BCRYPT_ROUNDS) || 12
  },
  session: {
    maxAge: 24 * 60 * 60 * 1000, // 24 hours
    secure: process.env.NODE_ENV === 'production',
    httpOnly: true,
    sameSite: 'strict'
  }
};
```

---

## 📊 **Performance Monitoring**

### **Application Monitoring**

#### **Health Check Endpoint**
```javascript
// server/src/routes/health.js
router.get('/health', async (req, res) => {
  const health = {
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    version: process.env.npm_package_version,
    memory: process.memoryUsage(),
    database: 'unknown'
  };
  
  try {
    // Test database connection
    const db = new Database(process.env.DATABASE_PATH);
    db.prepare('SELECT 1').get();
    health.database = 'connected';
    db.close();
  } catch (error) {
    health.database = 'error';
    health.status = 'error';
  }
  
  const statusCode = health.status === 'ok' ? 200 : 503;
  res.status(statusCode).json(health);
});
```

#### **Performance Metrics Collection**
```javascript
// server/src/middleware/metrics.js
const responseTime = require('response-time');

const metricsCollector = responseTime((req, res, time) => {
  const metric = {
    method: req.method,
    url: req.url,
    status: res.statusCode,
    responseTime: time,
    timestamp: new Date().toISOString(),
    userAgent: req.get('User-Agent'),
    ip: req.ip
  };
  
  // Log slow queries (> 1 second)
  if (time > 1000) {
    console.warn('Slow request detected:', metric);
  }
  
  // Store metrics in database or send to monitoring service
  // logMetric(metric);
});
```

### **System Monitoring Scripts**

#### **System Resource Monitor**
```bash
#!/bin/bash
# /opt/rmr-contracts/scripts/system-monitor.sh

# CPU Usage
CPU_USAGE=$(top -bn1 | grep "Cpu(s)" | awk '{print $2}' | awk -F'%' '{print $1}')

# Memory Usage
MEMORY_USAGE=$(free | grep Mem | awk '{printf("%.2f", $3/$2 * 100.0)}')

# Disk Usage
DISK_USAGE=$(df -h /opt/rmr-contracts | awk 'NR==2{print $5}' | sed 's/%//')

# Application Status
PM2_STATUS=$(pm2 jlist | jq '.[0].pm2_env.status' | tr -d '"')

# Log current status
echo "$(date): CPU: ${CPU_USAGE}%, Memory: ${MEMORY_USAGE}%, Disk: ${DISK_USAGE}%, App: ${PM2_STATUS}" >> /var/log/rmr-contracts/system.log

# Alert if thresholds exceeded
if (( $(echo "$CPU_USAGE > 80" | bc -l) )); then
    echo "HIGH CPU ALERT: ${CPU_USAGE}%" | mail -s "RMR Contracts Alert" admin@yourdomain.com
fi

if (( $(echo "$MEMORY_USAGE > 85" | bc -l) )); then
    echo "HIGH MEMORY ALERT: ${MEMORY_USAGE}%" | mail -s "RMR Contracts Alert" admin@yourdomain.com
fi
```

---

## 🔧 **System Maintenance**

### **Maintenance Schedule**

#### **Daily Tasks**
```bash
# /opt/rmr-contracts/scripts/daily-maintenance.sh

# Rotate logs
logrotate /etc/logrotate.d/rmr-contracts

# Update system packages (security only)
apt list --upgradable | grep -i security

# Check application health
curl -f http://localhost:5000/api/health || echo "Health check failed" | mail -s "RMR Contracts Alert" admin@yourdomain.com

# Database integrity check
sqlite3 /opt/rmr-contracts/database/vendor_contracts.db "PRAGMA integrity_check;" | grep -v "ok" && echo "Database integrity issue" | mail -s "RMR Contracts Alert" admin@yourdomain.com
```

#### **Weekly Tasks**
```bash
# /opt/rmr-contracts/scripts/weekly-maintenance.sh

# Full system backup
tar -czf /backups/rmr-contracts-$(date +%Y%m%d).tar.gz /opt/rmr-contracts/

# Update npm packages (check for security vulnerabilities)
cd /opt/rmr-contracts && npm audit

# Clean up old logs
find /var/log/rmr-contracts/ -name "*.log" -mtime +30 -delete

# Database optimization
sqlite3 /opt/rmr-contracts/database/vendor_contracts.db "ANALYZE; VACUUM;"
```

#### **Monthly Tasks**
```bash
# /opt/rmr-contracts/scripts/monthly-maintenance.sh

# Full system update (scheduled maintenance window)
apt update && apt upgrade -y

# SSL certificate renewal check
certbot renew --dry-run

# Performance review
/opt/rmr-contracts/scripts/generate-performance-report.sh

# Security audit
npm audit --audit-level moderate
```

### **Log Management**

#### **Log Rotation Configuration**
```bash
# /etc/logrotate.d/rmr-contracts
/var/log/rmr-contracts/*.log {
    daily
    missingok
    rotate 30
    compress
    delaycompress
    notifempty
    create 644 www-data www-data
    postrotate
        systemctl reload nginx
        pm2 reloadLogs
    endscript
}
```

---

## 🔗 **Integration Setup**

### **API Integration Guidelines**

#### **Webhook Configuration**
```javascript
// server/src/routes/webhooks.js
const validateWebhook = (req, res, next) => {
  const signature = req.headers['x-webhook-signature'];
  const payload = JSON.stringify(req.body);
  const expectedSignature = crypto
    .createHmac('sha256', process.env.WEBHOOK_SECRET)
    .update(payload)
    .digest('hex');
    
  if (signature !== expectedSignature) {
    return res.status(401).json({ error: 'Invalid signature' });
  }
  
  next();
};

router.post('/webhook/contract-updated', validateWebhook, (req, res) => {
  // Handle contract update webhook
  console.log('Contract updated:', req.body);
  res.status(200).json({ received: true });
});
```

### **Third-Party Service Integration**

#### **Property Management Software APIs**
```javascript
// server/src/integrations/propertyManagement.js
class PropertyManagementIntegration {
  constructor(apiKey, baseUrl) {
    this.apiKey = apiKey;
    this.baseUrl = baseUrl;
  }
  
  async syncProperties() {
    try {
      const response = await fetch(`${this.baseUrl}/properties`, {
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        }
      });
      
      const properties = await response.json();
      return this.importProperties(properties);
    } catch (error) {
      console.error('Property sync failed:', error);
      throw error;
    }
  }
  
  async importProperties(properties) {
    const db = new Database(process.env.DATABASE_PATH);
    const stmt = db.prepare(`
      INSERT OR REPLACE INTO properties 
      (external_id, name, address, city, state, zip_code)
      VALUES (?, ?, ?, ?, ?, ?)
    `);
    
    for (const property of properties) {
      stmt.run(
        property.id,
        property.name,
        property.address,
        property.city,
        property.state,
        property.zipCode
      );
    }
    
    db.close();
    return properties.length;
  }
}
```

---

## 🔍 **Troubleshooting**

### **Common Administrator Issues**

#### **High Memory Usage**
```bash
# Check PM2 process memory
pm2 monit

# Check for memory leaks
node --inspect /opt/rmr-contracts/server/dist/index.js

# Restart application if memory usage > 1GB
pm2 restart rmr-contracts-api
```

#### **Database Lock Issues**
```bash
# Check for long-running transactions
sqlite3 /opt/rmr-contracts/database/vendor_contracts.db ".timeout 1000"

# Force unlock database (use with caution)
fuser -k /opt/rmr-contracts/database/vendor_contracts.db

# Restart application
pm2 restart rmr-contracts-api
```

#### **SSL Certificate Issues**
```bash
# Check certificate expiration
openssl x509 -in /etc/letsencrypt/live/contracts.yourdomain.com/cert.pem -text -noout | grep "Not After"

# Test SSL configuration
curl -I https://contracts.yourdomain.com

# Renew certificate manually
certbot renew --force-renewal -d contracts.yourdomain.com
```

### **Emergency Procedures**

#### **System Recovery Checklist**
1. **Assess the situation**
   - Check system logs: `/var/log/rmr-contracts/`
   - Verify database integrity
   - Test network connectivity

2. **Stop services safely**
   ```bash
   pm2 stop rmr-contracts-api
   nginx -s stop
   ```

3. **Restore from backup**
   ```bash
   # Restore database
   cp /opt/rmr-contracts/backups/vendor_contracts_latest.db /opt/rmr-contracts/database/vendor_contracts.db
   
   # Restore application files
   tar -xzf /backups/rmr-contracts-latest.tar.gz -C /
   ```

4. **Restart services**
   ```bash
   systemctl start nginx
   pm2 start rmr-contracts-api
   ```

5. **Verify system health**
   ```bash
   curl http://localhost:5000/api/health
   ```

---

## 📞 **Support and Escalation**

### **Support Tiers**
- **Level 1**: Basic user issues, password resets
- **Level 2**: Application configuration, performance issues
- **Level 3**: System architecture, security incidents

### **Emergency Contacts**
- **System Administrator**: admin@yourdomain.com
- **Development Team**: dev-team@yourdomain.com
- **Security Team**: security@yourdomain.com

### **Documentation Updates**
This guide should be updated whenever:
- System configuration changes
- New features are deployed
- Security procedures are modified
- Integration requirements change

---

**🚨 Remember**: Always test changes in a development environment before applying to production. Keep this documentation current and accessible to all administrators.
