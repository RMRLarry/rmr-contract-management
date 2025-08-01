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

-- Insert sample users
INSERT INTO users (username, email, password_hash, first_name, last_name, role, is_active) VALUES
('admin', 'admin@rmrcontractmgmt.com', '$2b$10$dummy.hash.for.admin.user', 'System', 'Administrator', 'admin', true),
('jdoe', 'john.doe@rmrcontractmgmt.com', '$2b$10$dummy.hash.for.john.doe', 'John', 'Doe', 'manager', true),
('msmith', 'mary.smith@rmrcontractmgmt.com', '$2b$10$dummy.hash.for.mary.smith', 'Mary', 'Smith', 'viewer', true);

-- Insert sample vendors
INSERT INTO vendors (company_name, contact_person, email, phone, address, city, state, zip_code, 
                    license_number, tax_id, insurance_provider, insurance_policy_number, insurance_expiration_date,
                    payment_terms, preferred_contact_method, is_active, created_by) VALUES
('ABC Plumbing Services', 'John Smith', 'john@abcplumbing.com', '(555) 123-4567', '123 Main St', 'Anytown', 'CA', '12345',
 'PL-12345', '12-3456789', 'State Farm', 'SF-789456', '2025-12-31', 'net-30', 'email', true, 1),
 
('GreenLawn Landscaping', 'Maria Garcia', 'maria@greenlawn.com', '(555) 987-6543', '456 Oak Ave', 'Anytown', 'CA', '12345',
 'LS-67890', '98-7654321', 'Allstate', 'AS-123789', '2025-06-30', 'net-15', 'phone', true, 1),
 
('Elite HVAC Solutions', 'Robert Johnson', 'rob@elitehvac.com', '(555) 456-7890', '789 Pine Rd', 'Anytown', 'CA', '12345',
 'HV-34567', '45-6789012', 'Progressive', 'PG-456123', '2025-03-15', 'net-30', 'email', true, 1),
 
('CleanPro Services', 'Lisa Wilson', 'lisa@cleanpro.com', '(555) 321-9876', '321 Elm St', 'Anytown', 'CA', '12345',
 'CL-98765', '78-9012345', 'Farmers', 'FM-789012', '2025-09-30', 'net-15', 'email', true, 1),
 
('SecureGuard Security', 'David Brown', 'david@secureguard.com', '(555) 654-3210', '654 Maple Dr', 'Anytown', 'CA', '12345',
 'SG-54321', '34-5678901', 'Liberty Mutual', 'LM-345678', '2025-11-15', 'net-30', 'phone', true, 1),
 
('PowerTech Electrical', 'Jennifer Lee', 'jen@powertech.com', '(555) 789-0123', '987 Cedar Ln', 'Anytown', 'CA', '12345',
 'EL-87654', '56-7890123', 'Nationwide', 'NW-567890', '2025-08-20', 'net-30', 'email', true, 1);

-- Insert sample properties  
INSERT INTO properties (name, address, city, state, zip_code, property_type, units_count, 
                       square_footage, year_built, managed_by, is_active) VALUES
('Sunrise Apartments', '100 Sunrise Blvd', 'Anytown', 'CA', '12345', 'residential', 24, 18000, 2015, 1, true),
('Downtown Office Plaza', '200 Business St', 'Anytown', 'CA', '12345', 'commercial', 8, 25000, 2018, 1, true),
('Oakwood Condominiums', '300 Oak Street', 'Anytown', 'CA', '12345', 'residential', 36, 28000, 2020, 2, true),
('Retail Center West', '400 Shopping Way', 'Anytown', 'CA', '12345', 'commercial', 12, 15000, 2012, 2, true),
('Garden View Townhomes', '500 Garden Ave', 'Anytown', 'CA', '12345', 'residential', 18, 22000, 2019, 1, true);

-- Insert sample contracts
INSERT INTO contracts (vendor_id, property_id, contract_number, title, description, contract_type, status,
                      start_date, end_date, auto_renew, renewal_notice_days, contract_value, payment_schedule,
                      terms_and_conditions, created_by, approved_by, approved_at) VALUES

(1, 1, 'CON-2024-001', 'Plumbing Maintenance Contract', 'Annual plumbing maintenance and emergency repairs for Sunrise Apartments', 
 'maintenance', 'active', '2024-01-01', '2024-12-31', true, 30, 12000.00, 'monthly',
 'Standard plumbing maintenance terms with 24/7 emergency response', 1, 2, '2023-12-15 10:30:00'),

(2, 1, 'CON-2024-002', 'Landscaping Services Contract', 'Monthly landscaping and grounds maintenance for Sunrise Apartments',
 'service', 'active', '2024-03-01', '2025-02-28', true, 60, 18000.00, 'monthly',
 'Complete landscaping services including mowing, trimming, and seasonal cleanup', 1, 2, '2024-02-20 14:15:00'),

(3, 2, 'CON-2024-003', 'HVAC Maintenance Agreement', 'Quarterly HVAC system maintenance for Downtown Office Plaza',
 'maintenance', 'active', '2024-02-01', '2025-01-31', true, 45, 24000.00, 'quarterly',
 'Preventive maintenance and priority service for all HVAC systems', 1, 2, '2024-01-25 09:45:00'),

(4, 3, 'CON-2024-004', 'Cleaning Services Contract', 'Weekly cleaning services for Oakwood Condominiums common areas',
 'service', 'active', '2024-01-15', '2024-12-31', false, 30, 15600.00, 'monthly',
 'Professional cleaning of all common areas including lobbies, hallways, and amenities', 2, 2, '2024-01-10 11:20:00'),

(5, 2, 'CON-2024-005', 'Security Services Agreement', '24/7 security monitoring for Downtown Office Plaza',
 'service', 'active', '2024-04-01', '2025-03-31', true, 90, 36000.00, 'monthly',
 'Round-the-clock security monitoring with patrol services', 1, 2, '2024-03-20 16:30:00'),

(6, 4, 'CON-2024-006', 'Electrical Maintenance Contract', 'Electrical system maintenance for Retail Center West',
 'maintenance', 'active', '2024-01-01', '2024-12-31', true, 30, 8400.00, 'monthly',
 'Regular electrical system inspections and maintenance', 2, 2, '2023-12-28 13:45:00'),

(1, 5, 'CON-2024-007', 'Emergency Plumbing Services', 'On-call emergency plumbing services for Garden View Townhomes',
 'service', 'active', '2024-05-01', '2025-04-30', true, 60, 6000.00, 'monthly',
 'Emergency plumbing response within 2 hours', 1, 2, '2024-04-25 08:15:00'),

(3, 3, 'CON-2024-008', 'HVAC Upgrade Project', 'HVAC system upgrade for Oakwood Condominiums',
 'project', 'active', '2024-06-01', '2024-08-31', false, 0, 85000.00, 'milestone',
 'Complete HVAC system upgrade with new energy-efficient units', 1, 2, '2024-05-20 10:00:00'),

(2, 4, 'CON-2024-009', 'Seasonal Landscaping Contract', 'Seasonal landscaping services for Retail Center West',
 'service', 'active', '2024-04-01', '2024-11-30', false, 30, 9600.00, 'monthly',
 'Seasonal planting, maintenance, and holiday decorations', 2, 2, '2024-03-25 15:20:00'),

(4, 5, 'CON-2023-010', 'Deep Cleaning Project', 'Annual deep cleaning project for Garden View Townhomes',
 'project', 'completed', '2023-11-01', '2023-12-15', false, 0, 12500.00, 'one-time',
 'Comprehensive deep cleaning of all common areas and amenities', 1, 2, '2023-10-20 12:30:00');
