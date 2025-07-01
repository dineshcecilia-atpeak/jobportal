import React from 'react';
import CompanyNavbar from '../components/CompanyNavbar.tsx';
import Branches from "@/components/Branches.tsx";

import Footer from '../components/Footer.tsx';
import CompanyHeroSection from '../components/CompanyHeroSection.tsx';

const CandidateHome: React.FC = () => {
  return (
    <div>
    <CompanyNavbar />
    <CompanyHeroSection/>
    <Branches />
   <Footer/>
</div>
  );
};

export default CandidateHome;
