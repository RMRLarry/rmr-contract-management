import express from 'express';
import { Database } from 'sqlite3';
import path from 'path';

const router = express.Router();

// Get database connection
const dbPath = path.join(__dirname, '../../database/vendor_contracts.db');
const db = new Database(dbPath);

// Get all contracts
router.get('/', (req, res) => {
  const query = `
    SELECT 
      c.*,
      v.company_name as vendor_name,
      p.property_name
    FROM contracts c
    LEFT JOIN vendors v ON c.vendor_id = v.id
    LEFT JOIN properties p ON c.property_id = p.id
    ORDER BY c.created_at DESC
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

// Create new contract
router.post('/', (req, res) => {
  const {
    title,
    description,
    contractType,
    startDate,
    endDate,
    contractValue,
    vendorId,
    propertyId
  } = req.body;

  // Validation
  if (!title || !startDate || !vendorId || !propertyId) {
    res.status(400).json({ error: 'Title, start date, vendor, and property are required' });
    return;
  }

  // Generate contract number
  const contractNumber = `CON-${new Date().getFullYear()}-${Date.now().toString().slice(-6)}`;

  const query = `
    INSERT INTO contracts (
      vendor_id, property_id, contract_number, title, description, 
      contract_type, status, start_date, end_date, contract_value, payment_schedule
    ) VALUES (?, ?, ?, ?, ?, ?, 'active', ?, ?, ?, 'monthly')
  `;

  const values = [
    vendorId,
    propertyId,
    contractNumber,
    title,
    description || '',
    contractType || 'service',
    startDate,
    endDate || null,
    parseFloat(contractValue) || 0
  ];

  db.run(query, values, function(err) {
    if (err) {
      console.error('Database error:', err);
      res.status(500).json({ error: 'Failed to create contract' });
      return;
    }
    
    res.status(201).json({
      id: this.lastID,
      contract_number: contractNumber,
      message: 'Contract created successfully'
    });
  });
});

// Update contract
router.put('/:id', (req, res) => {
  const contractId = parseInt(req.params.id);
  
  if (!contractId || isNaN(contractId)) {
    res.status(400).json({ error: 'Valid contract ID is required' });
    return;
  }

  const {
    title,
    description,
    contractType,
    startDate,
    endDate,
    contractValue,
    vendorId,
    propertyId,
    status
  } = req.body;

  // Validation
  if (!title || !startDate || !vendorId || !propertyId) {
    res.status(400).json({ error: 'Title, start date, vendor, and property are required' });
    return;
  }

  const query = `
    UPDATE contracts SET
      vendor_id = ?, property_id = ?, title = ?, description = ?,
      contract_type = ?, status = ?, start_date = ?, end_date = ?, contract_value = ?
    WHERE id = ?
  `;

  const values = [
    vendorId,
    propertyId,
    title,
    description || '',
    contractType || 'service',
    status || 'active',
    startDate,
    endDate || null,
    parseFloat(contractValue) || 0,
    contractId
  ];

  db.run(query, values, function(err) {
    if (err) {
      console.error('Database error:', err);
      res.status(500).json({ error: 'Failed to update contract' });
      return;
    }
    
    if (this.changes === 0) {
      res.status(404).json({ error: 'Contract not found' });
      return;
    }
    
    res.json({ message: 'Contract updated successfully' });
  });
});

// Delete contract
router.delete('/:id', (req, res) => {
  const contractId = parseInt(req.params.id);

  if (!contractId || isNaN(contractId)) {
    res.status(400).json({ error: 'Valid contract ID is required' });
    return;
  }

  const query = 'DELETE FROM contracts WHERE id = ?';

  db.run(query, [contractId], function(err) {
    if (err) {
      console.error('Database error:', err);
      res.status(500).json({ error: 'Failed to delete contract' });
      return;
    }
    
    if (this.changes === 0) {
      res.status(404).json({ error: 'Contract not found' });
      return;
    }
    
    res.json({ message: 'Contract deleted successfully' });
  });
});

export default router;
