import { Database } from 'sqlite3';
import path from 'path';
import fs from 'fs';

const dbPath = path.join(__dirname, '../../database/vendor_contracts.db');
const schemaPath = path.join(__dirname, '../../../database/schema.sql');

console.log('📍 Database path:', dbPath);
console.log('📍 Schema path:', schemaPath);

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

// Read schema file
const schema = fs.readFileSync(schemaPath, 'utf8');

console.log('📄 Read schema file successfully');

// Execute schema as a single script
db.exec(schema, (err) => {
  if (err) {
    console.error('❌ Error executing schema:', err);
  } else {
    console.log('✅ Database initialized successfully with sample data');
  }
  db.close();
  process.exit(err ? 1 : 0);
});
