import express, { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { getDatabase } from '../utils/database';
import { AuthenticatedRequest } from '../middleware/auth';

const router = express.Router();

// Register new user
router.post('/register', async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password, firstName, lastName, role = 'viewer' } = req.body;

    if (!email || !password || !firstName || !lastName) {
      res.status(400).json({ error: 'All fields are required' });
      return;
    }

    const db = getDatabase();
    
    // Check if user already exists
    db.get('SELECT id FROM users WHERE email = ?', [email], async (err, row) => {
      if (err) {
        res.status(500).json({ error: 'Database error' });
        return;
      }
      
      if (row) {
        res.status(400).json({ error: 'User already exists' });
        return;
      }

      // Hash password
      const saltRounds = 12;
      const passwordHash = await bcrypt.hash(password, saltRounds);

      // Insert new user
      const sql = `
        INSERT INTO users (email, password_hash, first_name, last_name, role)
        VALUES (?, ?, ?, ?, ?)
      `;
      
      db.run(sql, [email, passwordHash, firstName, lastName, role], function(err) {
        if (err) {
          res.status(500).json({ error: 'Failed to create user' });
          return;
        }

        const userId = this.lastID;
        
        // Generate JWT token
        const token = jwt.sign(
          { 
            id: userId, 
            email, 
            role,
            firstName,
            lastName
          },
          process.env.JWT_SECRET || 'your-fallback-secret',
          { expiresIn: '24h' }
        );

        res.status(201).json({
          message: 'User created successfully',
          token,
          user: {
            id: userId,
            email,
            firstName,
            lastName,
            role
          }
        });
      });
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Login user
router.post('/login', async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({ error: 'Email and password are required' });
      return;
    }

    const db = getDatabase();
    
    db.get(
      'SELECT * FROM users WHERE email = ? AND is_active = true',
      [email],
      async (err, user: any) => {
        if (err) {
          res.status(500).json({ error: 'Database error' });
          return;
        }
        
        if (!user) {
          res.status(401).json({ error: 'Invalid credentials' });
          return;
        }

        // Check password
        const isValidPassword = await bcrypt.compare(password, user.password_hash);
        
        if (!isValidPassword) {
          res.status(401).json({ error: 'Invalid credentials' });
          return;
        }

        // Generate JWT token
        const token = jwt.sign(
          { 
            id: user.id, 
            email: user.email, 
            role: user.role,
            firstName: user.first_name,
            lastName: user.last_name
          },
          process.env.JWT_SECRET || 'your-fallback-secret',
          { expiresIn: '24h' }
        );

        res.json({
          message: 'Login successful',
          token,
          user: {
            id: user.id,
            email: user.email,
            firstName: user.first_name,
            lastName: user.last_name,
            role: user.role
          }
        });
      }
    );
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get current user profile
router.get('/profile', (req: AuthenticatedRequest, res: Response): void => {
  if (!req.user) {
    res.status(401).json({ error: 'Not authenticated' });
    return;
  }

  const db = getDatabase();
  
  db.get(
    'SELECT id, email, first_name, last_name, role, created_at FROM users WHERE id = ?',
    [req.user.id],
    (err, user) => {
      if (err) {
        res.status(500).json({ error: 'Database error' });
        return;
      }
      
      if (!user) {
        res.status(404).json({ error: 'User not found' });
        return;
      }

      res.json({ user });
    }
  );
});

export default router;
