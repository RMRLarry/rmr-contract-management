import React, { useState, useMemo } from 'react';
import './Reports.css';

interface Contract {
  id: number;
  vendor_id: number;
  property_id: number;
  contract_number: string;
  title: string;
  description: string;
  contract_type: string;
  status: string;
  start_date: string;
  end_date: string;
  auto_renew: boolean;
  contract_value: number;
  payment_schedule: string;
  vendor_name: string;
  property_name: string;
}

interface ReportsProps {
  isOpen: boolean;
  onClose: () => void;
}

const Reports: React.FC<ReportsProps> = ({ isOpen, onClose }) => {
  const [selectedReport, setSelectedReport] = useState('overview');
  const [dateRange, setDateRange] = useState('current-year');

  // Calculate report metrics
  const reportMetrics = useMemo(() => {
    // Mock contract data - this would come from API in real implementation
    const mockContracts: Contract[] = [
      {
        id: 1, vendor_id: 1, property_id: 1, contract_number: 'CON-2024-001',
        title: 'Plumbing Maintenance Contract', description: 'Annual plumbing maintenance and emergency repairs',
        contract_type: 'maintenance', status: 'active', start_date: '2024-01-01', end_date: '2024-12-31',
        auto_renew: true, contract_value: 12000.00, payment_schedule: 'monthly',
        vendor_name: 'ABC Plumbing Services', property_name: 'Sunrise Apartments'
      },
      {
        id: 2, vendor_id: 2, property_id: 1, contract_number: 'CON-2024-002',
        title: 'Landscaping Services Contract', description: 'Monthly landscaping and grounds maintenance',
        contract_type: 'service', status: 'active', start_date: '2024-03-01', end_date: '2025-02-28',
        auto_renew: true, contract_value: 18000.00, payment_schedule: 'monthly',
        vendor_name: 'GreenLawn Landscaping', property_name: 'Sunrise Apartments'
      },
      {
        id: 3, vendor_id: 3, property_id: 2, contract_number: 'CON-2024-003',
        title: 'HVAC Maintenance Agreement', description: 'Quarterly HVAC system maintenance',
        contract_type: 'maintenance', status: 'active', start_date: '2024-02-01', end_date: '2025-01-31',
        auto_renew: true, contract_value: 24000.00, payment_schedule: 'quarterly',
        vendor_name: 'Elite HVAC Solutions', property_name: 'Downtown Office Plaza'
      },
      {
        id: 4, vendor_id: 4, property_id: 3, contract_number: 'CON-2024-004',
        title: 'Cleaning Services Contract', description: 'Weekly cleaning services for common areas',
        contract_type: 'service', status: 'active', start_date: '2024-01-15', end_date: '2024-12-31',
        auto_renew: false, contract_value: 15600.00, payment_schedule: 'monthly',
        vendor_name: 'CleanPro Services', property_name: 'Oakwood Condominiums'
      },
      {
        id: 5, vendor_id: 5, property_id: 2, contract_number: 'CON-2024-005',
        title: 'Security Services Agreement', description: '24/7 security monitoring',
        contract_type: 'service', status: 'active', start_date: '2024-04-01', end_date: '2025-03-31',
        auto_renew: true, contract_value: 36000.00, payment_schedule: 'monthly',
        vendor_name: 'SecureGuard Security', property_name: 'Downtown Office Plaza'
      },
      {
        id: 6, vendor_id: 6, property_id: 4, contract_number: 'CON-2024-006',
        title: 'Electrical Maintenance Contract', description: 'Electrical system maintenance',
        contract_type: 'maintenance', status: 'active', start_date: '2024-01-01', end_date: '2024-12-31',
        auto_renew: true, contract_value: 8400.00, payment_schedule: 'monthly',
        vendor_name: 'PowerTech Electrical', property_name: 'Retail Center West'
      },
      {
        id: 7, vendor_id: 1, property_id: 5, contract_number: 'CON-2024-007',
        title: 'Emergency Plumbing Services', description: 'On-call emergency plumbing services',
        contract_type: 'service', status: 'active', start_date: '2024-05-01', end_date: '2025-04-30',
        auto_renew: true, contract_value: 6000.00, payment_schedule: 'monthly',
        vendor_name: 'ABC Plumbing Services', property_name: 'Garden View Townhomes'
      },
      {
        id: 8, vendor_id: 3, property_id: 3, contract_number: 'CON-2024-008',
        title: 'HVAC Upgrade Project', description: 'Complete HVAC system upgrade',
        contract_type: 'project', status: 'active', start_date: '2024-06-01', end_date: '2024-08-31',
        auto_renew: false, contract_value: 85000.00, payment_schedule: 'milestone',
        vendor_name: 'Elite HVAC Solutions', property_name: 'Oakwood Condominiums'
      },
      {
        id: 9, vendor_id: 2, property_id: 4, contract_number: 'CON-2024-009',
        title: 'Seasonal Landscaping Contract', description: 'Seasonal landscaping services',
        contract_type: 'service', status: 'active', start_date: '2024-04-01', end_date: '2024-11-30',
        auto_renew: false, contract_value: 9600.00, payment_schedule: 'monthly',
        vendor_name: 'GreenLawn Landscaping', property_name: 'Retail Center West'
      },
      {
        id: 10, vendor_id: 4, property_id: 5, contract_number: 'CON-2023-010',
        title: 'Deep Cleaning Project', description: 'Annual deep cleaning project',
        contract_type: 'project', status: 'completed', start_date: '2023-11-01', end_date: '2023-12-15',
        auto_renew: false, contract_value: 12500.00, payment_schedule: 'one-time',
        vendor_name: 'CleanPro Services', property_name: 'Garden View Townhomes'
      }
    ];

    const activeContracts = mockContracts.filter(c => c.status === 'active');
    const totalValue = activeContracts.reduce((sum, c) => sum + c.contract_value, 0);
    
    // Calculate contracts expiring soon (within 60 days)
    const today = new Date();
    const sixtyDaysFromNow = new Date(today.getTime() + (60 * 24 * 60 * 60 * 1000));
    const expiringSoon = activeContracts.filter(c => {
      const endDate = new Date(c.end_date);
      return endDate <= sixtyDaysFromNow && endDate >= today;
    });

    // Group by contract type
    const byType = activeContracts.reduce((acc, contract) => {
      acc[contract.contract_type] = (acc[contract.contract_type] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    // Group by vendor
    const byVendor = activeContracts.reduce((acc, contract) => {
      const existing = acc.find(v => v.vendor_name === contract.vendor_name);
      if (existing) {
        existing.count++;
        existing.total_value += contract.contract_value;
      } else {
        acc.push({
          vendor_name: contract.vendor_name,
          count: 1,
          total_value: contract.contract_value
        });
      }
      return acc;
    }, [] as Array<{vendor_name: string, count: number, total_value: number}>);

    // Group by property
    const byProperty = activeContracts.reduce((acc, contract) => {
      const existing = acc.find(p => p.property_name === contract.property_name);
      if (existing) {
        existing.count++;
        existing.total_value += contract.contract_value;
      } else {
        acc.push({
          property_name: contract.property_name,
          count: 1,
          total_value: contract.contract_value
        });
      }
      return acc;
    }, [] as Array<{property_name: string, count: number, total_value: number}>);

    return {
      total_contracts: mockContracts.length,
      active_contracts: activeContracts.length,
      total_value: totalValue,
      expiring_soon: expiringSoon.length,
      expiring_contracts: expiringSoon,
      by_type: byType,
      by_vendor: byVendor.sort((a, b) => b.total_value - a.total_value),
      by_property: byProperty.sort((a, b) => b.total_value - a.total_value),
      mockContracts // Include in return for access in render functions
    };
  }, []);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const renderOverviewReport = () => (
    <div className="report-content">
      <h3>Contract Overview</h3>
      
      <div className="metrics-grid">
        <div className="metric-card">
          <div className="metric-value">{reportMetrics.total_contracts}</div>
          <div className="metric-label">Total Contracts</div>
        </div>
        <div className="metric-card">
          <div className="metric-value">{reportMetrics.active_contracts}</div>
          <div className="metric-label">Active Contracts</div>
        </div>
        <div className="metric-card">
          <div className="metric-value">{formatCurrency(reportMetrics.total_value)}</div>
          <div className="metric-label">Total Contract Value</div>
        </div>
        <div className="metric-card alert">
          <div className="metric-value">{reportMetrics.expiring_soon}</div>
          <div className="metric-label">Expiring Soon</div>
        </div>
      </div>

      <div className="charts-grid">
        <div className="chart-container">
          <h4>Contracts by Type</h4>
          <div className="chart-data">
            {Object.entries(reportMetrics.by_type).map(([type, count]) => (
              <div key={type} className="chart-item">
                <span className="chart-label">{type}</span>
                <span className="chart-value">{count}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="chart-container">
          <h4>Top Vendors by Value</h4>
          <div className="chart-data">
            {reportMetrics.by_vendor.slice(0, 5).map((vendor, index) => (
              <div key={vendor.vendor_name} className="chart-item">
                <span className="chart-label">{vendor.vendor_name}</span>
                <span className="chart-value">{formatCurrency(vendor.total_value)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderExpirationReport = () => (
    <div className="report-content">
      <h3>Contract Expiration Report</h3>
      
      <div className="expiration-alert">
        <h4>⚠️ Contracts Expiring in Next 60 Days</h4>
        {reportMetrics.expiring_contracts.length === 0 ? (
          <p>No contracts expiring in the next 60 days.</p>
        ) : (
          <div className="contract-table">
            <div className="table-header">
              <div>Contract</div>
              <div>Vendor</div>
              <div>Property</div>
              <div>End Date</div>
              <div>Value</div>
              <div>Auto Renew</div>
            </div>
            {reportMetrics.expiring_contracts.map(contract => (
              <div key={contract.id} className="table-row">
                <div>{contract.contract_number}</div>
                <div>{contract.vendor_name}</div>
                <div>{contract.property_name}</div>
                <div>{new Date(contract.end_date).toLocaleDateString()}</div>
                <div>{formatCurrency(contract.contract_value)}</div>
                <div>{contract.auto_renew ? '✅' : '❌'}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  const renderVendorReport = () => (
    <div className="report-content">
      <h3>Vendor Performance Report</h3>
      
      <div className="vendor-summary">
        <h4>Vendor Summary</h4>
        <div className="vendor-table">
          <div className="table-header">
            <div>Vendor</div>
            <div>Active Contracts</div>
            <div>Total Value</div>
            <div>Avg Contract Value</div>
          </div>
          {reportMetrics.by_vendor.map(vendor => (
            <div key={vendor.vendor_name} className="table-row">
              <div>{vendor.vendor_name}</div>
              <div>{vendor.count}</div>
              <div>{formatCurrency(vendor.total_value)}</div>
              <div>{formatCurrency(vendor.total_value / vendor.count)}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderPropertyReport = () => (
    <div className="report-content">
      <h3>Property Analysis Report</h3>
      
      <div className="property-summary">
        <h4>Contract Distribution by Property</h4>
        <div className="property-table">
          <div className="table-header">
            <div>Property</div>
            <div>Active Contracts</div>
            <div>Total Value</div>
            <div>Monthly Cost</div>
          </div>
          {reportMetrics.by_property.map(property => (
            <div key={property.property_name} className="table-row">
              <div>{property.property_name}</div>
              <div>{property.count}</div>
              <div>{formatCurrency(property.total_value)}</div>
              <div>{formatCurrency(property.total_value / 12)}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="reports-modal">
        <div className="reports-header">
          <h2>Contract Reports & Analytics</h2>
          <button className="close-button" onClick={onClose}>×</button>
        </div>

        <div className="reports-nav">
          <button 
            className={`nav-btn ${selectedReport === 'overview' ? 'active' : ''}`}
            onClick={() => setSelectedReport('overview')}
          >
            Overview
          </button>
          <button 
            className={`nav-btn ${selectedReport === 'expiration' ? 'active' : ''}`}
            onClick={() => setSelectedReport('expiration')}
          >
            Expiration Alerts
          </button>
          <button 
            className={`nav-btn ${selectedReport === 'vendor' ? 'active' : ''}`}
            onClick={() => setSelectedReport('vendor')}
          >
            Vendor Analysis
          </button>
          <button 
            className={`nav-btn ${selectedReport === 'property' ? 'active' : ''}`}
            onClick={() => setSelectedReport('property')}
          >
            Property Analysis
          </button>
        </div>

        <div className="reports-filters">
          <select 
            value={dateRange} 
            onChange={(e) => setDateRange(e.target.value)}
            className="date-range-select"
          >
            <option value="current-year">Current Year</option>
            <option value="last-year">Last Year</option>
            <option value="all-time">All Time</option>
            <option value="custom">Custom Range</option>
          </select>
          
          <div className="filter-buttons">
            <button className="dashboard-btn" onClick={onClose}>
              🏠 Back to Dashboard
            </button>
            <button className="export-btn">
              📊 Export Report
            </button>
          </div>
        </div>

        <div className="reports-body">
          {selectedReport === 'overview' && renderOverviewReport()}
          {selectedReport === 'expiration' && renderExpirationReport()}
          {selectedReport === 'vendor' && renderVendorReport()}
          {selectedReport === 'property' && renderPropertyReport()}
        </div>
      </div>
    </div>
  );
};

export default Reports;
