-- Vendor Contract Tracking Database Schema

-- Users table for authentication and role management
CREATE TABLE users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    role VARCHAR(50) NOT NULL DEFAULT 'viewer', -- admin, manager, viewer
    is_active BOOLEAN DEFAULT true,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Properties table
CREATE TABLE properties (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name VARCHAR(255) NOT NULL,
    address VARCHAR(500) NOT NULL,
    city VARCHAR(100) NOT NULL,
    state VARCHAR(50) NOT NULL,
    zip_code VARCHAR(20) NOT NULL,
    property_type VARCHAR(100), -- residential, commercial, mixed-use
    units_count INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Service categories for vendor classification
CREATE TABLE service_categories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name VARCHAR(255) NOT NULL UNIQUE,
    description TEXT,
    is_active BOOLEAN DEFAULT true,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Vendors table
CREATE TABLE vendors (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    company_name VARCHAR(255) NOT NULL,
    contact_person VARCHAR(255),
    email VARCHAR(255),
    phone VARCHAR(50),
    address VARCHAR(500),
    city VARCHAR(100),
    state VARCHAR(50),
    zip_code VARCHAR(20),
    license_number VARCHAR(100),
    insurance_provider VARCHAR(255),
    insurance_policy_number VARCHAR(100),
    insurance_expiration_date DATE,
    tax_id VARCHAR(50),
    payment_terms VARCHAR(100),
    preferred_contact_method VARCHAR(50),
    notes TEXT,
    rating DECIMAL(3,2) DEFAULT 0.00,
    is_active BOOLEAN DEFAULT true,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Junction table for vendor service categories
CREATE TABLE vendor_service_categories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    vendor_id INTEGER NOT NULL,
    service_category_id INTEGER NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (vendor_id) REFERENCES vendors(id) ON DELETE CASCADE,
    FOREIGN KEY (service_category_id) REFERENCES service_categories(id) ON DELETE CASCADE,
    UNIQUE(vendor_id, service_category_id)
);

-- Junction table for vendor assigned properties
CREATE TABLE vendor_properties (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    vendor_id INTEGER NOT NULL,
    property_id INTEGER NOT NULL,
    assigned_date DATE DEFAULT CURRENT_DATE,
    is_active BOOLEAN DEFAULT true,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (vendor_id) REFERENCES vendors(id) ON DELETE CASCADE,
    FOREIGN KEY (property_id) REFERENCES properties(id) ON DELETE CASCADE,
    UNIQUE(vendor_id, property_id)
);

-- Contracts table
CREATE TABLE contracts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    vendor_id INTEGER NOT NULL,
    property_id INTEGER,
    contract_number VARCHAR(100) UNIQUE,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    contract_type VARCHAR(100), -- service, maintenance, supply, etc.
    status VARCHAR(50) DEFAULT 'active', -- active, expired, terminated, pending
    start_date DATE NOT NULL,
    end_date DATE,
    auto_renew BOOLEAN DEFAULT false,
    renewal_notice_days INTEGER DEFAULT 30,
    contract_value DECIMAL(12,2),
    payment_schedule VARCHAR(100), -- monthly, quarterly, annually, one-time
    terms_and_conditions TEXT,
    special_clauses TEXT,
    version INTEGER DEFAULT 1,
    parent_contract_id INTEGER, -- for contract versioning
    created_by INTEGER NOT NULL,
    approved_by INTEGER,
    approved_at DATETIME,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (vendor_id) REFERENCES vendors(id) ON DELETE CASCADE,
    FOREIGN KEY (property_id) REFERENCES properties(id),
    FOREIGN KEY (created_by) REFERENCES users(id),
    FOREIGN KEY (approved_by) REFERENCES users(id),
    FOREIGN KEY (parent_contract_id) REFERENCES contracts(id)
);

-- Contract documents storage
CREATE TABLE contract_documents (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    contract_id INTEGER NOT NULL,
    document_name VARCHAR(255) NOT NULL,
    document_type VARCHAR(100), -- contract, amendment, invoice, certificate
    file_path VARCHAR(500) NOT NULL,
    file_size INTEGER,
    mime_type VARCHAR(100),
    uploaded_by INTEGER NOT NULL,
    upload_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    is_active BOOLEAN DEFAULT true,
    FOREIGN KEY (contract_id) REFERENCES contracts(id) ON DELETE CASCADE,
    FOREIGN KEY (uploaded_by) REFERENCES users(id)
);

