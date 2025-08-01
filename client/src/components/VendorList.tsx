import React, { useState, useMemo } from 'react';
import './VendorList.css';

interface Vendor {
  id: string;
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
  createdDate?: string;
  lastModified?: string;
}

interface VendorListProps {
  isOpen: boolean;
  onClose: () => void;
  onEditVendor: (vendor: Vendor) => void;
  onAddVendor: () => void;
}

const serviceCategories = [
  'HVAC', 'Plumbing', 'Electrical', 'Landscaping', 'Cleaning',
  'Security', 'Pest Control', 'Roofing', 'Painting', 'General Maintenance',
  'Snow Removal', 'Legal', 'Insurance', 'Accounting', 'Property Management Software'
];

// Mock vendor data - this would come from API in real implementation
const mockVendors: Vendor[] = [
  {
    id: '1',
    companyName: 'ABC Plumbing Services',
    contactPerson: 'John Smith',
    email: 'john@abcplumbing.com',
    phone: '(555) 123-4567',
    address: '123 Main St',
    city: 'Anytown',
    state: 'CA',
    zipCode: '12345',
    licenseNumber: 'PL-12345',
    insuranceProvider: 'State Farm',
    insurancePolicyNumber: 'SF-789456',
    insuranceExpirationDate: '2025-12-31',
    taxId: '12-3456789',
    paymentTerms: 'net-30',
    preferredContactMethod: 'email',
    notes: 'Reliable plumbing contractor',
    serviceCategories: ['Plumbing', 'General Maintenance'],
    createdDate: '2024-01-15',
    lastModified: '2024-07-20'
  },
  {
    id: '2',
    companyName: 'GreenLawn Landscaping',
    contactPerson: 'Maria Garcia',
    email: 'maria@greenlawn.com',
    phone: '(555) 987-6543',
    address: '456 Oak Ave',
    city: 'Anytown',
    state: 'CA',
    zipCode: '12345',
    licenseNumber: 'LS-67890',
    insuranceProvider: 'Allstate',
    insurancePolicyNumber: 'AS-123789',
    insuranceExpirationDate: '2025-06-30',
    taxId: '98-7654321',
    paymentTerms: 'net-15',
    preferredContactMethod: 'phone',
    notes: 'Excellent landscaping work',
    serviceCategories: ['Landscaping', 'Snow Removal'],
    createdDate: '2024-02-01',
    lastModified: '2024-07-15'
  },
  {
    id: '3',
    companyName: 'Elite HVAC Solutions',
    contactPerson: 'Robert Johnson',
    email: 'rob@elitehvac.com',
    phone: '(555) 456-7890',
    address: '789 Pine Rd',
    city: 'Anytown',
    state: 'CA',
    zipCode: '12345',
    licenseNumber: 'HV-34567',
    insuranceProvider: 'Progressive',
    insurancePolicyNumber: 'PG-456123',
    insuranceExpirationDate: '2025-03-15',
    taxId: '45-6789012',
    paymentTerms: 'net-30',
    preferredContactMethod: 'email',
    notes: 'HVAC specialists',
    serviceCategories: ['HVAC'],
    createdDate: '2024-03-10',
    lastModified: '2024-07-25'
  }
];

