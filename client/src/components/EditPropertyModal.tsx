import React, { useState, useEffect } from 'react';
import './EditPropertyModal.css';

interface Property {
  id: number;
  property_name: string;
  address: string;
  city: string;
  state: string;
  zip_code: string;
  property_type: string;
  units: number;
  square_footage: number;
  year_built: number;
  manager_name: string;
  manager_email: string;
  manager_phone: string;
}

interface EditPropertyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (propertyData: Partial<Property>) => void;
  property: Property | null;
}

const EditPropertyModal: React.FC<EditPropertyModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  property
}) => {
  const [formData, setFormData] = useState({
    property_name: '',
    address: '',
    city: '',
    state: '',
    zip_code: '',
    property_type: 'apartment',
    units: 1,
    square_footage: 0,
    year_built: new Date().getFullYear(),
    manager_name: '',
    manager_email: '',
    manager_phone: ''
  });

  // Populate form with property data when property changes
  useEffect(() => {
    if (property) {
      setFormData({
        property_name: property.property_name || '',
        address: property.address || '',
        city: property.city || '',
        state: property.state || '',
        zip_code: property.zip_code || '',
        property_type: property.property_type || 'apartment',
        units: property.units || 1,
        square_footage: property.square_footage || 0,
        year_built: property.year_built || new Date().getFullYear(),
        manager_name: property.manager_name || '',
        manager_email: property.manager_email || '',
        manager_phone: property.manager_phone || ''
      });
    }
  }, [property]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'units' || name === 'square_footage' || name === 'year_built' 
        ? (value === '' ? 0 : Number(value))
        : value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.property_name || !formData.address || !formData.city || !formData.state || !formData.zip_code) {
      alert('Please fill in all required fields (Property Name, Address, City, State, ZIP Code)');
      return;
    }

    onSubmit(formData);
  };

  const handleClose = () => {
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="edit-property-modal">
        <div className="modal-header">
          <h2>Edit Property</h2>
          <button className="close-button" onClick={handleClose}>×</button>
        </div>

        <form onSubmit={handleSubmit} className="property-form">
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="property_name">Property Name *</label>
              <input
                type="text"
                id="property_name"
                name="property_name"
                value={formData.property_name}
                onChange={handleInputChange}
                required
                placeholder="Enter property name"
              />
            </div>

            <div className="form-group">
              <label htmlFor="property_type">Property Type</label>
              <select
                id="property_type"
                name="property_type"
                value={formData.property_type}
                onChange={handleInputChange}
              >
                <option value="apartment">Apartment</option>
                <option value="office">Office</option>
                <option value="retail">Retail</option>
                <option value="industrial">Industrial</option>
                <option value="mixed-use">Mixed Use</option>
              </select>
            </div>

            <div className="form-group full-width">
              <label htmlFor="address">Address *</label>
              <input
                type="text"
                id="address"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                required
                placeholder="Enter street address"
              />
            </div>

            <div className="form-group">
              <label htmlFor="city">City *</label>
              <input
                type="text"
                id="city"
                name="city"
                value={formData.city}
                onChange={handleInputChange}
                required
                placeholder="Enter city"
              />
            </div>

            <div className="form-group">
              <label htmlFor="state">State *</label>
              <input
                type="text"
                id="state"
                name="state"
                value={formData.state}
                onChange={handleInputChange}
                required
                placeholder="Enter state"
                maxLength={2}
              />
            </div>

            <div className="form-group">
              <label htmlFor="zip_code">ZIP Code *</label>
              <input
                type="text"
                id="zip_code"
                name="zip_code"
                value={formData.zip_code}
                onChange={handleInputChange}
                required
                placeholder="Enter ZIP code"
              />
            </div>

            <div className="form-group">
              <label htmlFor="units">Units</label>
              <input
                type="number"
                id="units"
                name="units"
                value={formData.units}
                onChange={handleInputChange}
                min="1"
                placeholder="Number of units"
              />
            </div>

            <div className="form-group">
              <label htmlFor="square_footage">Square Footage</label>
              <input
                type="number"
                id="square_footage"
                name="square_footage"
                value={formData.square_footage}
                onChange={handleInputChange}
                min="0"
                placeholder="Total square footage"
              />
            </div>

            <div className="form-group">
              <label htmlFor="year_built">Year Built</label>
              <input
                type="number"
                id="year_built"
                name="year_built"
                value={formData.year_built}
                onChange={handleInputChange}
                min="1800"
                max={new Date().getFullYear()}
                placeholder="Year built"
              />
            </div>

            <div className="form-group">
              <label htmlFor="manager_name">Manager Name</label>
              <input
                type="text"
                id="manager_name"
                name="manager_name"
                value={formData.manager_name}
                onChange={handleInputChange}
                placeholder="Property manager name"
              />
            </div>

            <div className="form-group">
              <label htmlFor="manager_email">Manager Email</label>
              <input
                type="email"
                id="manager_email"
                name="manager_email"
                value={formData.manager_email}
                onChange={handleInputChange}
                placeholder="manager@example.com"
              />
            </div>

            <div className="form-group">
              <label htmlFor="manager_phone">Manager Phone</label>
              <input
                type="tel"
                id="manager_phone"
                name="manager_phone"
                value={formData.manager_phone}
                onChange={handleInputChange}
                placeholder="(555) 123-4567"
              />
            </div>
          </div>

          <div className="form-actions">
            <button type="button" className="btn-cancel" onClick={handleClose}>
              Cancel
            </button>
            <button type="submit" className="btn-submit">
              Update Property
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditPropertyModal;
