import React from 'react';
import { Navigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';

const AdminRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  
  // 1. First, check if the user is logged in at all
  if (!token) {
    // If no token, redirect to the login page
    return <Navigate to="/login" />;
  }

  try {
    // 2. Decode the token to inspect its contents (the "payload")
    const decodedToken = jwtDecode(token);
    
    // 3. Check if the decoded token has a role of 'admin'
    if (decodedToken.role === 'admin') {
      // If they are an admin, render the page they were trying to access
      return children;
    } else {
      // If they are a regular user, redirect them to the homepage
      return <Navigate to="/" />;
    }
  } catch (error) {
    // 4. If the token is invalid or expired, jwtDecode will throw an error.
    // In this case, treat them as logged out and redirect to login.
    console.error("Invalid token:", error);
    return <Navigate to="/login" />;
  }
};

export default AdminRoute;
