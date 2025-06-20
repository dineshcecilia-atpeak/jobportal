import React from 'react';
import CompanyNavbar from '../components/CompanyNavbar.tsx';
import Footer from '../components/Footer.tsx';
import CompanyProfile from '../components/CompanyProfile.tsx';
import ProfilePage from '../components/ProfilePage.tsx';


const CompanyProfilePage: React.FC = () => {
  return (
    <div>
    <CompanyNavbar />
    <CompanyProfile />
    <Footer />
    
    
</div>
  );
};

export default CompanyProfilePage;
