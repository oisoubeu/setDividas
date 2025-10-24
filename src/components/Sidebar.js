import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import '../App.css';

const Sidebar = () => {
  const { logout } = useAuth();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const handleLogout = async () => {
    await logout();
  };

  return (
    <div className="sidebar">
      <nav>
        <ul className="sidebar-nav">
          <li>
            <Link 
              to="/home" 
              className={isActive('/home') ? 'active' : ''}
            >
              Home
            </Link>
          </li>
          <li>
            <Link 
              to="/statements" 
              className={isActive('/statements') ? 'active' : ''}
            >
              Bank Statements
            </Link>
          </li>
          <li>
            <Link 
              to="/fixed-costs" 
              className={isActive('/fixed-costs') ? 'active' : ''}
            >
              Fixed Costs
            </Link>
          </li>
          <li>
            <Link 
              to="/settings" 
              className={isActive('/settings') ? 'active' : ''}
            >
              Settings
            </Link>
          </li>
          <li>
            <button 
              onClick={handleLogout}
              className="btn btn-outline"
              style={{ width: '100%', marginTop: '1rem' }}
            >
              Logout
            </button>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;