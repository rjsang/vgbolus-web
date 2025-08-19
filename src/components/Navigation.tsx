import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navigation.css';

const Navigation: React.FC = () => {
  const location = useLocation();

  return (
    <nav className="navigation">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          VgBolus
        </Link>
        
        <div className="nav-links">
          <Link 
            to="/" 
            className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
          >
            Home
          </Link>
          <Link 
            to="/bolus" 
            className={`nav-link ${location.pathname === '/bolus' ? 'active' : ''}`}
          >
            Method A
          </Link>
          <Link 
            to="/warsaw" 
            className={`nav-link ${location.pathname === '/warsaw' ? 'active' : ''}`}
          >
            Warsaw
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;