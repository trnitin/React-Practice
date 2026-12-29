import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../contexts/Auth-context'; // Adjust the import path

const ProtectedRoute = () => {
  const { user } = useAuth(); // Get the user object from your context

  if (!user) {
    // If there is no user logged in, redirect them immediately to the home page (or a login page)
    return <Navigate to="/" replace />;
  }

  // If the user IS logged in, render the child routes (the Outlet renders the <Cart /> component)
  return <Outlet />;
};

export default ProtectedRoute;
