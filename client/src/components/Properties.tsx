import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Properties.css';
import EditPropertyModal from './EditPropertyModal';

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

const Properties: React.FC = () => {
  const navigate = useNavigate();
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [propertyToEdit, setPropertyToEdit] = useState<Property | null>(null);

  useEffect(() => {
    fetchProperties();
  }, []);

  const fetchProperties = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/properties');
      if (response.ok) {
        const data = await response.json();
        setProperties(data);
      } else {
        console.error('Failed to fetch properties');
      }
    } catch (error) {
      console.error('Error fetching properties:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredProperties = properties.filter(property => {
    const matchesSearch = property.property_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         property.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         property.city.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesType = typeFilter === 'all' || property.property_type === typeFilter;
    
    return matchesSearch && matchesType;
  });

  const handleAddProperty = () => {
    alert('Add Property functionality is under development and will be available soon.');
  };

  const handleEditProperty = (property: Property) => {
    setPropertyToEdit(property);
    setIsEditModalOpen(true);
  };

  const handleUpdateProperty = async (propertyData: Partial<Property>) => {
    if (!propertyToEdit) return;

    try {
      const response = await fetch(`/api/properties/${propertyToEdit.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(propertyData),
      });

      if (response.ok) {
        alert('Property updated successfully!');
        setIsEditModalOpen(false);
        setPropertyToEdit(null);
        fetchProperties(); // Refresh the property list
      } else {
        const error = await response.text();
        alert(`Error updating property: ${error}`);
      }
    } catch (error) {
      console.error('Error updating property:', error);
      alert('Error updating property. Please try again.');
    }
  };

  const handleDeleteProperty = async (propertyId: number) => {
    if (window.confirm('Are you sure you want to delete this property? This action cannot be undone.')) {
      try {
        const response = await fetch(`/api/properties/${propertyId}`, {
          method: 'DELETE',
        });

        if (response.ok) {
          alert('Property deleted successfully!');
          fetchProperties(); // Refresh the property list
        } else {
          const error = await response.text();
          alert(`Error deleting property: ${error}`);
        }
      } catch (error) {
        console.error('Error deleting property:', error);
        alert('Error deleting property. Please try again.');
      }
    }
  };

  const handleViewOnMaps = (property: Property) => {
    const address = `${property.address}, ${property.city}, ${property.state} ${property.zip_code}`;
    const encodedAddress = encodeURIComponent(address);
    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`;
    window.open(mapsUrl, '_blank');
  };

  return (
    <div className="properties-page">
      <div className="properties-header">
        <div className="page-header-content">
          <div className="page-title-section">
            <h1>Property Management</h1>
            <p>Manage your property portfolio</p>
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

      <div className="properties-controls">
        <div className="search-and-filter">
          <div className="search-bar">
            <input
              type="text"
              placeholder="Search properties by name, address, or city..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
          
          <div className="filter-controls">
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="filter-select"
            >
              <option value="all">All Property Types</option>
              <option value="apartment">Apartment</option>
              <option value="office">Office</option>
              <option value="retail">Retail</option>
              <option value="industrial">Industrial</option>
              <option value="mixed-use">Mixed Use</option>
            </select>
          </div>
        </div>

        <button className="add-property-btn" onClick={handleAddProperty}>
          + Add Property
        </button>
      </div>

      {loading ? (
        <div className="loading">Loading properties...</div>
      ) : (
        <div className="properties-grid">
          {filteredProperties.length === 0 ? (
            <div className="no-properties">
              {searchTerm || typeFilter !== 'all' 
                ? 'No properties match your search criteria.' 
                : 'No properties found.'}
            </div>
          ) : (
            filteredProperties.map(property => (
              <div key={property.id} className="property-card">
                <div className="property-header">
                  <h3 className="property-name">{property.property_name}</h3>
                  <div className="property-actions">
                    <button
                      className="action-btn maps-btn"
                      onClick={() => handleViewOnMaps(property)}
                      title="View on Google Maps"
                    >
                      🗺️
                    </button>
                    <button
                      className="action-btn edit-btn"
                      onClick={() => handleEditProperty(property)}
                      title="Edit Property"
                    >
                      ✏️
                    </button>
                    <button
                      className="action-btn delete-btn"
                      onClick={() => handleDeleteProperty(property.id)}
                      title="Delete Property"
                    >
                      🗑️
                    </button>
                  </div>
                </div>

                <div className="property-details">
                  <div className="property-address">
                    <strong>📍 Address:</strong>
                    <span>{property.address}</span>
                    <span>{property.city}, {property.state} {property.zip_code}</span>
                  </div>

                  <div className="property-info">
                    <div className="info-item">
                      <strong>Type:</strong>
                      <span className="property-type">{property.property_type}</span>
                    </div>
                    <div className="info-item">
                      <strong>Units:</strong>
                      <span>{property.units}</span>
                    </div>
                    <div className="info-item">
                      <strong>Square Footage:</strong>
                      <span>{property.square_footage?.toLocaleString()} sq ft</span>
                    </div>
                    <div className="info-item">
                      <strong>Year Built:</strong>
                      <span>{property.year_built}</span>
                    </div>
                  </div>

                  <div className="property-manager">
                    <strong>Property Manager:</strong>
                    <div className="manager-info">
                      <span>{property.manager_name}</span>
                      <span>{property.manager_email}</span>
                      <span>{property.manager_phone}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      <div className="properties-summary">
        <p>Showing {filteredProperties.length} of {properties.length} properties</p>
      </div>

      {/* Edit Property Modal */}
      <EditPropertyModal
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          setPropertyToEdit(null);
        }}
        onSubmit={handleUpdateProperty}
        property={propertyToEdit}
      />
    </div>
  );
};

export default Properties;