const VendorList: React.FC<VendorListProps> = ({ 
  isOpen, 
  onClose, 
  onEditVendor, 
  onAddVendor 
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('');
  const [sortBy, setSortBy] = useState<'name' | 'date' | 'category'>('name');

  // Filter and sort vendors
  const filteredVendors = useMemo(() => {
    let filtered = mockVendors.filter(vendor => {
      const matchesSearch = 
        vendor.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        vendor.contactPerson.toLowerCase().includes(searchTerm.toLowerCase()) ||
        vendor.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        vendor.serviceCategories.some(cat => 
          cat.toLowerCase().includes(searchTerm.toLowerCase())
        );
      
      const matchesCategory = !filterCategory || 
        vendor.serviceCategories.includes(filterCategory);

      return matchesSearch && matchesCategory;
    });

    // Sort vendors
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.companyName.localeCompare(b.companyName);
        case 'date':
          return new Date(b.lastModified || b.createdDate || '').getTime() - 
                 new Date(a.lastModified || a.createdDate || '').getTime();
        case 'category':
          return a.serviceCategories[0]?.localeCompare(b.serviceCategories[0] || '') || 0;
        default:
          return 0;
      }
    });

    return filtered;
  }, [searchTerm, filterCategory, sortBy]);

  const handleEditClick = (vendor: Vendor) => {
    onEditVendor(vendor);
    onClose();
  };

  const handleDeleteClick = (vendorId: string) => {
    if (window.confirm('Are you sure you want to delete this vendor?')) {
      console.log('Deleting vendor:', vendorId);
      // Here you would call the delete API
      alert('Vendor deleted successfully!');
    }
  };

  const getInsuranceStatus = (expirationDate: string) => {
    const expDate = new Date(expirationDate);
    const today = new Date();
    const daysUntilExpiry = Math.ceil((expDate.getTime() - today.getTime()) / (1000 * 3600 * 24));
    
    if (daysUntilExpiry < 0) return 'expired';
    if (daysUntilExpiry <= 30) return 'expiring-soon';
    return 'active';
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="vendor-list-modal">
        <div className="vendor-list-header">
          <h2>Vendor Management</h2>
          <button className="close-button" onClick={onClose}>×</button>
        </div>

        <div className="vendor-list-controls">
          <div className="search-section">
            <input
              type="text"
              placeholder="Search vendors by name, contact, email, or service..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>

          <div className="filter-section">
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="filter-select"
            >
              <option value="">All Categories</option>
              {serviceCategories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'name' | 'date' | 'category')}
              className="sort-select"
            >
              <option value="name">Sort by Name</option>
              <option value="date">Sort by Date</option>
              <option value="category">Sort by Category</option>
            </select>

            <button className="btn-add-vendor" onClick={onAddVendor}>
              + Add New Vendor
            </button>
          </div>
        </div>

        <div className="vendor-list-content">
          <div className="vendor-count">
            {filteredVendors.length} vendor{filteredVendors.length !== 1 ? 's' : ''} found
          </div>

          <div className="vendor-grid">
            {filteredVendors.map(vendor => (
              <div key={vendor.id} className="vendor-card">
                <div className="vendor-card-header">
                  <h3>{vendor.companyName}</h3>
                  <div className="vendor-actions">
                    <button 
                      className="btn-edit"
                      onClick={() => handleEditClick(vendor)}
                      title="Edit vendor"
                    >
                      ✏️
                    </button>
                    <button 
                      className="btn-delete"
                      onClick={() => handleDeleteClick(vendor.id)}
                      title="Delete vendor"
                    >
                      🗑️
                    </button>
                  </div>
                </div>

                <div className="vendor-card-body">
                  <div className="vendor-info">
                    <div className="info-row">
                      <span className="label">Contact:</span>
                      <span>{vendor.contactPerson}</span>
                    </div>
                    <div className="info-row">
                      <span className="label">Email:</span>
                      <span>{vendor.email}</span>
                    </div>
                    <div className="info-row">
                      <span className="label">Phone:</span>
                      <span>{vendor.phone}</span>
                    </div>
                    <div className="info-row">
                      <span className="label">Location:</span>
                      <span>{vendor.city}, {vendor.state}</span>
                    </div>
                  </div>

                  <div className="vendor-categories">
                    {vendor.serviceCategories.map(category => (
                      <span key={category} className="category-tag">
                        {category}
                      </span>
                    ))}
                  </div>

                  <div className="vendor-status">
                    <div className="insurance-status">
                      <span className="label">Insurance:</span>
                      <span className={`status ${getInsuranceStatus(vendor.insuranceExpirationDate)}`}>
                        {getInsuranceStatus(vendor.insuranceExpirationDate) === 'expired' && 'Expired'}
                        {getInsuranceStatus(vendor.insuranceExpirationDate) === 'expiring-soon' && 'Expiring Soon'}
                        {getInsuranceStatus(vendor.insuranceExpirationDate) === 'active' && 'Active'}
                      </span>
                    </div>
                    <div className="last-modified">
                      Updated: {vendor.lastModified ? new Date(vendor.lastModified).toLocaleDateString() : 'N/A'}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredVendors.length === 0 && (
            <div className="no-vendors">
              <p>No vendors found matching your search criteria.</p>
              <button className="btn-add-vendor-empty" onClick={onAddVendor}>
                Add Your First Vendor
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VendorList;
