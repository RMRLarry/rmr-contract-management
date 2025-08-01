import { getDatabase } from './database';

export interface NotificationData {
  userId?: number;
  type: string;
  title: string;
  message: string;
  entityType?: string;
  entityId?: number;
  priority?: 'low' | 'medium' | 'high' | 'urgent';
  actionRequired?: boolean;
  actionUrl?: string;
  expiresAt?: Date;
}

export function createNotification(data: NotificationData): Promise<number> {
  return new Promise((resolve, reject) => {
    const db = getDatabase();
    const sql = `
      INSERT INTO notifications (
        user_id, type, title, message, entity_type, entity_id, 
        priority, action_required, action_url, expires_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    
    const values = [
      data.userId || null,
      data.type,
      data.title,
      data.message,
      data.entityType || null,
      data.entityId || null,
      data.priority || 'medium',
      data.actionRequired || false,
      data.actionUrl || null,
      data.expiresAt || null
    ];

    db.run(sql, values, function(err) {
      if (err) {
        reject(err);
        return;
      }
      resolve(this.lastID);
    });
  });
}

export function scheduleNotifications(): void {
  const db = getDatabase();
  
  // Check for expiring contracts
  checkExpiringContracts(db);
  
  // Check for expiring insurance
  checkExpiringInsurance(db);
  
  // Check for expiring licenses/certificates
  checkExpiringCompliance(db);
}

function checkExpiringContracts(db: any): void {
  const sql = `
    SELECT c.*, v.company_name 
    FROM contracts c
    JOIN vendors v ON c.vendor_id = v.id
    WHERE c.status = 'active' 
    AND c.end_date IS NOT NULL
    AND date(c.end_date) <= date('now', '+30 days')
    AND c.id NOT IN (
      SELECT entity_id FROM notifications 
      WHERE type = 'contract_expiring' 
      AND entity_type = 'contract' 
      AND created_at > date('now', '-7 days')
    )
  `;

  db.all(sql, [], (err: any, rows: any[]) => {
    if (err) {
      console.error('Error checking expiring contracts:', err);
      return;
    }

    rows.forEach(contract => {
      const daysUntilExpiry = Math.ceil(
        (new Date(contract.end_date).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
      );

      createNotification({
        type: 'contract_expiring',
        title: `Contract Expiring Soon: ${contract.title}`,
        message: `Contract with ${contract.company_name} expires in ${daysUntilExpiry} days.`,
        entityType: 'contract',
        entityId: contract.id,
        priority: daysUntilExpiry <= 7 ? 'high' : 'medium',
        actionRequired: true,
        actionUrl: `/contracts/${contract.id}`
      });
    });
  });
}

function checkExpiringInsurance(db: any): void {
  const sql = `
    SELECT * FROM vendors 
    WHERE insurance_expiration_date IS NOT NULL
    AND date(insurance_expiration_date) <= date('now', '+45 days')
    AND id NOT IN (
      SELECT entity_id FROM notifications 
      WHERE type = 'insurance_expiring' 
      AND entity_type = 'vendor' 
      AND created_at > date('now', '-7 days')
    )
  `;

  db.all(sql, [], (err: any, rows: any[]) => {
    if (err) {
      console.error('Error checking expiring insurance:', err);
      return;
    }

    rows.forEach(vendor => {
      const daysUntilExpiry = Math.ceil(
        (new Date(vendor.insurance_expiration_date).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
      );

      createNotification({
        type: 'insurance_expiring',
        title: `Insurance Expiring: ${vendor.company_name}`,
        message: `Insurance for ${vendor.company_name} expires in ${daysUntilExpiry} days.`,
        entityType: 'vendor',
        entityId: vendor.id,
        priority: daysUntilExpiry <= 14 ? 'high' : 'medium',
        actionRequired: true,
        actionUrl: `/vendors/${vendor.id}`
      });
    });
  });
}

function checkExpiringCompliance(db: any): void {
  const sql = `
    SELECT cd.*, v.company_name 
    FROM compliance_documents cd
    JOIN vendors v ON cd.vendor_id = v.id
    WHERE cd.expiration_date IS NOT NULL
    AND cd.status = 'active'
    AND date(cd.expiration_date) <= date('now', '+60 days')
    AND cd.id NOT IN (
      SELECT entity_id FROM notifications 
      WHERE type = 'compliance_expiring' 
      AND entity_type = 'compliance_document' 
      AND created_at > date('now', '-7 days')
    )
  `;

  db.all(sql, [], (err: any, rows: any[]) => {
    if (err) {
      console.error('Error checking expiring compliance documents:', err);
      return;
    }

    rows.forEach(doc => {
      const daysUntilExpiry = Math.ceil(
        (new Date(doc.expiration_date).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
      );

      createNotification({
        type: 'compliance_expiring',
        title: `${doc.document_type} Expiring: ${doc.company_name}`,
        message: `${doc.document_name} for ${doc.company_name} expires in ${daysUntilExpiry} days.`,
        entityType: 'compliance_document',
        entityId: doc.id,
        priority: daysUntilExpiry <= 21 ? 'high' : 'medium',
        actionRequired: true,
        actionUrl: `/vendors/${doc.vendor_id}/compliance`
      });
    });
  });
}
