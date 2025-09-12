import React, { useState, useEffect } from 'react';
import api from '../api';

function AdminDashboard() {
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Function to fetch all issues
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

  // Fetch issues when the component mounts
  useEffect(() => {
    fetchAllIssues();
  }, []);

  // Function to handle status updates
  const handleStatusChange = async (issueId, newStatus) => {
    try {
      await api.put(`/api/issues/${issueId}`, { status: newStatus });
      // Refresh the list of issues to show the change
      fetchAllIssues(); 
    } catch (err) {
      alert('Failed to update status.');
    }
  };

  // Function to handle issue deletion
  const handleDelete = async (issueId) => {
    // Add a confirmation step to prevent accidental deletion
    if (window.confirm('Are you sure you want to delete this issue? This action cannot be undone.')) {
      try {
        await api.delete(`/api/issues/${issueId}`);
        // Refresh the list of issues
        fetchAllIssues();
      } catch (err) {
        alert('Failed to delete issue.');
      }
    }
  };

  // Styles
  const containerStyle = { maxWidth: '1200px', margin: '2rem auto', padding: '0 1rem' };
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
      {issues.length === 0 ? (
        <p style={{ textAlign: 'center' }}>No issues to display.</p>
      ) : (
        <table style={tableStyle}>
          <thead>
            <tr>
              <th style={thStyle}>Title</th>
              <th style={thStyle}>Description</th>
              <th style={thStyle}>Reported By</th>
              <th style={thStyle}>Status</th>
              <th style={thStyle}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {issues.map(issue => (
              <tr key={issue._id}>
                <td style={tdStyle}>{issue.title}</td>
                <td style={tdStyle}>{issue.description}</td>
                <td style={tdStyle}>{issue.user ? issue.user.name : 'N/A'}</td>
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
      )}
    </div>
  );
}

export default AdminDashboard;

