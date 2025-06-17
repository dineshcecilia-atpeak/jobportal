import React, { useEffect, useState } from "react";
import axios from "axios";

interface CompanyProfile {
  company_id: number;
  location: string;
  profile_pic: string;
  website: string;
  company_description: string;
  industry_type: string;
  created_at: string;
  updated_at: string;
}

const CompanyProfile: React.FC = () => {
  const [profile, setProfile] = useState<CompanyProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>("");

  const companyId = 1; // You can make this dynamic with useParams() if needed

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await axios.get<CompanyProfile>(
          `http://localhost:3000/api/profiles/${companyId}`
        );
        setProfile(response.data);
      } catch (err) {
        setError("Failed to load profile.");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [companyId]);

  if (loading) return <div className="text-center mt-10">Loading profile...</div>;
  if (error) return <div className="text-red-500 text-center mt-10">{error}</div>;
  if (!profile) return <div className="text-center mt-10">No profile found.</div>;

  return (
    <div className="max-w-4xl mx-auto mt-10 p-6 bg-white shadow-lg rounded-lg">
      <div className="flex flex-col md:flex-row items-center gap-6">
        {profile.profile_pic && (
          <img
            src={profile.profile_pic}
            alt="Profile"
            className="w-40 h-40 rounded-full object-cover shadow"
          />
        )}
        <div className="flex-1">
          <h2 className="text-3xl font-bold mb-2">Company #{profile.company_id}</h2>
          <p className="text-gray-600 mb-1">
            <strong>Location:</strong> {profile.location || "N/A"}
          </p>
          <p className="text-gray-600 mb-1">
            <strong>Website:</strong>{" "}
            {profile.website ? (
              <a href={profile.website} className="text-blue-600 underline" target="_blank">
                {profile.website}
              </a>
            ) : (
              "N/A"
            )}
          </p>
          <p className="text-gray-600 mb-1">
            <strong>Industry:</strong> {profile.industry_type || "N/A"}
          </p>
          <p className="text-gray-600 mt-2">
            <strong>Description:</strong><br /> {profile.company_description || "N/A"}
          </p>
        </div>
      </div>

      <div className="mt-6 text-sm text-gray-500">
        <p>Created at: {new Date(profile.created_at).toLocaleString()}</p>
        <p>Last updated: {new Date(profile.updated_at).toLocaleString()}</p>
      </div>
    </div>
  );
};

export default CompanyProfile;
