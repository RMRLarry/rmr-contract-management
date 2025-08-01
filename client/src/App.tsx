import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import Dashboard from './components/Dashboard';
import VendorsPage from './components/VendorsPage';
import ContractsPage from './components/ContractsPage';
import Properties from './components/Properties';
import ReportsPage from './components/ReportsPage';

function App() {
  return (
    <Router>
      <div className="App">
        <header className="App-header">
          <nav className="navbar">
            <div className="nav-brand">
              <h2>RMR Contract Management</h2>
            </div>
            <div className="nav-links">
              <Link to="/">Dashboard</Link>
              <Link to="/vendors">Vendors</Link>
              <Link to="/contracts">Contracts</Link>
              <Link to="/properties">Properties</Link>
              <Link to="/reports">Reports</Link>
            </div>
          </nav>
        </header>
        <main className="App-main">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/vendors" element={<VendorsPage />} />
            <Route path="/contracts" element={<ContractsPage />} />
            <Route path="/properties" element={<Properties />} />
            <Route path="/reports" element={<ReportsPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
