import React, { useState, useEffect } from 'react';
import './ContractList.css';

interface Contract {
  id: number;
  title: string;
  description: string;
  contract_type: string;
  start_date: string;
  end_date: string;
  contract_value: number;
  status: string;
  vendor_id: number;
  property_id: number;
  contract_number: string;
  created_at: string;
  vendor_name?: string;
  property_name?: string;
}

interface ContractListProps {
  isOpen: boolean;
  onClose: () => void;
  onEditContract?: (contract: Contract) => void;
  isPageMode?: boolean; // Add this prop to handle page vs modal mode
}

const ContractList: React.FC<ContractListProps> = ({ 
  isOpen, 
  onClose, 
  onEditContract,
  isPageMode = false 
}) => {
  const [contracts, setContracts] = useState<Contract[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');

  useEffect(() => {
    if (isOpen || isPageMode) {
      fetchContracts();
    }
  }, [isOpen, isPageMode]);

  const fetchContracts = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/contracts');
      if (response.ok) {
        const data = await response.json();
        setContracts(data);
      } else {
        console.error('Failed to fetch contracts');
      }
    } catch (error) {
      console.error('Error fetching contracts:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteContract = async (contractId: number) => {
    if (window.confirm('Are you sure you want to delete this contract? This action cannot be undone.')) {
      try {
        const response = await fetch(`/api/contracts/${contractId}`, {
          method: 'DELETE',
        });
        
        if (response.ok) {
          alert('Contract deleted successfully!');
          fetchContracts(); // Refresh the list
        } else {
          const error = await response.text();
          alert(`Failed to delete contract: ${error}`);
        }
      } catch (error) {
        console.error('Error deleting contract:', error);
        alert('Error deleting contract. Please try again.');
      }
    }
  };

  const filteredContracts = contracts.filter(contract => {
    const matchesSearch = contract.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         contract.contract_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (contract.vendor_name && contract.vendor_name.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesStatus = statusFilter === 'all' || contract.status === statusFilter;
    const matchesType = typeFilter === 'all' || contract.contract_type === typeFilter;
    
    return matchesSearch && matchesStatus && matchesType;
  });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString();
  };

  const getStatusClass = (status: string) => {
    switch (status.toLowerCase()) {
      case 'active': return 'status-active';
      case 'expired': return 'status-expired';
      case 'pending': return 'status-pending';
      default: return 'status-default';
    }
  };

  if (!isOpen && !isPageMode) return null;

  const renderContent = () => (
    <div className="contract-list-modal">
      {!isPageMode && (
        <div className="modal-header">
          <h2>Contract Management</h2>
          <button className="close-btn" onClick={onClose}>&times;</button>
        </div>
      )}
        
        <div className="contract-list-content">
          {/* Search and Filter Controls */}
          <div className="filters-section">
            <div className="search-bar">
              <input
                type="text"
                placeholder="Search contracts by title, number, or vendor..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>
            
            <div className="filter-controls">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="filter-select"
              >
                <option value="all">All Statuses</option>
                <option value="active">Active</option>
                <option value="pending">Pending</option>
                <option value="expired">Expired</option>
              </select>
              
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="filter-select"
              >
                <option value="all">All Types</option>
                <option value="service">Service</option>
                <option value="maintenance">Maintenance</option>
                <option value="project">Project</option>
                <option value="supply">Supply</option>
                <option value="consulting">Consulting</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          {/* Contracts Table */}
          {loading ? (
            <div className="loading">Loading contracts...</div>
          ) : (
            <div className="contracts-table-container">
              <table className="contracts-table">
                <thead>
                  <tr>
                    <th>Contract #</th>
                    <th>Title</th>
                    <th>Vendor</th>
                    <th>Property</th>
                    <th>Type</th>
                    <th>Value</th>
                    <th>Start Date</th>
                    <th>End Date</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredContracts.length === 0 ? (
                    <tr>
                      <td colSpan={10} className="no-contracts">
                        {searchTerm || statusFilter !== 'all' || typeFilter !== 'all' 
                          ? 'No contracts match your search criteria.' 
                          : 'No contracts found.'}
                      </td>
                    </tr>
                  ) : (
                    filteredContracts.map(contract => (
                      <tr key={contract.id}>
                        <td className="contract-number">{contract.contract_number}</td>
                        <td className="contract-title">{contract.title}</td>
                        <td>{contract.vendor_name || 'Unknown Vendor'}</td>
                        <td>{contract.property_name || 'Unknown Property'}</td>
                        <td className="contract-type">{contract.contract_type}</td>
                        <td className="contract-value">
                          {contract.contract_value ? formatCurrency(contract.contract_value) : 'N/A'}
                        </td>
                        <td>{formatDate(contract.start_date)}</td>
                        <td>{contract.end_date ? formatDate(contract.end_date) : 'N/A'}</td>
                        <td>
                          <span className={`status-badge ${getStatusClass(contract.status)}`}>
                            {contract.status}
                          </span>
                        </td>
                        <td className="actions">
                          <button
                            className="action-btn edit-btn"
                            onClick={() => onEditContract && onEditContract(contract)}
                            title="Edit Contract"
                          >
                            ✏️
                          </button>
                          <button
                            className="action-btn delete-btn"
                            onClick={() => handleDeleteContract(contract.id)}
                            title="Delete Contract"
                          >
                            🗑️
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
          
          <div className="contracts-summary">
            <p>Showing {filteredContracts.length} of {contracts.length} contracts</p>
          </div>
        </div>
    </div>
  );

  if (isPageMode) {
    return renderContent();
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        {renderContent()}
      </div>
    </div>
  );
};

export default ContractList;
