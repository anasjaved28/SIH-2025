import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api';

function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await api.post('/api/auth/register', { name, email, password });
      alert('Registration successful! Please log in.');
      navigate('/login');
    } catch (err) {
      setError('Registration failed. The email might already be in use.');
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
      <h2 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>Create an Account</h2>
      <form onSubmit={handleRegister}>
        <label htmlFor="name">Name</label>
        <input 
          id="name"
          type="text" 
          value={name} 
          onChange={(e) => setName(e.target.value)} 
          required 
          style={inputStyle} 
        />
        <label htmlFor="email">Email</label>
        <input 
          id="email"
          type="email" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
          required 
          style={inputStyle} 
        />
        <label htmlFor="password">Password (min 6 characters)</label>
        <input 
          id="password"
          type="password" 
          value={password} 
          onChange={(e) => setPassword(e.target.value)} 
          required 
          minLength="6" 
          style={inputStyle} 
        />
        {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}
        <button type="submit" style={buttonStyle}>Register</button>
      </form>
      <p style={{ marginTop: '1rem', textAlign: 'center' }}>
        Already have an account? <Link to="/login">Login here</Link>
      </p>
    </div>
  );
}

export default RegisterPage;

