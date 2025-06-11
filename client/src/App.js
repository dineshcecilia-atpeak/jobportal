// =====FILE COMMENT BEGINS=====
//  1. Developer Name: Kashyap Kotak
//  2. Developer Email ID: kashyap@quixilinx.com
//  3. File Description: Main React component configuring client-side routing and mounting pages such as LoginPage, Dashboard, and Job pages.
//  4. Routes:
//     1. /login - LoginPage component for user login
//     2. /dashboard - Dashboard component (protected page placeholder)
//     3. / - Public job listing page placeholder
//  5. Date Created: 04/06/2025
//  6. Date Modified: 04/06/2025
//  7. Version number: 1.0
//  8. Current version Developer Name: Kashyap Kotak
//  9. Current version Developer Email ID: kashyap@quixilinx.com
// 10. Current version description: Basic routing setup for app navigation.
// =====FILE COMMENT ENDS======

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
// import Dashboard from './pages/Dashboard'; // Placeholder

function App() {
  const isAuthenticated = !!localStorage.getItem('token');

  return (
    <Router>
      <Routes>
        <Route path="/" element={<div>Job Listings (public page)</div>} />
        <Route path="/login" element={<LoginPage />} />
        <Route 
          path="/dashboard" 
          element={isAuthenticated ? <div>Dashboard Page (protected)</div> : <Navigate to="/login" />} 
        />
      </Routes>
    </Router>
  );
}

export default App;
