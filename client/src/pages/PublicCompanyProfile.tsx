import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import CompanyProfileViewPublic from "../components/CompanyProfileViewPublic";

const PublicCompanyProfile: React.FC = () => {
  const { company_id } = useParams<{ company_id: string }>();
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await fetch(`http://localhost:3000/api/profiles/${company_id}`);
        if (!res.ok) throw new Error("Company not found");
        const data = await res.json();
        setProfile(data);
      } catch (err: any) {
        setError(err.message);
      }
    };

    fetchProfile();
  }, [company_id]);

  if (error) return <div className="text-red-500 mt-10 text-center">{error}</div>;
  if (!profile) return <div className="mt-10 text-center">Loading profile...</div>;

  return <CompanyProfileViewPublic profile={profile} />;
};

export default PublicCompanyProfile;
