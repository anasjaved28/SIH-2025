import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Import all the page components
import LoginPage from './pages/LoginPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import AllIssuesPage from './pages/AllIssuesPage.jsx';
import MyIssuesPage from './pages/MyIssuesPage.jsx';
import ReportIssuePage from './pages/ReportIssuePage.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx'; // Import the new admin page

// Import reusable components
import Navbar from './components/Navbar.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import AdminRoute from './components/AdminRoute.jsx'; // Import the new admin route protector

function App() {
  return (
    <Router>
      <Navbar />
      
      <main>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<AllIssuesPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Protected Citizen Routes */}
          <Route 
            path="/my-issues" 
            element={
              <ProtectedRoute>
                <MyIssuesPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/report-issue" 
            element={
              <ProtectedRoute>
                <ReportIssuePage />
              </ProtectedRoute>
            } 
          />
          
          {/* Protected Admin Route */}
          <Route 
            path="/admin" 
            element={
              <AdminRoute>
                <AdminDashboard />
              </AdminRoute>
            } 
          />
        </Routes>
      </main>
    </Router>
  );
}

export default App;

