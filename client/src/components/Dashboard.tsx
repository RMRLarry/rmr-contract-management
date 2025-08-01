import React, { useState, useEffect } from 'react';
import './Dashboard.css';
import CreateContractModal from './CreateContractModal';
import AddVendorModal from './AddVendorModal';
import VendorList from './VendorList';
import Reports from './Reports';
import ContractList from './ContractList';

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

interface ActivityItem {
  icon: string;
  title: string;
  time: string;
  type: string;
}

const Dashboard: React.FC = () => {
  // Modal state
  const [isCreateContractModalOpen, setIsCreateContractModalOpen] = useState(false);
  const [isAddVendorModalOpen, setIsAddVendorModalOpen] = useState(false);
  const [isVendorListOpen, setIsVendorListOpen] = useState(false);
  const [isReportsModalOpen, setIsReportsModalOpen] = useState(false);
  const [isContractListOpen, setIsContractListOpen] = useState(false);
  const [vendorToEdit, setVendorToEdit] = useState<Vendor | null>(null);
  const [vendorModalMode, setVendorModalMode] = useState<'add' | 'edit'>('add');

  // Dashboard stats state
  const [stats, setStats] = useState<DashboardStats>({
    totalVendors: 0,
    activeContracts: 0,
    expiringContracts: 0,
    overdueTasks: 0
  });
  const [statsLoading, setStatsLoading] = useState(true);
  const [recentActivity, setRecentActivity] = useState<ActivityItem[]>([]);

  // Fetch dashboard stats on component mount
  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    setStatsLoading(true);
    try {
      // Fetch vendors count
      const vendorsResponse = await fetch('/api/vendors');
      const vendors = vendorsResponse.ok ? await vendorsResponse.json() : [];

      // Fetch contracts
      const contractsResponse = await fetch('/api/contracts');
      const contracts = contractsResponse.ok ? await contractsResponse.json() : [];

      // Calculate stats
      const totalVendors = vendors.length;
      const activeContracts = contracts.filter((contract: any) => contract.status === 'active').length;
      
      // Calculate expiring contracts (contracts ending within 30 days)
      const thirtyDaysFromNow = new Date();
      thirtyDaysFromNow.setDate(thirtyDaysFromNow.getDate() + 30);
      
      const expiringContracts = contracts.filter((contract: any) => {
        if (!contract.end_date) return false;
        const endDate = new Date(contract.end_date);
        const today = new Date();
        return endDate >= today && endDate <= thirtyDaysFromNow;
      }).length;

      // For now, we'll set overdue tasks to 0 since we don't have a tasks system yet
      const overdueTasks = 0;

      setStats({
        totalVendors,
        activeContracts,
        expiringContracts,
        overdueTasks
      });

      // Generate recent activity based on real data
      const activity: ActivityItem[] = [];
      
      // Add expiring contracts to activity
      contracts.filter((contract: any) => {
        if (!contract.end_date) return false;
        const endDate = new Date(contract.end_date);
        const today = new Date();
        const diffTime = endDate.getTime() - today.getTime();
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays > 0 && diffDays <= 30;
      }).forEach((contract: any) => {
        const endDate = new Date(contract.end_date);
        const today = new Date();
        const diffTime = endDate.getTime() - today.getTime();
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        activity.push({
          icon: '📄',
          title: `Contract "${contract.title}" expires in ${diffDays} days`,
          time: 'Contract expiration alert',
          type: 'expiring'
        });
      });

      // Add recently created contracts
      contracts
        .sort((a: any, b: any) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
        .slice(0, 3)
        .forEach((contract: any) => {
          const createdDate = new Date(contract.created_at);
          const timeDiff = Date.now() - createdDate.getTime();
          const daysAgo = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
          
          let timeText = 'Just now';
          if (daysAgo > 0) {
            timeText = `${daysAgo} day${daysAgo === 1 ? '' : 's'} ago`;
          }
          
          activity.push({
            icon: '📝',
            title: `New contract "${contract.title}" created`,
            time: timeText,
            type: 'contract'
          });
        });

      // Limit to 5 most recent activities
      setRecentActivity(activity.slice(0, 5));

    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
      // Keep default values if API fails
    } finally {
      setStatsLoading(false);
    }
  };

  const handleCreateContract = async (contractData: any) => {
    try {
      const response = await fetch('/api/contracts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(contractData),
      });

      if (response.ok) {
        const result = await response.json();
        alert(`Contract "${contractData.title}" created successfully! Contract Number: ${result.contract_number}`);
        setIsCreateContractModalOpen(false);
        // Refresh dashboard stats after creating a contract
        fetchDashboardStats();
      } else {
        const error = await response.json();
        alert(`Failed to create contract: ${error.error || 'Unknown error'}`);
      }
    } catch (error) {
      console.error('Error creating contract:', error);
      alert('Failed to create contract. Please try again.');
    }
  };

  const handleCreateVendor = async (vendorData: Vendor) => {
    try {
      const response = await fetch('/api/vendors', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(vendorData),
      });

      if (response.ok) {
        await response.json(); // Get result but don't need to use it
        alert(`Vendor "${vendorData.companyName}" created successfully!`);
        setIsAddVendorModalOpen(false);
        // Refresh dashboard stats after creating a vendor
        fetchDashboardStats();
      } else {
        const error = await response.json();
        alert(`Failed to create vendor: ${error.error || 'Unknown error'}`);
      }
    } catch (error) {
      console.error('Error creating vendor:', error);
      alert('Failed to create vendor. Please try again.');
    }
  };

  const handleUpdateVendor = async (vendorData: Vendor) => {
    try {
      const response = await fetch(`/api/vendors/${vendorData.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(vendorData),
      });

      if (response.ok) {
        alert(`Vendor "${vendorData.companyName}" updated successfully!`);
        setIsAddVendorModalOpen(false);
        setVendorToEdit(null);
        // Refresh dashboard stats after updating a vendor
        fetchDashboardStats();
      } else {
        const error = await response.json();
        alert(`Failed to update vendor: ${error.error || 'Unknown error'}`);
      }
    } catch (error) {
      console.error('Error updating vendor:', error);
      alert('Failed to update vendor. Please try again.');
    }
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

  const handleManageContracts = () => {
    setIsContractListOpen(true);
  };

  const handleGenerateReport = () => {
    setIsReportsModalOpen(true);
  };

  const handleOpenPodBayDoors = () => {
    window.open('https://www.youtube.com/shorts/5lsExRvJTAI', '_blank');
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>RMR Contract Management</h1>
        <p>Property Management Contract Tracking System</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-number">{statsLoading ? '...' : stats.totalVendors}</div>
          <div className="stat-label">Total Vendors</div>
        </div>
        
        <div className="stat-card">
          <div className="stat-number">{statsLoading ? '...' : stats.activeContracts}</div>
          <div className="stat-label">Active Contracts</div>
        </div>
        
        <div className="stat-card alert">
          <div className="stat-number">{statsLoading ? '...' : stats.expiringContracts}</div>
          <div className="stat-label">Expiring Soon</div>
        </div>
        
        <div className="stat-card warning">
          <div className="stat-number">{statsLoading ? '...' : stats.overdueTasks}</div>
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
          <button className="action-btn secondary" onClick={handleManageContracts}>
            Manage Contracts
          </button>
          <button className="action-btn secondary" onClick={handleGenerateReport}>
            📊 View Reports
          </button>
          <button className="action-btn secondary" onClick={handleOpenPodBayDoors}>
            Open Pod Bay Doors
          </button>
        </div>
      </div>

      <div className="recent-activity">
        <h2>Recent Activity</h2>
        <div className="activity-list">
          {recentActivity.length === 0 ? (
            <div className="activity-item">
              <div className="activity-icon">�</div>
              <div className="activity-content">
                <div className="activity-title">No recent activity</div>
                <div className="activity-time">Start by creating contracts or adding vendors</div>
              </div>
            </div>
          ) : (
            recentActivity.map((activity, index) => (
              <div key={index} className="activity-item">
                <div className="activity-icon">{activity.icon}</div>
                <div className="activity-content">
                  <div className="activity-title">{activity.title}</div>
                  <div className="activity-time">{activity.time}</div>
                </div>
              </div>
            ))
          )}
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

      <Reports
        isOpen={isReportsModalOpen}
        onClose={() => setIsReportsModalOpen(false)}
      />

      <ContractList
        isOpen={isContractListOpen}
        onClose={() => setIsContractListOpen(false)}
        onEditContract={(contract) => {
          alert('Contract editing functionality will be available soon.');
          console.log('Edit contract:', contract);
        }}
      />
    </div>
  );
};

export default Dashboard;
