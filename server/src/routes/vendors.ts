import express from 'express';
import { Database } from 'sqlite3';
import path from 'path';

const router = express.Router();

// Get database connection
const dbPath = path.join(__dirname, '../../database/vendor_contracts.db');
const db = new Database(dbPath);

// Get all vendors for selection dropdowns
router.get('/', (req, res) => {
  const query = `
    SELECT 
      id, 
      company_name, 
      contact_person,
      email,
      phone,
      address,
      city,
      state,
      zip_code,
      license_number,
      insurance_provider,
      insurance_policy_number,
      insurance_expiration_date,
      tax_id,
      payment_terms,
      preferred_contact_method,
      notes,
      service_categories,
      created_at
    FROM vendors 
    ORDER BY company_name
  `;
  
  db.all(query, (err, rows) => {
    if (err) {
      console.error('Database error:', err);
      res.status(500).json({ error: 'Database error' });
      return;
    }
    res.json(rows);
  });
});

// Create new vendor
router.post('/', (req, res) => {
  const {
    companyName,
    contactPerson,
    email,
    phone,
    address,
    city,
    state,
    zipCode,
    licenseNumber,
    insuranceProvider,
    insurancePolicyNumber,
    insuranceExpirationDate,
    taxId,
    paymentTerms,
    preferredContactMethod,
    notes,
    serviceCategories
  } = req.body;

  // Validation
  if (!companyName) {
    res.status(400).json({ error: 'Company name is required' });
    return;
  }

  const query = `
    INSERT INTO vendors (
      company_name, contact_person, email, phone, address, city, state, zip_code,
      license_number, insurance_provider, insurance_policy_number, insurance_expiration_date,
      tax_id, payment_terms, preferred_contact_method, notes, service_categories
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  const values = [
    companyName,
    contactPerson || '',
    email || '',
    phone || '',
    address || '',
    city || '',
    state || '',
    zipCode || '',
    licenseNumber || '',
    insuranceProvider || '',
    insurancePolicyNumber || '',
    insuranceExpirationDate || null,
    taxId || '',
    paymentTerms || '',
    preferredContactMethod || '',
    notes || '',
    Array.isArray(serviceCategories) ? serviceCategories.join(',') : ''
  ];

  db.run(query, values, function(err) {
    if (err) {
      console.error('Database error:', err);
      res.status(500).json({ error: 'Failed to create vendor' });
      return;
    }
    
    res.status(201).json({
      id: this.lastID,
      message: 'Vendor created successfully'
    });
  });
});

// Update vendor
router.put('/:id', (req, res) => {
  const vendorId = parseInt(req.params.id);
  const {
    companyName,
    contactPerson,
    email,
    phone,
    address,
    city,
    state,
    zipCode,
    licenseNumber,
    insuranceProvider,
    insurancePolicyNumber,
    insuranceExpirationDate,
    taxId,
    paymentTerms,
    preferredContactMethod,
    notes,
    serviceCategories
  } = req.body;

  if (!vendorId || isNaN(vendorId)) {
    res.status(400).json({ error: 'Valid vendor ID is required' });
    return;
  }

  if (!companyName) {
    res.status(400).json({ error: 'Company name is required' });
    return;
  }

  const query = `
    UPDATE vendors SET
      company_name = ?, contact_person = ?, email = ?, phone = ?, address = ?,
      city = ?, state = ?, zip_code = ?, license_number = ?, insurance_provider = ?,
      insurance_policy_number = ?, insurance_expiration_date = ?, tax_id = ?,
      payment_terms = ?, preferred_contact_method = ?, notes = ?, service_categories = ?
    WHERE id = ?
  `;

  const values = [
    companyName,
    contactPerson || '',
    email || '',
    phone || '',
    address || '',
    city || '',
    state || '',
    zipCode || '',
    licenseNumber || '',
    insuranceProvider || '',
    insurancePolicyNumber || '',
    insuranceExpirationDate || null,
    taxId || '',
    paymentTerms || '',
    preferredContactMethod || '',
    notes || '',
    Array.isArray(serviceCategories) ? serviceCategories.join(',') : '',
    vendorId
  ];

  db.run(query, values, function(err) {
    if (err) {
      console.error('Database error:', err);
      res.status(500).json({ error: 'Failed to update vendor' });
      return;
    }
    
    if (this.changes === 0) {
      res.status(404).json({ error: 'Vendor not found' });
      return;
    }
    
    res.json({ message: 'Vendor updated successfully' });
  });
});

// Delete vendor
router.delete('/:id', (req, res) => {
  const vendorId = parseInt(req.params.id);

  if (!vendorId || isNaN(vendorId)) {
    res.status(400).json({ error: 'Valid vendor ID is required' });
    return;
  }

  const query = 'DELETE FROM vendors WHERE id = ?';

  db.run(query, [vendorId], function(err) {
    if (err) {
      console.error('Database error:', err);
      res.status(500).json({ error: 'Failed to delete vendor' });
      return;
    }
    
    if (this.changes === 0) {
      res.status(404).json({ error: 'Vendor not found' });
      return;
    }
    
    res.json({ message: 'Vendor deleted successfully' });
  });
});

export default router;
