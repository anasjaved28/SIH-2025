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

  if (loading) return <p className="loading">Loading dashboard...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div className="admin-container">
      <h1 className="dashboard-title">Admin Dashboard</h1>
      <table className="dashboard-table">
        <thead>
          <tr>
            <th className="table-header">Title</th>
            <th className="table-header">Reported By</th>
            <th className="table-header">Location</th>
            <th className="table-header">Status</th>
            <th className="table-header">Actions</th>
          </tr>
        </thead>
        <tbody>
          {issues.map(issue => (
            <tr key={issue._id} className="table-row">
              <td className="table-cell">{issue.title}</td>
              <td className="table-cell">{issue.user ? issue.user.name : 'N/A'}</td>
              <td className="table-cell">
                {issue.location && issue.location.coordinates ? (
                  <a 
                    href={`https://www.google.com/maps?q=${issue.location.coordinates[1]},${issue.location.coordinates[0]}`}
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="map-link"
                  >
                    View on Map
                  </a>
                ) : (
                  'No location'
                )}
              </td>
              <td className="table-cell">
                <select 
                  value={issue.status} 
                  onChange={(e) => handleStatusChange(issue._id, e.target.value)}
                  className="status-select"
                >
                  <option value="pending">Pending</option>
                  <option value="in-progress">In Progress</option>
                  <option value="resolved">Resolved</option>
                </select>
              </td>
              <td className="table-cell">
                <button onClick={() => handleDelete(issue._id)} className="delete-btn">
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
