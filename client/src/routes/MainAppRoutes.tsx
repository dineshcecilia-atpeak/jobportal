import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from '../pages/LandingPage';
import CandidateHome from '../pages/CandidateHome'; // adjust path as needed
import CompanyProfilePage from '../pages/CompanyProfilePage'; // adjust path as needed
import CompanyHome from '../pages/CompanyHome'; // adjust path as needed
import CompanyStats from '../pages/CompanyStats'; // adjust path as needed
import PublicCompanyProfileWrapper from '../pages/PublicCompanyProfileWrapper'; // adjust path as needed
import CreateBranch from '../pages/CreateBranch'; // adjust path as needed
const MainAppRoutes: React.FC = () => {

  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/candidate/home" element={<CandidateHome />} />
        <Route path="/company/profile/:id" element={<CompanyProfilePage />} />
        <Route path="/company/home" element={<CompanyHome />} />
        <Route path="/company/stats" element={<CompanyStats />} />
        <Route path="/company/:id" element={<PublicCompanyProfileWrapper />} />
        <Route path="/company/createbranch" element={<CreateBranch />} />

      </Routes>
    </Router>
  );
};

export default MainAppRoutes;
