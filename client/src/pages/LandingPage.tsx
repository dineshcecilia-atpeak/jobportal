import React from 'react';

import Navbar from '../components/Navbar.tsx';

import InfoSection from '../components/InfoSection.tsx';
import HowItWorks from '../components/CandiateHowItWorks.tsx';
import Testimonials from '../components/Testimonials.tsx';

import Footer from '../components/Footer.tsx';
import HeroSection from '../components/CandidateHeroSection.tsx';

const LandingPage: React.FC = () => {
  return (
    <div>
    <Navbar />
    <HeroSection/>
    <HowItWorks />
    <InfoSection />
    <Testimonials />
   <Footer/>
</div>
  );
};

export default LandingPage;
