import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; // Import the custom hook

function Navbar() {
  const { isLoggedIn, isAdmin, logout } = useAuth(); // Get state and functions from context
  const navigate = useNavigate();

  const handleLogout = () => {
    logout(); // Use the context logout function
    navigate('/login');
  };

  // No changes to styles needed...
  const navStyle = { /* ... */ };
  const linkStyle = { /* ... */ };
  const brandStyle = { /* ... */ };
  const buttonStyle = { /* ... */ };

  return (
    <nav style={navStyle}>
      <Link to="/issues" style={brandStyle}>CivicReport</Link>
      <div>
        <Link to="/issues" style={linkStyle}>All Issues</Link>
        {isLoggedIn && !isAdmin && <Link to="/report-issue" style={linkStyle}>Report Issue</Link>}
        {isLoggedIn && !isAdmin && <Link to="/my-issues" style={linkStyle}>My Issues</Link>}
        {isLoggedIn && isAdmin && <Link to="/admin" style={linkStyle}>Admin Dashboard</Link>}
      </div>
      <div>
        {isLoggedIn ? (
          <button onClick={handleLogout} style={buttonStyle}>Logout</button>
        ) : (
          <>
            <Link to="/login" style={linkStyle}>Login</Link>
            <Link to="/register" style={linkStyle}>Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;