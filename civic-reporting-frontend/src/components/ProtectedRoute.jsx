import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  
  if (!token) {
    // If no token is found in local storage, redirect the user to the login page
    return <Navigate to="/login" />;
  }
  
  // If a token exists, render the component that was passed as a child
  return children;
};

export default ProtectedRoute;

