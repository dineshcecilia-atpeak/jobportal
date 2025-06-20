import React from 'react';
import HomeNavbar from '../components/HomeNavbar.tsx';

import InfoSection from '../components/InfoSection.tsx';
import HowItWorks from '../components/CandiateHowItWorks.tsx';
import Testimonials from '../components/Testimonials.tsx';

import Footer from '../components/Footer.tsx';
import HeroSection from '../components/CandidateHeroSection.tsx';

const CandidateHome: React.FC = () => {
  return (
    <div>
    <HomeNavbar />
    <HeroSection/>
    <HowItWorks />
    <InfoSection />
    <Testimonials />
   <Footer/>
</div>
  );
};

export default CandidateHome;
