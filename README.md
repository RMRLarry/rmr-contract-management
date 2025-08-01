# RMR Contract Management - Vendor Contract Tracking System

A comprehensive property management application designed to streamline vendor contract tracking, compliance monitoring, and performance management for property management companies.

## 🏢 Overview

RMR Contract Management centralizes vendor profiles, contracts, and compliance documents while automating reminders for expirations and renewals. Built specifically for property management companies to efficiently manage their vendor relationships and ensure compliance.

## ✨ Key Features

### 📋 Vendor Management
- **Comprehensive Vendor Profiles**: Store detailed vendor information including contact details, service categories, and assigned properties
- **Service Category Classification**: Organize vendors by HVAC, Plumbing, Electrical, Landscaping, Security, and more
- **Performance Rating System**: Track vendor performance with rating and review capabilities

### 📄 Contract Repository
- **Document Management**: Centralized storage for contracts with metadata and versioning
- **Contract Lifecycle Tracking**: Monitor contract status from creation to expiration
- **Automated Renewals**: Configure auto-renewal settings with customizable notice periods
- **Version Control**: Maintain historical versions of contract documents

### 🔔 Automated Alerts & Notifications
- **Contract Expiration Reminders**: Automated alerts for upcoming contract expirations
- **Insurance Expiration Tracking**: Monitor vendor insurance policy expiration dates
- **License & Certificate Monitoring**: Track professional licenses and certifications
- **Customizable Reminder Periods**: Set custom notification timeframes for different document types

### 📊 Performance Tracking
- **Incident Logging**: Record and track vendor performance issues
- **Performance Reviews**: Structured vendor evaluation system
- **Resolution Tracking**: Monitor issue resolution status and timelines
- **Performance Analytics**: Generate reports on vendor performance trends

### 🛡️ Compliance Monitoring
- **License Tracking**: Monitor professional licenses and permits
- **Certificate of Insurance (COI) Management**: Track insurance certificates and coverage
- **Compliance Dashboard**: Visual overview of vendor compliance status
- **Document Expiration Alerts**: Automated notifications for expiring compliance documents

### 👥 Role-Based Access Control
- **Multi-level Security**: Admin, Manager, and Viewer access levels
- **Permission Management**: Granular control over feature access
- **Audit Trail**: Complete logging of user actions and changes

### 📈 Reporting & Analytics
- **Dashboard Overview**: Real-time statistics and key performance indicators
- **Custom Reports**: Generate detailed reports on contracts, vendors, and compliance
- **Export Capabilities**: Export data for external analysis or integration
- **Performance Metrics**: Track vendor performance and contract value analytics

## 🏗️ Architecture

### Frontend (React + TypeScript)
- **Modern React Application**: Built with Create React App and TypeScript
- **Responsive Design**: Mobile-friendly interface for field access
- **Component-Based Architecture**: Reusable UI components for consistent experience
- **State Management**: Efficient state handling for real-time updates

### Backend (Node.js + Express)
- **RESTful API**: Well-structured API endpoints for all functionality
- **TypeScript**: Type-safe backend development
- **Middleware Security**: Helmet, CORS, and authentication middleware
- **File Upload Handling**: Secure document upload and storage

### Database (SQLite)
- **Relational Database Design**: Normalized schema for data integrity
- **Performance Optimized**: Indexed queries for fast data retrieval
- **Backup & Recovery**: Simple database backup and migration capabilities
- **Audit Trail**: Complete change tracking and historical data

## 🚀 Getting Started

### Prerequisites
- Node.js 16.x or higher
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ContractPOC
   ```

2. **Install all dependencies**
   ```bash
   npm run install:all
   ```

3. **Configure environment variables**
   ```bash
   # Copy the example environment file
   cp server/.env.example server/.env
   
   # Edit the .env file with your configuration
   ```

4. **Start the development servers**
   ```bash
   npm run dev
   ```

This will start both the React frontend (http://localhost:3000) and Node.js backend (http://localhost:5000) simultaneously.

### Development Commands

```bash
# Start both client and server in development mode
npm run dev

# Start only the server
npm run server:dev

# Start only the client
npm run client:dev

# Build for production
npm run server:build
npm run client:build

# Install dependencies for all packages
npm run install:all
```

## 📁 Project Structure

```
ContractPOC/
├── client/                 # React frontend application
│   ├── src/
│   │   ├── components/     # Reusable React components
│   │   ├── pages/         # Page components
│   │   ├── hooks/         # Custom React hooks
│   │   ├── utils/         # Utility functions
│   │   └── types/         # TypeScript type definitions
│   └── public/            # Static assets
├── server/                # Node.js backend application
│   ├── src/
│   │   ├── routes/        # API route handlers
│   │   ├── middleware/    # Express middleware
│   │   ├── utils/         # Utility functions
│   │   └── types/         # TypeScript interfaces
│   └── uploads/           # File upload storage
├── database/              # Database schema and migrations
│   └── schema.sql         # Complete database schema
└── .github/               # GitHub configuration
    └── copilot-instructions.md
```

## 🔧 Configuration

### Environment Variables

#### Server Configuration (.env)
```env
PORT=5000
NODE_ENV=development
DATABASE_PATH=./database/vendor_contracts.db
JWT_SECRET=your-super-secret-jwt-key
FRONTEND_URL=http://localhost:3000
MAX_FILE_SIZE=10485760
UPLOAD_PATH=./uploads
```

### Database Setup

The application automatically initializes the SQLite database on first run using the schema in `/database/schema.sql`. The database includes:

- User management and authentication
- Vendor profiles and service categories
- Property assignments
- Contract management with versioning
- Performance tracking and incident logging
- Compliance document storage
- Notification and alert system
- Audit trail and system settings

## 🔌 API Integration

### Property Management Software Integration

RMR Contract Management is designed with integration capabilities for popular property management platforms:

#### Yardi Systems
- Vendor data synchronization
- Property portfolio import
- Financial reporting integration

#### AppFolio
- Tenant and property data integration
- Maintenance request workflow
- Accounting system sync

#### Buildium
- Property and unit management sync
- Tenant communication integration
- Financial reporting

#### RentManager
- Comprehensive property data sync
- Vendor payment processing
- Tenant management integration

### Integration Architecture
- **RESTful API**: All functionality accessible via API endpoints
- **Data Export**: CSV, JSON, and XML export capabilities
- **Webhook Support**: Real-time notifications for external systems
- **Authentication**: Secure API access with token-based authentication

## 🛠️ Development Priorities

### Phase 1: Core Functionality ✅
- [x] Basic vendor management
- [x] Contract storage and tracking
- [x] User authentication and roles
- [x] Database schema implementation
- [x] Dashboard interface

### Phase 2: Advanced Features 🚧
- [ ] Document upload and management
- [ ] Automated notification system
- [ ] Performance tracking interface
- [ ] Compliance monitoring dashboard
- [ ] Advanced reporting features

### Phase 3: Integrations 📋
- [ ] Yardi integration module
- [ ] AppFolio connector
- [ ] Email notification system
- [ ] Mobile application
- [ ] Advanced analytics and BI

### Phase 4: Enterprise Features 📋
- [ ] Multi-tenant architecture
- [ ] Advanced workflow automation
- [ ] Custom field management
- [ ] API rate limiting and quotas
- [ ] Enterprise security features

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the ISC License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue in the GitHub repository
- Check the documentation in `/docs`
- Review the API documentation at `/api/docs` (when server is running)

## 🏆 Acknowledgments

- Built with modern web technologies and best practices
- Designed specifically for property management industry needs
- Inspired by the need for streamlined vendor relationship management
