import { Database } from 'sqlite3';
import path from 'path';
import fs from 'fs';

const dbPath = path.join(__dirname, '../../database/vendor_contracts.db');

console.log('📍 Database path:', dbPath);

// Create database directory if it doesn't exist
const dbDir = path.dirname(dbPath);
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
  console.log('📁 Created database directory');
}

// Delete existing database
if (fs.existsSync(dbPath)) {
  fs.unlinkSync(dbPath);
  console.log('🗑️ Deleted existing database');
}

// Create new database
const db = new Database(dbPath);

console.log('📊 Creating new database with sample data...');

// Simple schema with just the tables we need for reports
const schema = `
-- Properties table
CREATE TABLE properties (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    property_name VARCHAR(255) NOT NULL,
    address VARCHAR(255) NOT NULL,
    city VARCHAR(100) NOT NULL,
    state VARCHAR(50) NOT NULL,
    zip_code VARCHAR(20) NOT NULL,
    property_type VARCHAR(50) NOT NULL,
    units INTEGER NOT NULL,
    square_footage INTEGER NOT NULL,
    year_built INTEGER NOT NULL,
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    manager_name VARCHAR(255),
    manager_email VARCHAR(255),
    manager_phone VARCHAR(20),
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Vendors table  
CREATE TABLE vendors (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    company_name VARCHAR(255) NOT NULL,
    contact_person VARCHAR(255),
    email VARCHAR(255),
    phone VARCHAR(20),
    address VARCHAR(255),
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
    service_categories TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Contracts table
CREATE TABLE contracts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    vendor_id INTEGER NOT NULL,
    property_id INTEGER NOT NULL,
    contract_number VARCHAR(100) NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    contract_type VARCHAR(50) NOT NULL,
    status VARCHAR(50) NOT NULL DEFAULT 'active',
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    auto_renew BOOLEAN DEFAULT false,
    contract_value DECIMAL(15,2) NOT NULL,
    payment_schedule VARCHAR(50),
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (vendor_id) REFERENCES vendors(id),
    FOREIGN KEY (property_id) REFERENCES properties(id)
);

-- Insert sample vendors (10 vendors)
INSERT INTO vendors (id, company_name, contact_person, email, phone, address, city, state, zip_code, license_number, insurance_provider, insurance_policy_number, insurance_expiration_date, tax_id, payment_terms, preferred_contact_method, notes, service_categories) VALUES
(1, 'ABC Plumbing Services', 'John Smith', 'john@abcplumbing.com', '(555) 123-4567', '123 Pipe Street', 'Los Angeles', 'CA', '90210', 'PL12345', 'State Farm Insurance', 'SF-789456', '2025-12-31', '12-3456789', 'Net 30', 'email', 'Reliable plumbing services with 24/7 emergency support', 'Plumbing'),
(2, 'GreenLawn Landscaping', 'Maria Garcia', 'maria@greenlawn.com', '(555) 234-5678', '456 Garden Ave', 'Phoenix', 'AZ', '85001', 'LS67890', 'Allstate Insurance', 'AS-123789', '2025-11-15', '23-4567890', 'Net 15', 'phone', 'Professional landscaping and maintenance services', 'Landscaping'),
(3, 'Elite HVAC Solutions', 'Robert Johnson', 'robert@elitehvac.com', '(555) 345-6789', '789 Climate Blvd', 'Chicago', 'IL', '60601', 'HV11111', 'Progressive Insurance', 'PR-456123', '2026-01-20', '34-5678901', 'Net 30', 'email', 'Commercial and residential HVAC specialists', 'HVAC'),
(4, 'CleanPro Services', 'Lisa Chen', 'lisa@cleanpro.com', '(555) 456-7890', '321 Sparkle Dr', 'New York', 'NY', '10001', 'CL22222', 'Liberty Mutual', 'LM-789456', '2025-10-10', '45-6789012', 'Net 15', 'email', 'Professional cleaning services for commercial properties', 'Cleaning'),
(5, 'SecureGuard Security', 'David Wilson', 'david@secureguard.com', '(555) 567-8901', '654 Safety Lane', 'Seattle', 'WA', '98101', 'SG33333', 'Geico Insurance', 'GE-321654', '2026-03-05', '56-7890123', 'Net 30', 'phone', '24/7 security services and monitoring', 'Security'),
(6, 'PowerTech Electrical', 'Sarah Davis', 'sarah@powertech.com', '(555) 678-9012', '987 Voltage Way', 'Denver', 'CO', '80201', 'EL44444', 'Farmers Insurance', 'FA-654987', '2025-09-30', '67-8901234', 'Net 30', 'email', 'Licensed electrical contractors and emergency services', 'Electrical'),
(7, 'CritterControl Pest Management', 'Tom Anderson', 'tom@crittercontrol.com', '(555) 789-0123', '159 Bug Blvd', 'Miami', 'FL', '33101', 'PC55555', 'American Family Insurance', 'AF-987321', '2026-02-15', '78-9012345', 'Net 30', 'email', 'Comprehensive pest control and prevention services', 'Pest Control'),
(8, 'TopRoof Solutions', 'Jennifer White', 'jennifer@toproof.com', '(555) 890-1234', '753 Shingle Street', 'Dallas', 'TX', '75201', 'RF66666', 'Nationwide Insurance', 'NW-159753', '2025-08-20', '89-0123456', 'Net 45', 'phone', 'Commercial and residential roofing specialists', 'Roofing'),
(9, 'PaintMasters Pro', 'Carlos Rodriguez', 'carlos@paintmasters.com', '(555) 901-2345', '951 Color Court', 'Atlanta', 'GA', '30301', 'PT77777', 'Travelers Insurance', 'TR-357951', '2026-01-10', '90-1234567', 'Net 30', 'email', 'Interior and exterior painting services', 'Painting'),
(10, 'LegalEagle Law Firm', 'Rebecca Taylor', 'rebecca@legaleagle.com', '(555) 012-3456', '147 Justice Avenue', 'Boston', 'MA', '02101', 'LG88888', 'Chubb Insurance', 'CH-741852', '2026-04-30', '01-2345678', 'Net 15', 'email', 'Real estate and property law specialists', 'Legal');

-- Insert sample properties (15 properties)
INSERT INTO properties (id, property_name, address, city, state, zip_code, property_type, units, square_footage, year_built, latitude, longitude, manager_name, manager_email, manager_phone) VALUES
(1, 'Sunrise Apartments', '1234 Main Street', 'Los Angeles', 'CA', '90210', 'apartment', 120, 85000, 2015, 34.0522, -118.2437, 'Sarah Johnson', 'sarah.johnson@sunriseapts.com', '(555) 123-4567'),
(2, 'Downtown Office Plaza', '5678 Business Ave', 'New York', 'NY', '10001', 'office', 45, 150000, 2008, 40.7128, -74.0060, 'Michael Chen', 'michael.chen@downtownplaza.com', '(555) 234-5678'),
(3, 'Oakwood Condominiums', '9101 Oak Drive', 'Chicago', 'IL', '60601', 'apartment', 75, 95000, 2012, 41.8781, -87.6298, 'Emily Rodriguez', 'emily.rodriguez@oakwoodcondos.com', '(555) 345-6789'),
(4, 'Retail Center West', '2468 Commerce Blvd', 'Phoenix', 'AZ', '85001', 'retail', 25, 180000, 2018, 33.4484, -112.0740, 'David Wilson', 'david.wilson@retailwest.com', '(555) 456-7890'),
(5, 'Garden View Townhomes', '1357 Garden Lane', 'Seattle', 'WA', '98101', 'mixed-use', 60, 72000, 2020, 47.6062, -122.3321, 'Lisa Thompson', 'lisa.thompson@gardenview.com', '(555) 567-8901'),
(6, 'Metro Business Center', '2580 Corporate Drive', 'Denver', 'CO', '80201', 'office', 80, 220000, 2010, 39.7392, -104.9903, 'James Parker', 'james.parker@metrobusiness.com', '(555) 678-9012'),
(7, 'Riverside Luxury Condos', '369 River Road', 'Miami', 'FL', '33101', 'apartment', 200, 180000, 2019, 25.7617, -80.1918, 'Amanda Foster', 'amanda.foster@riverside.com', '(555) 789-0123'),
(8, 'Tech Hub Office Complex', '741 Innovation Way', 'Dallas', 'TX', '75201', 'office', 60, 185000, 2016, 32.7767, -96.7970, 'Robert Kim', 'robert.kim@techhub.com', '(555) 890-1234'),
(9, 'Maple Grove Apartments', '852 Maple Street', 'Atlanta', 'GA', '30301', 'apartment', 150, 125000, 2014, 33.7490, -84.3880, 'Michelle Davis', 'michelle.davis@maplegrove.com', '(555) 901-2345'),
(10, 'Harbor Point Shopping Center', '963 Harbor Boulevard', 'Boston', 'MA', '02101', 'retail', 35, 95000, 2017, 42.3601, -71.0589, 'Kevin Wong', 'kevin.wong@harborpoint.com', '(555) 012-3456'),
(11, 'Sunset Hills Townhomes', '159 Sunset Drive', 'San Diego', 'CA', '92101', 'mixed-use', 85, 110000, 2021, 32.7157, -117.1611, 'Nicole Martinez', 'nicole.martinez@sunsethills.com', '(555) 111-2222'),
(12, 'Central Park Office Tower', '357 Park Avenue', 'Portland', 'OR', '97201', 'office', 90, 275000, 2009, 45.5152, -122.6784, 'Thomas Brown', 'thomas.brown@centralpark.com', '(555) 222-3333'),
(13, 'Lakeside Apartments', '486 Lake View Circle', 'Minneapolis', 'MN', '55401', 'apartment', 180, 140000, 2013, 44.9778, -93.2650, 'Jennifer Lee', 'jennifer.lee@lakeside.com', '(555) 333-4444'),
(14, 'Industrial Park East', '642 Manufacturing Road', 'Detroit', 'MI', '48201', 'industrial', 15, 320000, 2005, 42.3314, -83.0458, 'Mark Johnson', 'mark.johnson@industrialeast.com', '(555) 444-5555'),
(15, 'Village Square Retail', '798 Main Plaza', 'Nashville', 'TN', '37201', 'retail', 40, 85000, 2020, 36.1627, -86.7816, 'Rachel Green', 'rachel.green@villagesquare.com', '(555) 555-6666');

-- Insert sample contracts (25 contracts)
INSERT INTO contracts (vendor_id, property_id, contract_number, title, description, contract_type, status, start_date, end_date, auto_renew, contract_value, payment_schedule) VALUES
(1, 1, 'CON-2024-001', 'Plumbing Maintenance Contract', 'Annual plumbing maintenance and emergency repairs for Sunrise Apartments', 'maintenance', 'active', '2024-01-01', '2024-12-31', true, 12000.00, 'monthly'),
(2, 1, 'CON-2024-002', 'Landscaping Services Contract', 'Monthly landscaping and grounds maintenance for Sunrise Apartments', 'service', 'active', '2024-03-01', '2025-02-28', true, 18000.00, 'monthly'),
(3, 2, 'CON-2024-003', 'HVAC Maintenance Agreement', 'Quarterly HVAC system maintenance for Downtown Office Plaza', 'maintenance', 'active', '2024-02-01', '2025-01-31', true, 24000.00, 'quarterly'),
(4, 3, 'CON-2024-004', 'Cleaning Services Contract', 'Weekly cleaning services for common areas at Oakwood Condominiums', 'service', 'active', '2024-01-15', '2024-12-31', false, 15600.00, 'monthly'),
(5, 2, 'CON-2024-005', 'Security Services Agreement', '24/7 security monitoring for Downtown Office Plaza', 'service', 'active', '2024-04-01', '2025-03-31', true, 36000.00, 'monthly'),
(6, 4, 'CON-2024-006', 'Electrical Maintenance Contract', 'Electrical system maintenance for Retail Center West', 'maintenance', 'active', '2024-01-01', '2024-12-31', true, 8400.00, 'monthly'),
(1, 5, 'CON-2024-007', 'Emergency Plumbing Services', 'On-call emergency plumbing services for Garden View Townhomes', 'service', 'active', '2024-05-01', '2025-04-30', true, 6000.00, 'monthly'),
(3, 3, 'CON-2024-008', 'HVAC Upgrade Project', 'Complete HVAC system upgrade for Oakwood Condominiums', 'project', 'active', '2024-06-01', '2024-08-31', false, 85000.00, 'milestone'),
(2, 4, 'CON-2024-009', 'Seasonal Landscaping Contract', 'Seasonal landscaping services for Retail Center West', 'service', 'active', '2024-04-01', '2024-11-30', false, 9600.00, 'monthly'),
(4, 5, 'CON-2023-010', 'Deep Cleaning Project', 'Annual deep cleaning project for Garden View Townhomes', 'project', 'completed', '2023-11-01', '2023-12-15', false, 12500.00, 'one-time'),
(7, 6, 'CON-2024-011', 'Pest Control Services', 'Monthly pest control and prevention for Metro Business Center', 'service', 'active', '2024-01-01', '2024-12-31', true, 3600.00, 'monthly'),
(8, 7, 'CON-2024-012', 'Roof Inspection and Maintenance', 'Quarterly roof inspection and maintenance for Riverside Luxury Condos', 'maintenance', 'active', '2024-02-01', '2025-01-31', true, 18000.00, 'quarterly'),
(9, 8, 'CON-2024-013', 'Interior Painting Project', 'Interior painting for common areas at Tech Hub Office Complex', 'project', 'active', '2024-07-01', '2024-09-30', false, 45000.00, 'milestone'),
(10, 9, 'CON-2024-014', 'Legal Services Retainer', 'General legal services retainer for Maple Grove Apartments', 'service', 'active', '2024-01-01', '2024-12-31', true, 24000.00, 'monthly'),
(5, 10, 'CON-2024-015', 'Security System Installation', 'Installation of new security systems at Harbor Point Shopping Center', 'project', 'active', '2024-08-01', '2024-10-31', false, 95000.00, 'milestone'),
(6, 11, 'CON-2024-016', 'Electrical Upgrades', 'Electrical system upgrades for Sunset Hills Townhomes', 'project', 'active', '2024-06-15', '2024-09-15', false, 65000.00, 'milestone'),
(3, 12, 'CON-2024-017', 'HVAC Service Agreement', 'Annual HVAC maintenance for Central Park Office Tower', 'maintenance', 'active', '2024-03-01', '2025-02-28', true, 32000.00, 'monthly'),
(4, 13, 'CON-2024-018', 'Cleaning Services - Lakeside', 'Bi-weekly cleaning services for Lakeside Apartments', 'service', 'active', '2024-02-01', '2025-01-31', true, 28800.00, 'monthly'),
(1, 14, 'CON-2024-019', 'Industrial Plumbing Services', 'Specialized plumbing services for Industrial Park East', 'service', 'active', '2024-04-01', '2025-03-31', true, 15000.00, 'monthly'),
(2, 15, 'CON-2024-020', 'Retail Landscaping Services', 'Landscaping and maintenance for Village Square Retail', 'service', 'active', '2024-03-15', '2025-03-14', true, 12000.00, 'monthly'),
(7, 1, 'CON-2024-021', 'Pest Prevention Program', 'Comprehensive pest prevention for Sunrise Apartments', 'service', 'active', '2024-05-01', '2025-04-30', true, 4800.00, 'monthly'),
(8, 2, 'CON-2024-022', 'Roof Maintenance Agreement', 'Annual roof maintenance for Downtown Office Plaza', 'maintenance', 'active', '2024-01-01', '2024-12-31', true, 15000.00, 'quarterly'),
(9, 3, 'CON-2023-023', 'Exterior Painting Project', 'Building exterior painting project for Oakwood Condominiums', 'project', 'completed', '2023-09-01', '2023-11-30', false, 75000.00, 'milestone'),
(10, 4, 'CON-2024-024', 'Property Legal Services', 'Ongoing legal services for Retail Center West', 'service', 'active', '2024-01-01', '2024-12-31', true, 18000.00, 'monthly'),
(5, 5, 'CON-2024-025', 'Security Monitoring Services', 'Continuous security monitoring for Garden View Townhomes', 'service', 'active', '2024-01-01', '2024-12-31', true, 21600.00, 'monthly');
`;

// Execute schema
db.exec(schema, (err) => {
  if (err) {
    console.error('❌ Error executing schema:', err);
  } else {
    console.log('✅ Database initialized successfully with sample data');
  }
  db.close();
  process.exit(err ? 1 : 0);
});
