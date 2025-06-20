import React from 'react';
import CompanyNavbar from '../components/CompanyNavbar.tsx';

import InfoSection from '../components/InfoSection.tsx';
import CompanyHowItWorks from '../components/CompanyHowItWorks.tsx';
import Testimonials from '../components/Testimonials.tsx';

import Footer from '../components/Footer.tsx';
import CompanyHeroSection from '../components/CompanyHeroSection.tsx';

const CandidateHome: React.FC = () => {
  return (
    <div>
    <CompanyNavbar />
    <CompanyHeroSection/>
    <CompanyHowItWorks />
    <InfoSection />
    <Testimonials />
   <Footer/>
</div>
  );
};

export default CandidateHome;
