import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from '../pages/LandingPage';
import CandidateHome from '../pages/CandidateHome'; 
import CompanyProfilePage from '../pages/CompanyProfilePage'; 
import CompanyHome from '../pages/CompanyHome'; 
import CompanyStats from '../pages/CompanyStats';
import PublicCompanyProfileWrapper from '../pages/PublicCompanyProfileWrapper'; 
import CreateBranch from '../pages/CreateBranch'; 
import OnboardingCompanyProfile from '../pages/OnboardingCompanyProfile'; 
import LoginCompany from '../pages/LoginCompany';


const MainAppRoutes: React.FC = () => {

  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/candidate/home" element={<CandidateHome />} />
        <Route path="/company/:company_id/home" element={<CompanyHome />} />
        <Route path="/company/:company_id/profile" element={<CompanyProfilePage />} />
        <Route path="/company/:company_id/stats" element={<CompanyStats />} />
        <Route path="/company/:company_id/public" element={<PublicCompanyProfileWrapper />} />
        <Route path="/company/:company_id/createbranch" element={<CreateBranch />} />
        <Route path="/company/:company_id/onboarding" element={<OnboardingCompanyProfile />} />
        <Route path="/auth/company/login" element={<LoginCompany />} />

      </Routes>
    </Router>
  );
};

export default MainAppRoutes;
