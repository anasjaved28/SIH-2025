import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Import all the page components
import LoginPage from './pages/LoginPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import AllIssuesPage from './pages/AllIssuesPage.jsx';
import MyIssuesPage from './pages/MyIssuesPage.jsx';
import ReportIssuePage from './pages/ReportIssuePage.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';

// Import reusable components
import Navbar from './components/Navbar.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import AdminRoute from './components/AdminRoute.jsx';

function App() {
  return (
    <Router>
      <Navbar />
      
      <main>
        <Routes>
          {/* --- THE CHANGES ARE HERE --- */}
          {/* The root path now defaults to the Register page */}
          <Route path="/" element={<RegisterPage />} />
          
          {/* The "All Issues" page now has its own dedicated route */}
          <Route path="/issues" element={<AllIssuesPage />} />
          
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Protected Routes */}
          <Route 
            path="/my-issues" 
            element={<ProtectedRoute><MyIssuesPage /></ProtectedRoute>} 
          />
          <Route 
            path="/report-issue" 
            element={<ProtectedRoute><ReportIssuePage /></ProtectedRoute>} 
          />
          
          {/* Protected Admin Route */}
          <Route 
            path="/admin" 
            element={<AdminRoute><AdminDashboard /></AdminRoute>} 
          />
        </Routes>
      </main>
    </Router>
  );
}

export default App;

