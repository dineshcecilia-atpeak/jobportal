import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from '../pages/LandingPage';
import CandidateHome from '../pages/CandidateHome'; // adjust path as needed

const MainAppRoutes: React.FC = () => {

  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/candidate/home" element={<CandidateHome />} />
      </Routes>
    </Router>
  );
};

export default MainAppRoutes;
