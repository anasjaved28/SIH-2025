import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';

function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const navigate = useNavigate();

  // Function to check token and update auth state
  const checkAuthState = () => {
    const token = localStorage.getItem('token');
    if (token) {
      setIsLoggedIn(true);
      try {
        const decodedToken = jwtDecode(token);
        setIsAdmin(decodedToken.role === 'admin');
      } catch (error) {
        // If token is invalid, treat as logged out
        handleLogout();
      }
    } else {
      setIsLoggedIn(false);
      setIsAdmin(false);
    }
  };

  // Check auth state on initial load
  useEffect(() => {
    checkAuthState();
    // Listen for storage changes (e.g., login/logout in other tabs)
    window.addEventListener('storage', checkAuthState);
    return () => window.removeEventListener('storage', checkAuthState);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    // Manually trigger the storage event to ensure immediate UI update
    window.dispatchEvent(new Event("storage")); 
    navigate('/login');
  };

  const navStyle = { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 2rem', background: '#fff', borderBottom: '1px solid #eee', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' };
  const linkStyle = { textDecoration: 'none', color: '#333', margin: '0 1rem', fontWeight: '500' };
  const brandStyle = { ...linkStyle, fontSize: '1.5rem', fontWeight: 'bold' };
  const buttonStyle = { padding: '0.5rem 1rem', border: 'none', background: '#dc3545', color: 'white', cursor: 'pointer', borderRadius: '5px' };

  return (
    <nav style={navStyle}>
      <Link to="/" style={brandStyle}>CivicReport</Link>
      <div>
        <Link to="/" style={linkStyle}>All Issues</Link>
        {isLoggedIn && !isAdmin && <Link to="/report-issue" style={linkStyle}>Report Issue</Link>}
        {isLoggedIn && !isAdmin && <Link to="/my-issues" style={linkStyle}>My Issues</Link>}
        {/* The Admin link is now conditionally rendered */}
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

