import { Database } from 'sqlite3';
import path from 'path';
import fs from 'fs';

const DB_PATH = process.env.DATABASE_PATH || path.join(__dirname, '../../../database/vendor_contracts.db');
const SCHEMA_PATH = path.join(__dirname, '../../../database/schema.sql');

export function initializeDatabase(): Promise<Database> {
  return new Promise((resolve, reject) => {
    // Ensure database directory exists
    const dbDir = path.dirname(DB_PATH);
    if (!fs.existsSync(dbDir)) {
      fs.mkdirSync(dbDir, { recursive: true });
    }

    const db = new Database(DB_PATH, (err) => {
      if (err) {
        console.error('Error opening database:', err);
        reject(err);
        return;
      }

      console.log('Connected to SQLite database');
      
      // Check if database is already initialized
      db.get("SELECT name FROM sqlite_master WHERE type='table' AND name='users'", (err, row) => {
        if (err) {
          reject(err);
          return;
        }

        if (!row) {
          // Database not initialized, run schema
          console.log('Initializing database schema...');
          const schema = fs.readFileSync(SCHEMA_PATH, 'utf8');
          
          db.exec(schema, (err) => {
            if (err) {
              console.error('Error initializing database schema:', err);
              reject(err);
              return;
            }
            
            console.log('Database schema initialized successfully');
            resolve(db);
          });
        } else {
          console.log('Database already initialized');
          resolve(db);
        }
      });
    });
  });
}

export function getDatabase(): Database {
  return new Database(DB_PATH);
}

export function closeDatabase(db: Database): Promise<void> {
  return new Promise((resolve, reject) => {
    db.close((err) => {
      if (err) {
        reject(err);
        return;
      }
      console.log('Database connection closed');
      resolve();
    });
  });
}
