import React, { useState, useEffect } from 'react';
import api from '../api';

function AdminDashboard() {
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchAllIssues = async () => {
    try {
      setLoading(true);
      const response = await api.get('/api/issues');
      setIssues(response.data.data);
    } catch (err) {
      setError('Failed to load issues. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllIssues();
  }, []);

  const handleStatusChange = async (issueId, newStatus) => {
    try {
      await api.put(`/api/issues/${issueId}`, { status: newStatus });
      fetchAllIssues(); 
    } catch (err) {
      alert('Failed to update status.');
    }
  };

  const handleDelete = async (issueId) => {
    if (window.confirm('Are you sure you want to delete this issue?')) {
      try {
        await api.delete(`/api/issues/${issueId}`);
        fetchAllIssues();
      } catch (err) {
        alert('Failed to delete issue.');
      }
    }
  };

  const containerStyle = { maxWidth: '1400px', margin: '2rem auto', padding: '0 1rem' };
  const tableStyle = { width: '100%', borderCollapse: 'collapse', background: '#fff' };
  const thStyle = { padding: '1rem', borderBottom: '2px solid #ddd', textAlign: 'left', background: '#f8f9fa' };
  const tdStyle = { padding: '1rem', borderBottom: '1px solid #ddd', verticalAlign: 'middle' };
  const selectStyle = { padding: '0.5rem', borderRadius: '4px' };
  const deleteButtonStyle = { padding: '0.5rem 1rem', background: '#dc3545', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' };

  if (loading) return <p style={{ textAlign: 'center', marginTop: '2rem' }}>Loading dashboard...</p>;
  if (error) return <p style={{ color: 'red', textAlign: 'center', marginTop: '2rem' }}>{error}</p>;

  return (
    <div style={containerStyle}>
      <h1 style={{ textAlign: 'center', marginBottom: '2rem' }}>Admin Dashboard</h1>
      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={thStyle}>Title</th>
            <th style={thStyle}>Reported By</th>
            {/* --- NEW COLUMN ADDED HERE --- */}
            <th style={thStyle}>Location</th>
            <th style={thStyle}>Status</th>
            <th style={thStyle}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {issues.map(issue => (
            <tr key={issue._id}>
              <td style={tdStyle}>{issue.title}</td>
              <td style={tdStyle}>{issue.user ? issue.user.name : 'N/A'}</td>
              {/* --- NEW TABLE CELL ADDED HERE --- */}
              <td style={tdStyle}>
                {issue.location && issue.location.coordinates ? (
                  <a 
                    href={`https://www.google.com/maps?q=${issue.location.coordinates[1]},${issue.location.coordinates[0]}`}
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    View on Map
                  </a>
                ) : (
                  'No location'
                )}
              </td>
              <td style={tdStyle}>
                <select 
                  value={issue.status} 
                  onChange={(e) => handleStatusChange(issue._id, e.target.value)}
                  style={selectStyle}
                >
                  <option value="pending">Pending</option>
                  <option value="in-progress">In Progress</option>
                  <option value="resolved">Resolved</option>
                </select>
              </td>
              <td style={tdStyle}>
                <button onClick={() => handleDelete(issue._id)} style={deleteButtonStyle}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminDashboard;