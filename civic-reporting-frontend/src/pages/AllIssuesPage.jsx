import React, { useState, useEffect } from 'react';
import api from '../api';

function AllIssuesPage() {
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchIssues = async () => {
      try {
        const response = await api.get('/api/issues');
        setIssues(response.data.data);
      } catch (err) {
        setError('Failed to load issues.');
      } finally {
        setLoading(false);
      }
    };

    fetchIssues();
  }, []); // The empty array ensures this effect runs only once on mount

  const containerStyle = { 
    maxWidth: '1200px', 
    margin: '2rem auto', 
    padding: '0 1rem' 
  };
  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '1.5rem',
  };
  const cardStyle = {
    border: '1px solid #ddd',
    borderRadius: '8px',
    padding: '1rem',
    background: '#fff',
    boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
  };
  const imgStyle = {
    width: '100%',
    height: '200px',
    objectFit: 'cover',
    borderRadius: '4px',
    marginBottom: '1rem',
  };
  const statusStyle = (status) => ({
    padding: '0.25rem 0.5rem',
    borderRadius: '12px',
    fontSize: '0.8rem',
    fontWeight: 'bold',
    color: '#fff',
    background: status === 'resolved' ? '#28a745' : status === 'in-progress' ? '#ffc107' : '#6c757d',
  });

  if (loading) return <p style={{ textAlign: 'center', marginTop: '2rem' }}>Loading issues...</p>;
  if (error) return <p style={{ color: 'red', textAlign: 'center', marginTop: '2rem' }}>{error}</p>;

  return (
    <div style={containerStyle}>
      <h1 style={{ textAlign: 'center', marginBottom: '2rem' }}>All Reported Civic Issues</h1>
      {issues.length === 0 ? (
        <p style={{ textAlign: 'center' }}>No issues have been reported yet.</p>
      ) : (
        <div style={gridStyle}>
          {issues.map(issue => (
            <div key={issue._id} style={cardStyle}>
              {issue.photo && issue.photo.url && (
                <img src={issue.photo.url} alt={issue.title} style={imgStyle} />
              )}
              <h3>{issue.title}</h3>
              <p>{issue.description}</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem' }}>
                <p>Status: <span style={statusStyle(issue.status)}>{issue.status}</span></p>
                <small>Reported on: {new Date(issue.createdAt).toLocaleDateString()}</small>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AllIssuesPage;

