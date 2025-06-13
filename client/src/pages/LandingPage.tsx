import React from 'react';
import HomeNavbar from '../components/HomeNavbar.tsx';
import Navbar from '../components/Navbar.tsx';

import InfoSection from '../components/InfoSection.tsx';
import HowItWorks from '../components/HowItWorks.tsx';
import Testimonials from '../components/Testimonials.tsx';

import Footer from '../components/Footer.tsx';
import HeroSection from '../components/HeroSection.tsx';

const LandingPage: React.FC = () => {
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

export default LandingPage;
