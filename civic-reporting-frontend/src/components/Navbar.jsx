import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Navbar() {
  const { isLoggedIn, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/issues" className="navbar-brand">CivicReport</Link>
        
        <div className="navbar-links">
          <Link to="/issues">All Issues</Link>
          {isLoggedIn && !isAdmin && <Link to="/report-issue">Report Issue</Link>}
          {isLoggedIn && !isAdmin && <Link to="/my-issues">My Issues</Link>}
          {isLoggedIn && isAdmin && <Link to="/admin">Admin Dashboard</Link>}
        </div>
        
        <div className="navbar-auth">
          {isLoggedIn ? (
            <button onClick={handleLogout} className="btn btn-danger">Logout</button>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;