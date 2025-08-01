import React, { useState } from 'react';
import './CreateContractModal.css';

interface CreateContractModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (contractData: any) => void;
}

const CreateContractModal: React.FC<CreateContractModalProps> = ({ isOpen, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    contractType: 'service',
    startDate: '',
    endDate: '',
    contractValue: '',
    vendorId: '',
    propertyId: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.title || !formData.startDate) {
      alert('Please fill in required fields');
      return;
    }

    onSubmit(formData);
    
    // Reset form
    setFormData({
      title: '',
      description: '',
      contractType: 'service',
      startDate: '',
      endDate: '',
      contractValue: '',
      vendorId: '',
      propertyId: ''
    });
    
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Create New Contract</h2>
          <button className="close-btn" onClick={onClose}>&times;</button>
        </div>
        
        <form onSubmit={handleSubmit} className="contract-form">
          <div className="form-group">
            <label htmlFor="title">Contract Title *</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter contract title"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter contract description"
              rows={3}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="contractType">Contract Type</label>
              <select
                id="contractType"
                name="contractType"
                value={formData.contractType}
                onChange={handleChange}
              >
                <option value="service">Service</option>
                <option value="maintenance">Maintenance</option>
                <option value="supply">Supply</option>
                <option value="consulting">Consulting</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="contractValue">Contract Value ($)</label>
              <input
                type="number"
                id="contractValue"
                name="contractValue"
                value={formData.contractValue}
                onChange={handleChange}
                placeholder="0.00"
                step="0.01"
                min="0"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="startDate">Start Date *</label>
              <input
                type="date"
                id="startDate"
                name="startDate"
                value={formData.startDate}
                onChange={handleChange}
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
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="vendorId">Vendor</label>
              <select
                id="vendorId"
                name="vendorId"
                value={formData.vendorId}
                onChange={handleChange}
              >
                <option value="">Select Vendor</option>
                <option value="1">ABC Plumbing</option>
                <option value="2">Elite HVAC Services</option>
                <option value="3">ProClean Janitorial</option>
                <option value="4">SecureGuard Security</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="propertyId">Property</label>
              <select
                id="propertyId"
                name="propertyId"
                value={formData.propertyId}
                onChange={handleChange}
              >
                <option value="">Select Property</option>
                <option value="1">Sunset Apartments</option>
                <option value="2">Downtown Office Complex</option>
                <option value="3">Riverside Shopping Center</option>
                <option value="4">Garden View Condos</option>
              </select>
            </div>
          </div>

          <div className="form-actions">
            <button type="button" className="btn-cancel" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-submit">
              Create Contract
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateContractModal;