-- Performance tracking and incident logging
CREATE TABLE performance_records (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    vendor_id INTEGER NOT NULL,
    contract_id INTEGER,
    property_id INTEGER,
    record_type VARCHAR(50) NOT NULL, -- incident, performance_review, complaint, compliment
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    severity VARCHAR(50), -- low, medium, high, critical
    status VARCHAR(50) DEFAULT 'open', -- open, in_progress, resolved, closed
    reported_by INTEGER NOT NULL,
    assigned_to INTEGER,
    resolution TEXT,
    resolved_at DATETIME,
    due_date DATE,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (vendor_id) REFERENCES vendors(id) ON DELETE CASCADE,
    FOREIGN KEY (contract_id) REFERENCES contracts(id),
    FOREIGN KEY (property_id) REFERENCES properties(id),
    FOREIGN KEY (reported_by) REFERENCES users(id),
    FOREIGN KEY (assigned_to) REFERENCES users(id)
);

-- Compliance documents (licenses, certificates, insurance)
CREATE TABLE compliance_documents (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    vendor_id INTEGER NOT NULL,
    document_type VARCHAR(100) NOT NULL, -- license, certificate, insurance, permit
    document_name VARCHAR(255) NOT NULL,
    issuing_authority VARCHAR(255),
    document_number VARCHAR(100),
    issue_date DATE,
    expiration_date DATE,
    file_path VARCHAR(500),
    status VARCHAR(50) DEFAULT 'active', -- active, expired, pending_renewal
    reminder_days INTEGER DEFAULT 30,
    uploaded_by INTEGER NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (vendor_id) REFERENCES vendors(id) ON DELETE CASCADE,
    FOREIGN KEY (uploaded_by) REFERENCES users(id)
);

-- Notifications/Alerts system
CREATE TABLE notifications (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    type VARCHAR(100) NOT NULL, -- contract_expiring, insurance_expiring, document_missing, performance_issue
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    entity_type VARCHAR(50), -- contract, vendor, document, performance
    entity_id INTEGER,
    priority VARCHAR(50) DEFAULT 'medium', -- low, medium, high, urgent
    is_read BOOLEAN DEFAULT false,
    action_required BOOLEAN DEFAULT false,
    action_url VARCHAR(500),
    expires_at DATETIME,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- System settings and configuration
CREATE TABLE system_settings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    setting_key VARCHAR(100) UNIQUE NOT NULL,
    setting_value TEXT,
    description TEXT,
    updated_by INTEGER,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (updated_by) REFERENCES users(id)
);

-- Audit trail for important changes
CREATE TABLE audit_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    table_name VARCHAR(100) NOT NULL,
    record_id INTEGER NOT NULL,
    action VARCHAR(50) NOT NULL, -- create, update, delete
    old_values TEXT, -- JSON
    new_values TEXT, -- JSON
    ip_address VARCHAR(45),
    user_agent TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Create indexes for better performance
CREATE INDEX idx_vendors_company_name ON vendors(company_name);
CREATE INDEX idx_vendors_email ON vendors(email);
CREATE INDEX idx_contracts_vendor_id ON contracts(vendor_id);
CREATE INDEX idx_contracts_status ON contracts(status);
CREATE INDEX idx_contracts_end_date ON contracts(end_date);
CREATE INDEX idx_performance_records_vendor_id ON performance_records(vendor_id);
CREATE INDEX idx_compliance_documents_vendor_id ON compliance_documents(vendor_id);
CREATE INDEX idx_compliance_documents_expiration_date ON compliance_documents(expiration_date);
CREATE INDEX idx_notifications_user_id ON notifications(user_id);
CREATE INDEX idx_notifications_is_read ON notifications(is_read);

-- Insert default service categories
INSERT INTO service_categories (name, description) VALUES
('HVAC', 'Heating, Ventilation, and Air Conditioning'),
('Plumbing', 'Plumbing services and repairs'),
('Electrical', 'Electrical installation and maintenance'),
('Landscaping', 'Grounds maintenance and landscaping'),
('Cleaning', 'Janitorial and cleaning services'),
('Security', 'Security services and systems'),
('Pest Control', 'Pest management and extermination'),
('Roofing', 'Roofing installation and repairs'),
('Painting', 'Interior and exterior painting'),
('General Maintenance', 'General property maintenance and repairs'),
('Snow Removal', 'Snow and ice removal services'),
('Legal', 'Legal services and consultation'),
('Insurance', 'Insurance services and claims'),
('Accounting', 'Accounting and financial services'),
('Property Management Software', 'Software and technology services');

-- Insert default system settings
INSERT INTO system_settings (setting_key, setting_value, description) VALUES
('contract_expiration_reminder_days', '30', 'Days before contract expiration to send reminders'),
('insurance_expiration_reminder_days', '45', 'Days before insurance expiration to send reminders'),
('license_expiration_reminder_days', '60', 'Days before license expiration to send reminders'),
('max_file_upload_size', '10485760', 'Maximum file upload size in bytes (10MB)'),
('allowed_file_types', 'pdf,doc,docx,xls,xlsx,jpg,jpeg,png,gif', 'Allowed file types for uploads'),
('email_notifications_enabled', 'true', 'Enable email notifications'),
('default_contract_renewal_notice', '30', 'Default number of days for contract renewal notice');
