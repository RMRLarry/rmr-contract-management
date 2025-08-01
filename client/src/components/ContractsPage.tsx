import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ContractList from './ContractList';
import CreateContractModal from './CreateContractModal';
import EditContractModal from './EditContractModal';
import './ContractsPage.css';

const ContractsPage: React.FC = () => {
  const navigate = useNavigate();
  const [isCreateContractModalOpen, setIsCreateContractModalOpen] = useState(false);
  const [isEditContractModalOpen, setIsEditContractModalOpen] = useState(false);
  const [contractToEdit, setContractToEdit] = useState<any>(null);
  const [vendors, setVendors] = useState<any[]>([]);
  const [properties, setProperties] = useState<any[]>([]);

  // Fetch vendors and properties for the edit modal
  useEffect(() => {
    fetchVendors();
    fetchProperties();
  }, []);

  const fetchVendors = async () => {
    try {
      const response = await fetch('/api/vendors');
      if (response.ok) {
        const data = await response.json();
        const transformedVendors = data.map((vendor: any) => ({
          id: vendor.id,
          company_name: vendor.company_name
        }));
        setVendors(transformedVendors);
      }
    } catch (error) {
      console.error('Error fetching vendors:', error);
    }
  };

  const fetchProperties = async () => {
    try {
      const response = await fetch('/api/properties');
      if (response.ok) {
        const data = await response.json();
        const transformedProperties = data.map((property: any) => ({
          id: property.id,
          property_name: property.property_name
        }));
        setProperties(transformedProperties);
      }
    } catch (error) {
      console.error('Error fetching properties:', error);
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
        // Refresh will happen automatically when ContractList refetches
      } else {
        const error = await response.json();
        alert(`Failed to create contract: ${error.error || 'Unknown error'}`);
      }
    } catch (error) {
      console.error('Error creating contract:', error);
      alert('Failed to create contract. Please try again.');
    }
  };

  const handleEditContract = (contract: any) => {
    setContractToEdit(contract);
    setIsEditContractModalOpen(true);
  };

  const handleUpdateContract = async (contractData: any) => {
    if (!contractToEdit) return;

    try {
      const response = await fetch(`/api/contracts/${contractToEdit.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(contractData),
      });

      if (response.ok) {
        alert('Contract updated successfully!');
        setIsEditContractModalOpen(false);
        setContractToEdit(null);
        // Refresh will happen automatically when ContractList refetches
      } else {
        const error = await response.text();
        alert(`Error updating contract: ${error}`);
      }
    } catch (error) {
      console.error('Error updating contract:', error);
      alert('Error updating contract. Please try again.');
    }
  };

  return (
    <div className="contracts-page">
      <div className="contracts-header">
        <div className="page-header-content">
          <div className="page-title-section">
            <h1>Contract Management</h1>
            <p>Manage all your vendor contracts and agreements</p>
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

      <div className="contracts-actions">
        <button 
          className="create-contract-btn" 
          onClick={() => setIsCreateContractModalOpen(true)}
        >
          + Create New Contract
        </button>
      </div>

      <div className="contracts-content">
        <ContractList
          isOpen={true}
          onClose={() => {}} // Not used in page mode
          onEditContract={handleEditContract}
          isPageMode={true}
        />
      </div>

      {/* Create Contract Modal */}
      <CreateContractModal
        isOpen={isCreateContractModalOpen}
        onClose={() => setIsCreateContractModalOpen(false)}
        onSubmit={handleCreateContract}
      />

      {/* Edit Contract Modal */}
      <EditContractModal
        isOpen={isEditContractModalOpen}
        onClose={() => {
          setIsEditContractModalOpen(false);
          setContractToEdit(null);
        }}
        onSubmit={handleUpdateContract}
        contract={contractToEdit}
        vendors={vendors}
        properties={properties}
      />
    </div>
  );
};

export default ContractsPage;
