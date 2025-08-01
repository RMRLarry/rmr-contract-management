import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import VendorList from './VendorList';
import AddVendorModal from './AddVendorModal';
import './VendorsPage.css';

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

const VendorsPage: React.FC = () => {
  const navigate = useNavigate();
  const [isAddVendorModalOpen, setIsAddVendorModalOpen] = useState(false);
  const [vendorToEdit, setVendorToEdit] = useState<Vendor | null>(null);
  const [vendorModalMode, setVendorModalMode] = useState<'add' | 'edit'>('add');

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
        alert(`Vendor "${vendorData.companyName}" created successfully!`);
        setIsAddVendorModalOpen(false);
        // Force a reload of the vendor list by setting a key or triggering refresh
        window.location.reload(); // Simple approach to refresh data
      } else {
        const error = await response.text();
        alert(`Error creating vendor: ${error}`);
      }
    } catch (error) {
      console.error('Error creating vendor:', error);
      alert('Error creating vendor. Please try again.');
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
        // Force a reload of the vendor list
        window.location.reload(); // Simple approach to refresh data
      } else {
        const error = await response.text();
        alert(`Error updating vendor: ${error}`);
      }
    } catch (error) {
      console.error('Error updating vendor:', error);
      alert('Error updating vendor. Please try again.');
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

  return (
    <div className="vendors-page">
      <div className="vendors-header">
        <div className="page-header-content">
          <div className="page-title-section">
            <h1>Vendor Management</h1>
            <p>Manage your vendor relationships and service providers</p>
          </div>
          <button 
            className="back-to-dashboard-btn"
            onClick={() => navigate('/')}
            title="Back to Dashboard"
          >
            ← Back to Dashboard
          </button>
        </div>
      </div>

      <div className="vendors-content">
        <VendorList
          isOpen={true}
          onClose={() => {}} // Not used in page mode
          onEditVendor={handleEditVendor}
          onAddVendor={handleAddVendor}
          isPageMode={true}
        />
      </div>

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
    </div>
  );
};

export default VendorsPage;
