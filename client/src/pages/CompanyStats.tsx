import React from 'react';
import CompanyNavbar from '../components/CompanyNavbar.tsx';
import Footer from '../components/Footer.tsx';
import ReviewDashboard from '../components/ReviewDashboard.tsx';
import ComAnalytics2 from '../components/ComAnalytics2.tsx';
import ComAnalytics from '../components/ComAnalytics.tsx';
const CompanyProfilePage: React.FC = () => {
  return (
    <div>
    <CompanyNavbar />
    <ComAnalytics />
    <ComAnalytics2 />
    <ReviewDashboard />
  
    <Footer />
    
    
</div>
  );
};

export default CompanyProfilePage;
