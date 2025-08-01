import React, { useState, useMemo, useEffect } from 'react';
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
  isPageMode?: boolean; // Add this prop to handle page vs modal mode
}

const serviceCategories = [
  'HVAC', 'Plumbing', 'Electrical', 'Landscaping', 'Cleaning',
  'Security', 'Pest Control', 'Roofing', 'Painting', 'General Maintenance',
  'Snow Removal', 'Legal', 'Insurance', 'Accounting', 'Property Management Software'
];

const VendorList: React.FC<VendorListProps> = ({ 
  isOpen, 
  onClose, 
  onEditVendor, 
  onAddVendor,
  isPageMode = false
}) => {
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('');
  const [sortBy, setSortBy] = useState<'name' | 'date' | 'category'>('name');

  // Fetch vendors when component opens or in page mode
  useEffect(() => {
    if (isOpen || isPageMode) {
      fetchVendors();
    }
  }, [isOpen, isPageMode]);

  const fetchVendors = async () => {
    console.log('Fetching vendors...');
    setLoading(true);
    try {
      const response = await fetch('/api/vendors');
      console.log('Vendors API response:', response.status);
      if (response.ok) {
        const data = await response.json();
        console.log('Vendors data received:', data.length, 'vendors');
        // Transform the data to match the frontend interface
        const transformedVendors = data.map((vendor: any) => ({
          id: vendor.id.toString(),
          companyName: vendor.company_name,
          contactPerson: vendor.contact_person || '',
          email: vendor.email || '',
          phone: vendor.phone || '',
          address: vendor.address || '',
          city: vendor.city || '',
          state: vendor.state || '',
          zipCode: vendor.zip_code || '',
          licenseNumber: vendor.license_number || '',
          insuranceProvider: vendor.insurance_provider || '',
          insurancePolicyNumber: vendor.insurance_policy_number || '',
          insuranceExpirationDate: vendor.insurance_expiration_date || '',
          taxId: vendor.tax_id || '',
          paymentTerms: vendor.payment_terms || '',
          preferredContactMethod: vendor.preferred_contact_method || '',
          notes: vendor.notes || '',
          serviceCategories: vendor.service_categories ? vendor.service_categories.split(',') : [],
          createdDate: vendor.created_at,
          lastModified: vendor.created_at
        }));
        console.log('Transformed vendors:', transformedVendors.length);
        setVendors(transformedVendors);
      } else {
        console.error('Failed to fetch vendors:', response.status);
      }
    } catch (error) {
      console.error('Error fetching vendors:', error);
    } finally {
      setLoading(false);
    }
  };

  // Filter and sort vendors
  const filteredVendors = useMemo(() => {
    let filtered = vendors.filter((vendor: Vendor) => {
      const matchesSearch = 
        vendor.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        vendor.contactPerson.toLowerCase().includes(searchTerm.toLowerCase()) ||
        vendor.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        vendor.serviceCategories.some((cat: string) => 
          cat.toLowerCase().includes(searchTerm.toLowerCase())
        );
      
      const matchesCategory = !filterCategory || 
        vendor.serviceCategories.includes(filterCategory);

      return matchesSearch && matchesCategory;
    });

    // Sort vendors
    filtered.sort((a: Vendor, b: Vendor) => {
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
  }, [vendors, searchTerm, filterCategory, sortBy]);

  const handleEditClick = (vendor: Vendor) => {
    onEditVendor(vendor);
    onClose();
  };

  const handleDeleteClick = async (vendorId: string) => {
    if (window.confirm('Are you sure you want to delete this vendor?')) {
      try {
        const response = await fetch(`/api/vendors/${vendorId}`, {
          method: 'DELETE',
        });

        if (response.ok) {
          alert('Vendor deleted successfully!');
          // Refresh the vendor list
          fetchVendors();
        } else {
          const error = await response.text();
          alert(`Error deleting vendor: ${error}`);
        }
      } catch (error) {
        console.error('Error deleting vendor:', error);
        alert('Error deleting vendor. Please try again.');
      }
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

  if (!isOpen && !isPageMode) return null;

  const renderContent = () => (
    <div className="vendor-list-modal">
      {!isPageMode && (
        <div className="vendor-list-header">
          <h2>Vendor Management</h2>
          <button className="close-button" onClick={onClose}>×</button>
        </div>
      )}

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
            {loading ? (
              <div style={{ textAlign: 'center', padding: '20px' }}>
                Loading vendors...
              </div>
            ) : filteredVendors.map(vendor => (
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

          {!loading && filteredVendors.length === 0 && (
            <div className="no-vendors">
              <p>No vendors found matching your search criteria.</p>
              <button className="btn-add-vendor-empty" onClick={onAddVendor}>
                Add Your First Vendor
              </button>
            </div>
          )}
        </div>
    </div>
  );

  if (isPageMode) {
    return renderContent();
  }

  return (
    <div className="modal-overlay">
      {renderContent()}
    </div>
  );
};

export default VendorList;
