<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

# RMR Contract Management - Vendor Contract Tracking System

This is a property management vendor contract tracking application built with React, Node.js, and SQLite.

## Project Structure
- `/client` - React TypeScript frontend
- `/server` - Node.js TypeScript backend with Express
- `/database` - SQLite database schema and data

## Tech Stack
- **Frontend**: React with TypeScript, CSS3
- **Backend**: Node.js with Express, TypeScript
- **Database**: SQLite3
- **Authentication**: JWT tokens with bcrypt password hashing
- **File Uploads**: Multer middleware
- **Notifications**: Node-cron for scheduled tasks

## Key Features
- Vendor profile management with service categories
- Contract repository with document versioning
- Automated alerts for expirations (contracts, insurance, licenses)
- Performance tracking and incident logging
- Compliance monitoring for licenses and certificates of insurance
- Role-based access control (admin, manager, viewer)
- Reporting dashboards and analytics

## Development Guidelines
- Use TypeScript for all new code
- Follow RESTful API conventions for backend routes
- Implement proper error handling and validation
- Use consistent naming conventions (camelCase for variables, PascalCase for components)
- Add proper TypeScript interfaces for all data structures
- Implement responsive design for mobile compatibility
- Use proper authentication middleware for protected routes
- Follow security best practices for file uploads and data validation

## Database Schema
The application uses a comprehensive SQLite schema with tables for:
- Users and authentication
- Vendors and service categories
- Properties and assignments
- Contracts and documents
- Performance records and compliance tracking
- Notifications and audit logs

## API Endpoints
- `/api/auth` - Authentication (login, register, profile)
- `/api/vendors` - Vendor management
- `/api/contracts` - Contract operations
- `/api/properties` - Property management
- `/api/compliance` - Compliance document tracking
- `/api/performance` - Performance and incident records
- `/api/notifications` - Alert and notification system
- `/api/reports` - Reporting and analytics

## Integration Considerations
The system is designed to potentially integrate with property management software like:
- Yardi Systems
- AppFolio
- Buildium
- RentManager

When implementing new features, consider scalability and data export capabilities for these integrations.
