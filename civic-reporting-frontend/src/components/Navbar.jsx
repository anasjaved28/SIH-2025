import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';

function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const navigate = useNavigate();

  const checkAuthState = () => {
    const token = localStorage.getItem('token');
    if (token) {
      setIsLoggedIn(true);
      try {
        const decodedToken = jwtDecode(token);
        setIsAdmin(decodedToken.role === 'admin');
      } catch (error) {
        handleLogout();
      }
    } else {
      setIsLoggedIn(false);
      setIsAdmin(false);
    }
  };

  useEffect(() => {
    checkAuthState();
    window.addEventListener('storage', checkAuthState);
    return () => window.removeEventListener('storage', checkAuthState);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    window.dispatchEvent(new Event("storage")); 
    navigate('/login');
  };

  const navStyle = { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 2rem', background: '#fff', borderBottom: '1px solid #eee', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' };
  const linkStyle = { textDecoration: 'none', color: '#333', margin: '0 1rem', fontWeight: '500' };
  const brandStyle = { ...linkStyle, fontSize: '1.5rem', fontWeight: 'bold' };
  const buttonStyle = { padding: '0.5rem 1rem', border: 'none', background: '#dc3545', color: 'white', cursor: 'pointer', borderRadius: '5px' };

  return (
    <nav style={navStyle}>
      {/* --- UPDATED LINK: Points to /issues instead of / --- */}
      <Link to="/issues" style={brandStyle}>CivicReport</Link>
      <div>
        {/* --- UPDATED LINK: Points to /issues instead of / --- */}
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

