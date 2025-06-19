import React from 'react';
import HomeNavbar from '../components/HomeNavbar.tsx';
import Footer from '../components/Footer.tsx';
import CompanyProfile from '../components/CompanyProfile.tsx';
import ProfilePage from '../components/ProfilePage.tsx';


const CompanyProfilePage: React.FC = () => {
  return (
    <div>
    <HomeNavbar />
    <CompanyProfile />
    <Footer />
    
    
</div>
  );
};

export default CompanyProfilePage;
