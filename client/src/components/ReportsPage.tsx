import React from 'react';
import { useNavigate } from 'react-router-dom';
import Reports from './Reports';
import './ReportsPage.css';

const ReportsPage: React.FC = () => {
  const navigate = useNavigate();
  
  return (
    <div className="reports-page">
      <div className="reports-header">
        <div className="page-header-content">
          <div className="page-title-section">
            <h1>Reports & Analytics</h1>
            <p>Comprehensive insights into your contract management</p>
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

      <div className="reports-content">
        <Reports
          isOpen={true}
          onClose={() => {}} // Not used in page mode
        />
      </div>
    </div>
  );
};

export default ReportsPage;
