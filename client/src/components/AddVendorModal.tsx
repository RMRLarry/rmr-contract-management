import React, { useState, useEffect } from 'react';
import './AddVendorModal.css';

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

interface AddVendorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (vendorData: Vendor) => void;
  vendor?: Vendor | null; // For edit mode
  mode?: 'add' | 'edit';
}

const AddVendorModal: React.FC<AddVendorModalProps> = ({ 
  isOpen, 
  onClose, 
  onSubmit, 
  vendor = null, 
  mode = 'add' 
}) => {
  const [formData, setFormData] = useState<Vendor>({
    companyName: '',
    contactPerson: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    licenseNumber: '',
    insuranceProvider: '',
    insurancePolicyNumber: '',
    insuranceExpirationDate: '',
    taxId: '',
    paymentTerms: 'net-30',
    preferredContactMethod: 'email',
    notes: '',
    serviceCategories: []
  });

  // Update form data when vendor prop changes (for edit mode)
  useEffect(() => {
    if (vendor && mode === 'edit') {
      setFormData(vendor);
    } else {
      // Reset form for add mode
      setFormData({
        companyName: '',
        contactPerson: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        state: '',
        zipCode: '',
        licenseNumber: '',
        insuranceProvider: '',
        insurancePolicyNumber: '',
        insuranceExpirationDate: '',
        taxId: '',
        paymentTerms: 'net-30',
        preferredContactMethod: 'email',
        notes: '',
        serviceCategories: []
      });
    }
  }, [vendor, mode, isOpen]);

  const serviceCategories = [
    'HVAC',
    'Plumbing',
    'Electrical',
    'Landscaping',
    'Cleaning',
    'Security',
    'Pest Control',
    'Roofing',
    'Painting',
    'General Maintenance',
    'Snow Removal',
    'Legal',
    'Insurance',
    'Accounting',
    'Property Management Software'
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleServiceCategoryChange = (category: string) => {
    setFormData(prev => ({
      ...prev,
      serviceCategories: prev.serviceCategories.includes(category)
        ? prev.serviceCategories.filter(cat => cat !== category)
        : [...prev.serviceCategories, category]
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.companyName || !formData.email || !formData.phone) {
      alert('Please fill in required fields (Company Name, Email, Phone)');
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      alert('Please enter a valid email address');
      return;
    }

    onSubmit(formData);
    
    // Reset form
    setFormData({
      companyName: '',
      contactPerson: '',
      email: '',
      phone: '',
      address: '',
      city: '',
      state: '',
      zipCode: '',
      licenseNumber: '',
      insuranceProvider: '',
      insurancePolicyNumber: '',
      insuranceExpirationDate: '',
      taxId: '',
      paymentTerms: 'net-30',
      preferredContactMethod: 'email',
      notes: '',
      serviceCategories: []
    });
    
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content vendor-modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{mode === 'edit' ? 'Edit Vendor' : 'Add New Vendor'}</h2>
          <button className="close-btn" onClick={onClose}>&times;</button>
        </div>
        
        <form onSubmit={handleSubmit} className="vendor-form">
          <div className="form-section">
            <h3>Basic Information</h3>
            
            <div className="form-group">
              <label htmlFor="companyName">Company Name *</label>
              <input
                type="text"
                id="companyName"
                name="companyName"
                value={formData.companyName}
                onChange={handleChange}
                placeholder="Enter company name"
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="contactPerson">Contact Person</label>
                <input
                  type="text"
                  id="contactPerson"
                  name="contactPerson"
                  value={formData.contactPerson}
                  onChange={handleChange}
                  placeholder="Enter contact person name"
                />
              </div>

              <div className="form-group">
                <label htmlFor="preferredContactMethod">Preferred Contact</label>
                <select
                  id="preferredContactMethod"
                  name="preferredContactMethod"
                  value={formData.preferredContactMethod}
                  onChange={handleChange}
                >
                  <option value="email">Email</option>
                  <option value="phone">Phone</option>
                  <option value="text">Text Message</option>
                  <option value="in-person">In Person</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="vendor@example.com"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone Number *</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="(555) 123-4567"
                  required
                />
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3>Address Information</h3>
            
            <div className="form-group">
              <label htmlFor="address">Street Address</label>
              <input
                type="text"
                id="address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Enter street address"
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="city">City</label>
                <input
                  type="text"
                  id="city"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="Enter city"
                />
              </div>

              <div className="form-group">
                <label htmlFor="state">State</label>
                <input
                  type="text"
                  id="state"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  placeholder="Enter state"
                />
              </div>

              <div className="form-group">
                <label htmlFor="zipCode">ZIP Code</label>
                <input
                  type="text"
                  id="zipCode"
                  name="zipCode"
                  value={formData.zipCode}
                  onChange={handleChange}
                  placeholder="Enter ZIP code"
                />
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3>Service Categories</h3>
            <p className="section-description">Select all services this vendor provides:</p>
            
            <div className="checkbox-grid">
              {serviceCategories.map(category => (
                <label key={category} className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={formData.serviceCategories.includes(category)}
                    onChange={() => handleServiceCategoryChange(category)}
                  />
                  <span className="checkbox-text">{category}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="form-section">
            <h3>Business Information</h3>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="licenseNumber">License Number</label>
                <input
                  type="text"
                  id="licenseNumber"
                  name="licenseNumber"
                  value={formData.licenseNumber}
                  onChange={handleChange}
                  placeholder="Enter license number"
                />
              </div>

              <div className="form-group">
                <label htmlFor="taxId">Tax ID / EIN</label>
                <input
                  type="text"
                  id="taxId"
                  name="taxId"
                  value={formData.taxId}
                  onChange={handleChange}
                  placeholder="Enter Tax ID or EIN"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="paymentTerms">Payment Terms</label>
              <select
                id="paymentTerms"
                name="paymentTerms"
                value={formData.paymentTerms}
                onChange={handleChange}
              >
                <option value="net-15">Net 15 days</option>
                <option value="net-30">Net 30 days</option>
                <option value="net-45">Net 45 days</option>
                <option value="net-60">Net 60 days</option>
                <option value="due-on-receipt">Due on Receipt</option>
                <option value="cash-only">Cash Only</option>
              </select>
            </div>
          </div>

          <div className="form-section">
            <h3>Insurance Information</h3>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="insuranceProvider">Insurance Provider</label>
                <input
                  type="text"
                  id="insuranceProvider"
                  name="insuranceProvider"
                  value={formData.insuranceProvider}
                  onChange={handleChange}
                  placeholder="Enter insurance company name"
                />
              </div>

              <div className="form-group">
                <label htmlFor="insurancePolicyNumber">Policy Number</label>
                <input
                  type="text"
                  id="insurancePolicyNumber"
                  name="insurancePolicyNumber"
                  value={formData.insurancePolicyNumber}
                  onChange={handleChange}
                  placeholder="Enter policy number"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="insuranceExpirationDate">Insurance Expiration Date</label>
              <input
                type="date"
                id="insuranceExpirationDate"
                name="insuranceExpirationDate"
                value={formData.insuranceExpirationDate}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-section">
            <h3>Additional Notes</h3>
            
            <div className="form-group">
              <label htmlFor="notes">Notes</label>
              <textarea
                id="notes"
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                placeholder="Enter any additional notes about this vendor..."
                rows={4}
              />
            </div>
          </div>

          <div className="form-actions">
            <button type="button" className="btn-cancel" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-submit">
              {mode === 'edit' ? 'Update Vendor' : 'Add Vendor'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddVendorModal;
