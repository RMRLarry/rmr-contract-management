import React, { useState, useEffect } from 'react';
import './EditContractModal.css';

interface Contract {
  id: number;
  title: string;
  description: string;
  contract_type: string;
  start_date: string;
  end_date: string;
  contract_value: number;
  vendor_id: number;
  property_id: number;
  status: string;
  vendor_name?: string;
  property_name?: string;
}

interface Vendor {
  id: number;
  company_name: string;
}

interface Property {
  id: number;
  property_name: string;
}

interface EditContractModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (contractData: Partial<Contract>) => void;
  contract: Contract | null;
  vendors: Vendor[];
  properties: Property[];
}

const EditContractModal: React.FC<EditContractModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  contract,
  vendors,
  properties
}) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    contractType: 'service',
    startDate: '',
    endDate: '',
    contractValue: 0,
    vendorId: '',
    propertyId: '',
    status: 'active'
  });

  // Populate form with contract data when contract changes
  useEffect(() => {
    if (contract) {
      setFormData({
        title: contract.title || '',
        description: contract.description || '',
        contractType: contract.contract_type || 'service',
        startDate: contract.start_date ? contract.start_date.split('T')[0] : '',
        endDate: contract.end_date ? contract.end_date.split('T')[0] : '',
        contractValue: contract.contract_value || 0,
        vendorId: contract.vendor_id ? contract.vendor_id.toString() : '',
        propertyId: contract.property_id ? contract.property_id.toString() : '',
        status: contract.status || 'active'
      });
    }
  }, [contract]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'contractValue' 
        ? (value === '' ? 0 : Number(value))
        : value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.title || !formData.startDate || !formData.vendorId || !formData.propertyId) {
      alert('Please fill in all required fields (Title, Start Date, Vendor, Property)');
      return;
    }

    onSubmit({
      title: formData.title,
      description: formData.description,
      contract_type: formData.contractType,
      start_date: formData.startDate,
      end_date: formData.endDate || undefined,
      contract_value: formData.contractValue,
      vendor_id: parseInt(formData.vendorId),
      property_id: parseInt(formData.propertyId),
      status: formData.status
    });
  };

  const handleClose = () => {
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="edit-contract-modal">
        <div className="modal-header">
          <h2>Edit Contract</h2>
          <button className="close-button" onClick={handleClose}>×</button>
        </div>

        <form onSubmit={handleSubmit} className="contract-form">
          <div className="form-grid">
            <div className="form-group full-width">
              <label htmlFor="title">Contract Title *</label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                required
                placeholder="Enter contract title"
              />
            </div>

            <div className="form-group">
              <label htmlFor="vendorId">Vendor *</label>
              <select
                id="vendorId"
                name="vendorId"
                value={formData.vendorId}
                onChange={handleInputChange}
                required
              >
                <option value="">Select a vendor</option>
                {vendors.map(vendor => (
                  <option key={vendor.id} value={vendor.id}>
                    {vendor.company_name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="propertyId">Property *</label>
              <select
                id="propertyId"
                name="propertyId"
                value={formData.propertyId}
                onChange={handleInputChange}
                required
              >
                <option value="">Select a property</option>
                {properties.map(property => (
                  <option key={property.id} value={property.id}>
                    {property.property_name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="contractType">Contract Type</label>
              <select
                id="contractType"
                name="contractType"
                value={formData.contractType}
                onChange={handleInputChange}
              >
                <option value="service">Service</option>
                <option value="maintenance">Maintenance</option>
                <option value="supply">Supply</option>
                <option value="construction">Construction</option>
                <option value="consulting">Consulting</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="status">Status</label>
              <select
                id="status"
                name="status"
                value={formData.status}
                onChange={handleInputChange}
              >
                <option value="active">Active</option>
                <option value="pending">Pending</option>
                <option value="expired">Expired</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="startDate">Start Date *</label>
              <input
                type="date"
                id="startDate"
                name="startDate"
                value={formData.startDate}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="endDate">End Date</label>
              <input
                type="date"
                id="endDate"
                name="endDate"
                value={formData.endDate}
                onChange={handleInputChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="contractValue">Contract Value ($)</label>
              <input
                type="number"
                id="contractValue"
                name="contractValue"
                value={formData.contractValue}
                onChange={handleInputChange}
                min="0"
                step="0.01"
                placeholder="0.00"
              />
            </div>

            <div className="form-group full-width">
              <label htmlFor="description">Description</label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Enter contract description..."
                rows={4}
              />
            </div>
          </div>

          <div className="form-actions">
            <button type="button" className="btn-cancel" onClick={handleClose}>
              Cancel
            </button>
            <button type="submit" className="btn-submit">
              Update Contract
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditContractModal;
