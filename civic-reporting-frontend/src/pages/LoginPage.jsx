import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api';

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await api.post('/api/auth/login', { email, password });
      localStorage.setItem('token', response.data.token);
      window.dispatchEvent(new Event("storage")); // Notify other components of login
      
      // --- THE CHANGE IS HERE ---
      // Redirect to the new issues page instead of the root
      navigate('/issues'); 
    } catch (err) {
      setError('Login failed. Please check your credentials.');
    }
  };
  
  const formContainerStyle = { 
    maxWidth: '400px', 
    margin: '5rem auto', 
    padding: '2rem', 
    border: '1px solid #ddd', 
    borderRadius: '8px', 
    background: '#fff', 
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)' 
  };
  const inputStyle = { 
    width: '100%', 
    padding: '0.75rem', 
    marginBottom: '1rem', 
    boxSizing: 'border-box', 
    borderRadius: '4px', 
    border: '1px solid #ccc' 
  };
  const buttonStyle = { 
    width: '100%', 
    padding: '0.75rem', 
    background: '#007bff', 
    color: 'white', 
    border: 'none', 
    borderRadius: '5px', 
    cursor: 'pointer',
    fontSize: '1rem'
  };

  return (
    <div style={formContainerStyle}>
      <h2 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>Login</h2>
      <form onSubmit={handleLogin}>
        <label htmlFor="email">Email</label>
        <input 
          id="email"
          type="email" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
          required 
          style={inputStyle} 
        />
        <label htmlFor="password">Password</label>
        <input 
          id="password"
          type="password" 
          value={password} 
          onChange={(e) => setPassword(e.target.value)} 
          required 
          style={inputStyle} 
        />
        {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}
        <button type="submit" style={buttonStyle}>Login</button>
      </form>
      <p style={{ marginTop: '1rem', textAlign: 'center' }}>
        Don't have an account? <Link to="/register">Register here</Link>
      </p>
    </div>
  );
}

export default LoginPage;

