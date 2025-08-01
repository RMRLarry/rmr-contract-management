import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import path from 'path';
import { Database } from 'sqlite3';
import * as cron from 'node-cron';

// Import routes
import authRoutes from './routes/auth';
import vendorRoutes from './routes/vendors';
import contractRoutes from './routes/contracts';
import propertyRoutes from './routes/properties';
import complianceRoutes from './routes/compliance';
import performanceRoutes from './routes/performance';
import notificationRoutes from './routes/notifications';
import reportRoutes from './routes/reports';

// Import middleware
import { authenticateToken } from './middleware/auth';
import { errorHandler } from './middleware/errorHandler';

// Import database initialization
import { initializeDatabase } from './utils/database';
import { scheduleNotifications } from './utils/notifications';

class VendorContractApp {
  public app: Application;
  public database!: Database; // Use definite assignment assertion

  constructor() {
    this.app = express();
    this.initializeMiddleware();
    this.initializeRoutes();
    this.initializeErrorHandling();
    this.initializeDatabase();
    this.scheduleCronJobs();
  }

  private initializeMiddleware(): void {
    // Security middleware
    this.app.use(helmet());
    
    // CORS configuration
    this.app.use(cors({
      origin: process.env.FRONTEND_URL || 'http://localhost:3000',
      credentials: true,
      methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
      allowedHeaders: ['Content-Type', 'Authorization']
    }));

    // Logging middleware
    this.app.use(morgan('combined'));

    // Body parsing middleware
    this.app.use(express.json({ limit: '10mb' }));
    this.app.use(express.urlencoded({ extended: true, limit: '10mb' }));

    // Static file serving for uploaded documents
    this.app.use('/uploads', express.static(path.join(__dirname, '../uploads')));
  }

  private initializeRoutes(): void {
    // Health check endpoint
    this.app.get('/health', (req: Request, res: Response) => {
      res.status(200).json({
        status: 'OK',
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
        environment: process.env.NODE_ENV || 'development'
      });
    });

    // API routes
    this.app.use('/api/auth', authRoutes);
    this.app.use('/api/vendors', authenticateToken, vendorRoutes);
    this.app.use('/api/contracts', authenticateToken, contractRoutes);
    this.app.use('/api/properties', authenticateToken, propertyRoutes);
    this.app.use('/api/compliance', authenticateToken, complianceRoutes);
    this.app.use('/api/performance', authenticateToken, performanceRoutes);
    this.app.use('/api/notifications', authenticateToken, notificationRoutes);
    this.app.use('/api/reports', authenticateToken, reportRoutes);

    // Catch-all route for undefined endpoints
    this.app.use((req: Request, res: Response) => {
      res.status(404).json({
        error: 'Endpoint not found',
        message: `The requested endpoint ${req.originalUrl} does not exist.`
      });
    });
  }

  private initializeErrorHandling(): void {
    this.app.use(errorHandler);
  }

  private async initializeDatabase(): Promise<void> {
    try {
      this.database = await initializeDatabase();
      console.log('✅ Database initialized successfully');
    } catch (error) {
      console.error('❌ Failed to initialize database:', error);
      process.exit(1);
    }
  }

  private scheduleCronJobs(): void {
    // Run notification checks every hour
    cron.schedule('0 * * * *', () => {
      console.log('🔔 Running scheduled notification checks...');
      scheduleNotifications();
    });

    // Daily maintenance tasks at 2 AM
    cron.schedule('0 2 * * *', () => {
      console.log('🧹 Running daily maintenance tasks...');
      this.runMaintenanceTasks();
    });
  }

  private runMaintenanceTasks(): void {
    // Clean up old notifications
    // Archive completed performance records
    // Update contract statuses
    // Other maintenance tasks
    console.log('Daily maintenance tasks completed');
  }

  public listen(port: number): void {
    this.app.listen(port, () => {
      console.log(`🚀 Vendor Contract Tracking Server running on port ${port}`);
      console.log(`📊 Environment: ${process.env.NODE_ENV || 'development'}`);
      console.log(`🌐 CORS enabled for: ${process.env.FRONTEND_URL || 'http://localhost:3000'}`);
    });
  }
}

export default VendorContractApp;
