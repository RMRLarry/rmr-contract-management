import React, { useState } from 'react';
import './Dashboard.css';
import CreateContractModal from './CreateContractModal';
import AddVendorModal from './AddVendorModal';
import VendorList from './VendorList';

interface Vendor {
  id?: string;
  companyName: string;
  contactPerson: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  licenseNumber: string;
  insuranceProvider: string;
  insurancePolicyNumber: string;
  insuranceExpirationDate: string;
  taxId: string;
  paymentTerms: string;
  preferredContactMethod: string;
  notes: string;
  serviceCategories: string[];
}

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
  const [isVendorListOpen, setIsVendorListOpen] = useState(false);
  const [vendorToEdit, setVendorToEdit] = useState<Vendor | null>(null);
  const [vendorModalMode, setVendorModalMode] = useState<'add' | 'edit'>('add');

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

  const handleCreateVendor = (vendorData: Vendor) => {
    console.log('Creating vendor:', vendorData);
    // Here you would typically make an API call to create the vendor
    alert(`Vendor "${vendorData.companyName}" created successfully!`);
    setIsAddVendorModalOpen(false);
    // You could also update the dashboard stats here
  };

  const handleUpdateVendor = (vendorData: Vendor) => {
    console.log('Updating vendor:', vendorData);
    // Here you would typically make an API call to update the vendor
    alert(`Vendor "${vendorData.companyName}" updated successfully!`);
    setIsAddVendorModalOpen(false);
    setVendorToEdit(null);
    // You could also update the dashboard stats here
  };

  const handleAddVendor = () => {
    setVendorModalMode('add');
    setVendorToEdit(null);
    setIsAddVendorModalOpen(true);
  };

  const handleEditVendor = (vendor: Vendor) => {
    setVendorModalMode('edit');
    setVendorToEdit(vendor);
    setIsAddVendorModalOpen(true);
  };

  const handleVendorModalSubmit = (vendorData: Vendor) => {
    if (vendorModalMode === 'edit') {
      handleUpdateVendor(vendorData);
    } else {
      handleCreateVendor(vendorData);
    }
  };

  const handleManageVendors = () => {
    setIsVendorListOpen(true);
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
        <h1>RMR Contract Management</h1>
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
          <button className="action-btn primary" onClick={handleManageVendors}>
            Manage Vendors
          </button>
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

      {/* Add/Edit Vendor Modal */}
      <AddVendorModal
        isOpen={isAddVendorModalOpen}
        onClose={() => {
          setIsAddVendorModalOpen(false);
          setVendorToEdit(null);
        }}
        onSubmit={handleVendorModalSubmit}
        vendor={vendorToEdit}
        mode={vendorModalMode}
      />

      {/* Vendor List Modal */}
      <VendorList
        isOpen={isVendorListOpen}
        onClose={() => setIsVendorListOpen(false)}
        onEditVendor={handleEditVendor}
        onAddVendor={handleAddVendor}
      />
    </div>
  );
};

export default Dashboard;
