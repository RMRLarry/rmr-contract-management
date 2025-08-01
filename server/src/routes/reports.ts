import express from 'express';
import { Database } from 'sqlite3';
import path from 'path';

const router = express.Router();

// Get database connection
const dbPath = path.join(__dirname, '../../database/vendor_contracts.db');
const db = new Database(dbPath);

// Get contract overview statistics
router.get('/overview', (req, res) => {
  const query = `
    SELECT 
      COUNT(*) as total_contracts,
      COUNT(CASE WHEN status = 'active' THEN 1 END) as active_contracts,
      SUM(CASE WHEN status = 'active' THEN contract_value ELSE 0 END) as total_value,
      COUNT(CASE WHEN status = 'active' AND date(end_date) <= date('now', '+60 days') THEN 1 END) as expiring_soon
    FROM contracts
  `;

  db.get(query, (err, row) => {
    if (err) {
      console.error('Database error:', err);
      res.status(500).json({ error: 'Database error' });
      return;
    }
    res.json(row);
  });
});

// Get contracts expiring soon
router.get('/expiring', (req, res) => {
  const query = `
    SELECT 
      c.*,
      v.company_name as vendor_name,
      p.property_name
    FROM contracts c
    LEFT JOIN vendors v ON c.vendor_id = v.id
    LEFT JOIN properties p ON c.property_id = p.id
    WHERE c.status = 'active' 
    AND date(c.end_date) <= date('now', '+60 days')
    AND date(c.end_date) >= date('now')
    ORDER BY c.end_date ASC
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

// Get contracts grouped by type
router.get('/by-type', (req, res) => {
  const query = `
    SELECT 
      contract_type,
      COUNT(*) as count,
      SUM(contract_value) as total_value
    FROM contracts 
    WHERE status = 'active'
    GROUP BY contract_type
    ORDER BY count DESC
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

// Get contracts grouped by vendor
router.get('/by-vendor', (req, res) => {
  const query = `
    SELECT 
      v.company_name as vendor_name,
      COUNT(c.id) as count,
      SUM(c.contract_value) as total_value,
      AVG(c.contract_value) as avg_value
    FROM contracts c
    LEFT JOIN vendors v ON c.vendor_id = v.id
    WHERE c.status = 'active'
    GROUP BY c.vendor_id, v.company_name
    ORDER BY total_value DESC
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

// Get contracts grouped by property
router.get('/by-property', (req, res) => {
  const query = `
    SELECT 
      p.property_name,
      COUNT(c.id) as count,
      SUM(c.contract_value) as total_value
    FROM contracts c
    LEFT JOIN properties p ON c.property_id = p.id
    WHERE c.status = 'active'
    GROUP BY c.property_id, p.property_name
    ORDER BY total_value DESC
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

// Get all active contracts with details
router.get('/contracts', (req, res) => {
  const query = `
    SELECT 
      c.*,
      v.company_name as vendor_name,
      p.property_name
    FROM contracts c
    LEFT JOIN vendors v ON c.vendor_id = v.id
    LEFT JOIN properties p ON c.property_id = p.id
    WHERE c.status = 'active'
    ORDER BY c.start_date DESC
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

// Get financial summary
router.get('/financial', (req, res) => {
  const query = `
    SELECT 
      payment_schedule,
      COUNT(*) as count,
      SUM(contract_value) as total_value
    FROM contracts 
    WHERE status = 'active'
    GROUP BY payment_schedule
    ORDER BY total_value DESC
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

export default router;
