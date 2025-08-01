import express from 'express';
import { Database } from 'sqlite3';
import path from 'path';

const router = express.Router();

// Get database connection
const dbPath = path.join(__dirname, '../../database/vendor_contracts.db');
const db = new Database(dbPath);

// Get all properties with full details
router.get('/', (req, res) => {
  const query = `SELECT 
    id, property_name, address, city, state, zip_code, 
    property_type, units, square_footage, year_built, 
    latitude, longitude, manager_name, manager_email, manager_phone,
    created_at
    FROM properties ORDER BY property_name`;
  
  db.all(query, (err, rows) => {
    if (err) {
      console.error('Database error:', err);
      res.status(500).json({ error: 'Database error' });
      return;
    }
    res.json(rows);
  });
});

// Create new property
router.post('/', (req, res) => {
  const {
    property_name,
    address,
    city,
    state,
    zip_code,
    property_type,
    units,
    square_footage,
    year_built,
    latitude,
    longitude,
    manager_name,
    manager_email,
    manager_phone
  } = req.body;

  // Validation
  if (!property_name || !address || !city || !state || !zip_code) {
    res.status(400).json({ error: 'Property name, address, city, state, and zip code are required' });
    return;
  }

  const query = `
    INSERT INTO properties (
      property_name, address, city, state, zip_code, property_type,
      units, square_footage, year_built, latitude, longitude,
      manager_name, manager_email, manager_phone
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  const values = [
    property_name,
    address,
    city,
    state,
    zip_code,
    property_type || 'apartment',
    parseInt(units) || 1,
    parseFloat(square_footage) || 0,
    parseInt(year_built) || new Date().getFullYear(),
    parseFloat(latitude) || null,
    parseFloat(longitude) || null,
    manager_name || '',
    manager_email || '',
    manager_phone || ''
  ];

  db.run(query, values, function(err) {
    if (err) {
      console.error('Database error:', err);
      res.status(500).json({ error: 'Failed to create property' });
      return;
    }
    
    res.status(201).json({
      id: this.lastID,
      message: 'Property created successfully'
    });
  });
});

// Update property
router.put('/:id', (req, res) => {
  const propertyId = parseInt(req.params.id);
  
  if (!propertyId || isNaN(propertyId)) {
    res.status(400).json({ error: 'Valid property ID is required' });
    return;
  }

  const {
    property_name,
    address,
    city,
    state,
    zip_code,
    property_type,
    units,
    square_footage,
    year_built,
    latitude,
    longitude,
    manager_name,
    manager_email,
    manager_phone
  } = req.body;

  // Validation
  if (!property_name || !address || !city || !state || !zip_code) {
    res.status(400).json({ error: 'Property name, address, city, state, and zip code are required' });
    return;
  }

  const query = `
    UPDATE properties SET
      property_name = ?, address = ?, city = ?, state = ?, zip_code = ?,
      property_type = ?, units = ?, square_footage = ?, year_built = ?,
      latitude = ?, longitude = ?, manager_name = ?, manager_email = ?, manager_phone = ?
    WHERE id = ?
  `;

  const values = [
    property_name,
    address,
    city,
    state,
    zip_code,
    property_type || 'apartment',
    parseInt(units) || 1,
    parseFloat(square_footage) || 0,
    parseInt(year_built) || new Date().getFullYear(),
    parseFloat(latitude) || null,
    parseFloat(longitude) || null,
    manager_name || '',
    manager_email || '',
    manager_phone || '',
    propertyId
  ];

  db.run(query, values, function(err) {
    if (err) {
      console.error('Database error:', err);
      res.status(500).json({ error: 'Failed to update property' });
      return;
    }
    
    if (this.changes === 0) {
      res.status(404).json({ error: 'Property not found' });
      return;
    }
    
    res.json({ message: 'Property updated successfully' });
  });
});

// Delete property
router.delete('/:id', (req, res) => {
  const propertyId = parseInt(req.params.id);

  if (!propertyId || isNaN(propertyId)) {
    res.status(400).json({ error: 'Valid property ID is required' });
    return;
  }

  const query = 'DELETE FROM properties WHERE id = ?';

  db.run(query, [propertyId], function(err) {
    if (err) {
      console.error('Database error:', err);
      res.status(500).json({ error: 'Failed to delete property' });
      return;
    }
    
    if (this.changes === 0) {
      res.status(404).json({ error: 'Property not found' });
      return;
    }
    
    res.json({ message: 'Property deleted successfully' });
  });
});

export default router;
