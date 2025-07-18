import React from 'react';
import CompanyNavbar from '../components/CompanyNavbar.tsx';
import Footer from '../components/Footer.tsx';
import HeadquarterProfile from '../components/HeadquarterProfile.tsx';

const HeadquarterProfilePage: React.FC = () => {
  return (
    <div>
    <CompanyNavbar />
    <HeadquarterProfile />
 
    <Footer />
    
    
</div>
  );
};

export default HeadquarterProfilePage;
