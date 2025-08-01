import React from 'react';
import './App.css';
import Dashboard from './components/Dashboard';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <nav className="navbar">
          <div className="nav-brand">
            <h2>RMR Contract Management</h2>
          </div>
          <div className="nav-links">
            <a href="#dashboard">Dashboard</a>
            <a href="#vendors">Vendors</a>
            <a href="#contracts">Contracts</a>
            <a href="#properties">Properties</a>
            <a href="#reports">Reports</a>
          </div>
        </nav>
      </header>
      <main className="App-main">
        <Dashboard />
      </main>
    </div>
  );
}

export default App;
