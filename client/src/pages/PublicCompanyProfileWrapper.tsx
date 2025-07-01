import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import PublicCompanyProfile from "../components/PublicCompanyProfile";
import HomeNavbar from '../components/HomeNavbar.tsx';
import Footer from '../components/Footer.tsx';
import ReviewDashboard from '../components/ReviewDashboard.tsx';

const PublicCompanyProfileWrapper: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCompany = async () => {
            try {
                const res = await fetch(`http://localhost:3000/api/profiles/${id}`);
                const data = await res.json();
                setProfile(data);
            } catch (err) {
                console.error("Error fetching company profile:", err);
            } finally {
                setLoading(false);
            }
        };

        if (id) fetchCompany();
    }, [id]);

    if (loading) return <p className="p-4">Loading company profile...</p>;
    if (!profile) return <p className="p-4 text-red-500">Company not found.</p>;

    return (
        <div>
            <HomeNavbar />

            <PublicCompanyProfile profile={profile} />
            <ReviewDashboard />

            <Footer />


        </div>
    );

};

export default PublicCompanyProfileWrapper;
