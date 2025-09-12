import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

function ReportIssuePage() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  // --- FIX: Add state for category ---
  const [category, setCategory] = useState('pothole'); // Default to a valid option
  const [image, setImage] = useState(null);
  const [location, setLocation] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          });
        },
        (err) => {
          setError('Could not get location. Please enable location services in your browser.');
        }
      );
    } else {
      setError('Geolocation is not supported by this browser.');
    }
  }, []);

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!location) {
      setError('Cannot submit without location data. Please wait or enable location services.');
      return;
    }
    if (!image) {
      setError('Please upload an image for the issue.');
      return;
    }
    
    setLoading(true);
    setError('');

    const formData = new FormData();
    formData.append('title', title);
    formData.append('description', description);
    // --- FIX: Add the selected category to the form data ---
    formData.append('category', category);
    formData.append('latitude', location.latitude);
    formData.append('longitude', location.longitude);
    formData.append('image', image);

    try {
      await api.post('/api/issues', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      alert('Issue reported successfully!');
      navigate('/my-issues');
    } catch (err) {
      setError('Failed to submit issue. Please try again.');
    } finally {
      setLoading(false);
    }
  };
  
  const formContainerStyle = { 
    maxWidth: '500px', 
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
    fontSize: '1rem',
    opacity: loading ? 0.7 : 1
  };

  return (
    <div style={formContainerStyle}>
      <h2 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>Report a New Issue</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="title">Title</label>
        <input 
          id="title"
          type="text" 
          value={title} 
          onChange={(e) => setTitle(e.target.value)} 
          required 
          style={inputStyle} 
        />
        <label htmlFor="description">Description</label>
        <textarea 
          id="description"
          value={description} 
          onChange={(e) => setDescription(e.target.value)} 
          required 
          style={{ ...inputStyle, minHeight: '100px', resize: 'vertical' }} 
        />
        
        {/* --- FIX: Add the category select dropdown to the form --- */}
        <label htmlFor="category">Category</label>
        <select
          id="category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
          style={inputStyle}
        >
          <option value="pothole">Pothole</option>
          <option value="streetlight">Streetlight</option>
          <option value="trash">Trash</option>
          <option value="water-logging">Water Logging</option>
          <option value="other">Other</option>
        </select>
        {/* --- END FIX --- */}
        
        <label htmlFor="image">Upload Photo</label>
        <input 
          id="image"
          type="file" 
          accept="image/*" 
          onChange={handleImageChange} 
          required 
          style={{ ...inputStyle, padding: '0.5rem' }} 
        />
        {location ? (
            <p style={{ fontSize: '0.9rem', color: '#555' }}>Location acquired successfully.</p>
        ) : (
            <p style={{ fontSize: '0.9rem', color: 'orange' }}>Acquiring location...</p>
        )}
        {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}
        <button type="submit" style={buttonStyle} disabled={loading}>
          {loading ? 'Submitting...' : 'Submit Report'}
        </button>
      </form>
    </div>
  );
}

export default ReportIssuePage;