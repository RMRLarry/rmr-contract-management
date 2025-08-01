import React, { useState, useEffect } from 'react';
import './CreateContractModal.css';

interface Vendor {
  id: number;
  company_name: string;
}

interface Property {
  id: number;
  property_name: string;
}

interface CreateContractModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (contractData: any) => void;
}

const CreateContractModal: React.FC<CreateContractModalProps> = ({ isOpen, onClose, onSubmit }) => {
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(false);
  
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

  // Fetch vendors and properties when modal opens
  useEffect(() => {
    if (isOpen) {
      fetchVendorsAndProperties();
    }
  }, [isOpen]);

  const fetchVendorsAndProperties = async () => {
    setLoading(true);
    try {
      const [vendorsResponse, propertiesResponse] = await Promise.all([
        fetch('/api/vendors'),
        fetch('/api/properties')
      ]);

      if (vendorsResponse.ok && propertiesResponse.ok) {
        const vendorsData = await vendorsResponse.json();
        const propertiesData = await propertiesResponse.json();
        setVendors(vendorsData);
        setProperties(propertiesData);
      } else {
        console.error('Failed to fetch vendors or properties');
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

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
    if (!formData.title || !formData.startDate || !formData.vendorId || !formData.propertyId) {
      alert('Please fill in all required fields (Title, Start Date, Vendor, and Property)');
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

  const handleUploadDocument = () => {
    alert('Document upload functionality is currently under development. This feature will be available in an upcoming release.');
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
                <option value="project">Project</option>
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
              <label htmlFor="vendorId">Vendor *</label>
              <select
                id="vendorId"
                name="vendorId"
                value={formData.vendorId}
                onChange={handleChange}
                required
                disabled={loading}
              >
                <option value="">Select Vendor</option>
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
                onChange={handleChange}
                required
                disabled={loading}
              >
                <option value="">Select Property</option>
                {properties.map(property => (
                  <option key={property.id} value={property.id}>
                    {property.property_name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-actions">
            <button type="button" className="btn-cancel" onClick={onClose}>
              Cancel
            </button>
            <button type="button" className="btn-upload" onClick={handleUploadDocument}>
              Upload Document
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
