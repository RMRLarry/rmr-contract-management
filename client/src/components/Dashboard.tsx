import React from 'react';
import './Dashboard.css';

interface DashboardStats {
  totalVendors: number;
  activeContracts: number;
  expiringContracts: number;
  overdueTasks: number;
}

const Dashboard: React.FC = () => {
  // Mock data - will be replaced with API calls
  const stats: DashboardStats = {
    totalVendors: 45,
    activeContracts: 23,
    expiringContracts: 3,
    overdueTasks: 2
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Vendor Contract Dashboard</h1>
        <p>Property Management Contract Tracking System</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-number">{stats.totalVendors}</div>
          <div className="stat-label">Total Vendors</div>
        </div>
        
        <div className="stat-card">
          <div className="stat-number">{stats.activeContracts}</div>
          <div className="stat-label">Active Contracts</div>
        </div>
        
        <div className="stat-card alert">
          <div className="stat-number">{stats.expiringContracts}</div>
          <div className="stat-label">Expiring Soon</div>
        </div>
        
        <div className="stat-card warning">
          <div className="stat-number">{stats.overdueTasks}</div>
          <div className="stat-label">Overdue Tasks</div>
        </div>
      </div>

      <div className="quick-actions">
        <h2>Quick Actions</h2>
        <div className="action-buttons">
          <button className="action-btn primary">Add New Vendor</button>
          <button className="action-btn secondary">Create Contract</button>
          <button className="action-btn secondary">Upload Document</button>
          <button className="action-btn secondary">Generate Report</button>
        </div>
      </div>

      <div className="recent-activity">
        <h2>Recent Activity</h2>
        <div className="activity-list">
          <div className="activity-item">
            <div className="activity-icon">📄</div>
            <div className="activity-content">
              <div className="activity-title">Contract with ABC Plumbing expires in 15 days</div>
              <div className="activity-time">2 hours ago</div>
            </div>
          </div>
          
          <div className="activity-item">
            <div className="activity-icon">🔧</div>
            <div className="activity-content">
              <div className="activity-title">New vendor "Elite HVAC Services" added</div>
              <div className="activity-time">1 day ago</div>
            </div>
          </div>
          
          <div className="activity-item">
            <div className="activity-icon">📋</div>
            <div className="activity-content">
              <div className="activity-title">Performance review completed for XYZ Landscaping</div>
              <div className="activity-time">3 days ago</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
