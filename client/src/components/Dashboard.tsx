import React, { useState } from 'react';
import './Dashboard.css';
import CreateContractModal from './CreateContractModal';
import AddVendorModal from './AddVendorModal';

interface DashboardStats {
  totalVendors: number;
  activeContracts: number;
  expiringContracts: number;
  overdueTasks: number;
}

const Dashboard: React.FC = () => {
  // Modal state
  const [isCreateContractModalOpen, setIsCreateContractModalOpen] = useState(false);
  const [isAddVendorModalOpen, setIsAddVendorModalOpen] = useState(false);

  // Mock data - will be replaced with API calls
  const stats: DashboardStats = {
    totalVendors: 45,
    activeContracts: 23,
    expiringContracts: 3,
    overdueTasks: 2
  };

  const handleCreateContract = (contractData: any) => {
    console.log('Creating contract:', contractData);
    // Here you would typically make an API call to create the contract
    alert(`Contract "${contractData.title}" created successfully!`);
    // You could also update the dashboard stats here
  };

  const handleCreateVendor = (vendorData: any) => {
    console.log('Creating vendor:', vendorData);
    // Here you would typically make an API call to create the vendor
    alert(`Vendor "${vendorData.name}" created successfully!`);
    // You could also update the dashboard stats here
  };

  const handleAddVendor = () => {
    setIsAddVendorModalOpen(true);
  };

  const handleUploadDocument = () => {
    alert('Upload Document functionality coming soon!');
  };

  const handleGenerateReport = () => {
    alert('Generate Report functionality coming soon!');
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
          <button className="action-btn primary" onClick={handleAddVendor}>
            Add New Vendor
          </button>
          <button 
            className="action-btn secondary" 
            onClick={() => setIsCreateContractModalOpen(true)}
          >
            Create Contract
          </button>
          <button className="action-btn secondary" onClick={handleUploadDocument}>
            Upload Document
          </button>
          <button className="action-btn secondary" onClick={handleGenerateReport}>
            Generate Report
          </button>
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

      {/* Create Contract Modal */}
      <CreateContractModal
        isOpen={isCreateContractModalOpen}
        onClose={() => setIsCreateContractModalOpen(false)}
        onSubmit={handleCreateContract}
      />

      {/* Add Vendor Modal */}
      <AddVendorModal
        isOpen={isAddVendorModalOpen}
        onClose={() => setIsAddVendorModalOpen(false)}
        onSubmit={handleCreateVendor}
      />
    </div>
  );
};

export default Dashboard;
