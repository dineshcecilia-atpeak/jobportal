import React from "react";
import { Card } from "@/components/ui/card";
import { FiLink } from "react-icons/fi";
import { Button } from "@/components/ui/button";

interface CompanyProfile {
  company_id: number;
   branch_status?: string;  
  company_name: string;
  branch_name?: string;
  industry_type: string[];
  profile_pic?: string;
  website: string;
  company_description: string;
  city: string;
  state: string;
  country: string;
  address: string;
  created_at: string;
  updated_at: string;
  achievements?: string;
  linkedin_url?: string;
  twitter_url?: string;
  company_photos?: string[];
  manager_name?: string;
  contact_number?: string;
  contact_email?: string;
  pin_code?: string;
  company_contact_person?: string;
}

interface Props {
  profile: CompanyProfile;
}

const CompanyProfileViewPublic: React.FC<Props> = ({ profile }) => {
  const profilePicUrl = profile.profile_pic
    ? profile.profile_pic.startsWith("http")
      ? profile.profile_pic
      : `http://localhost:3000${profile.profile_pic}`
    : null;

  const achievements = typeof profile.achievements === "string"
    ? profile.achievements.split(",").map((ach) => ach.trim())
    : Array.isArray(profile.achievements)
      ? profile.achievements
      : [];

  return (
    <section className="min-h-screen py-6 px-4">
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col lg:flex-row">
        {/* Sidebar */}
        <aside className="bg-[#0097b2] text-white w-full lg:w-72 flex flex-col items-center p-8 space-y-6">
          {profilePicUrl ? (
            <img
              src={profilePicUrl}
              alt="Company Logo"
              className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-lg"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = "/default-company-logo.png";
              }}
            />
          ) : (
            <div className="w-32 h-32 rounded-full bg-[#006a7f] flex items-center justify-center text-6xl font-bold shadow-lg">
              {profile.company_name?.charAt(0)}
            </div>
          )}

          <a
            href={profile.website}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white text-[#0097b2] px-4 py-2 rounded-lg shadow-md text-sm font-semibold hover:bg-blue-100 transition"
          >
            {profile.website}
          </a>

          <div className="text-white text-sm space-y-4 w-full">
            <div>
              <h3 className="font-semibold text-base mb-1">Address</h3>
              <p className="text-blue-100">{profile.address}</p>
            </div>
            <div>
              <h3 className="font-semibold text-base mb-1">Industry Type</h3>
              <p className="text-blue-100">{profile.industry_type?.join(" / ")}</p>
            </div>
          </div>

          <Button
            onClick={() => {
              const url = `${window.location.origin}/company/${profile.company_id}`;
              navigator.clipboard.writeText(url);
              alert("Profile link copied to clipboard!");
            }}
            className="!bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg shadow-md transition flex items-center justify-center gap-2 mt-6"
          >
            <FiLink /> Copy Public Link
          </Button>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-10 space-y-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-1">
              {profile.company_name}
            </h1>
            {profile.branch_name && (
              <p className="text-sm text-gray-500 mb-2">
                Branch: {profile.branch_name}
              </p>
            )}
            <p className="text-sm text-gray-500 mb-4">
              {profile.city}, {profile.state}, {profile.country}
            </p>
          </div>

          <Card className="p-6 shadow-lg rounded-xl space-y-6">
            <h2 className="text-2xl font-semibold border-b pb-2">About</h2>
            <p className="text-gray-700 text-justify leading-relaxed">
              {profile.company_description}
            </p>
          </Card>

          <Card className="p-6 shadow-lg rounded-xl space-y-6">
            <h2 className="text-xl font-semibold border-b pb-2">Details</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <strong>Manager:</strong>{" "}
                <span className="text-gray-700">{profile.manager_name || "N/A"}</span>
              </div>
              <div>
                <strong>Contact Email:</strong>{" "}
                <span className="text-gray-700">{profile.contact_email || "N/A"}</span>
              </div>
              <div>
                <strong>Contact No:</strong>{" "}
                <span className="text-gray-700">{profile.contact_number || "N/A"}</span>
              </div>
              <div>
                <strong>Contact Person:</strong>{" "}
                <span className="text-gray-700">{profile.company_contact_person || "N/A"}</span>
              </div>
              <div>
                <strong>PIN Code:</strong>{" "}
                <span className="text-gray-700">{profile.pin_code || "N/A"}</span>
              </div>
            </div>
          </Card>

          {achievements.length > 0 && (
            <div>
              <h2 className="text-xl font-semibold mb-4 border-b pb-2">Achievements</h2>
              <ul className="list-disc list-inside text-gray-800 space-y-1">
                {achievements.map((achievement, i) => (
                  <li key={i}>{achievement}</li>
                ))}
              </ul>
            </div>
          )}


          {(profile.linkedin_url || profile.twitter_url) && (
            <Card className="p-6 shadow-lg rounded-xl space-y-4">
              <h2 className="text-xl font-semibold border-b pb-2">Social Links</h2>
              <div className="flex gap-6 text-sm">
                {profile.linkedin_url && (
                  <a
                    href={profile.linkedin_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-700 hover:underline"
                  >
                    LinkedIn
                  </a>
                )}
                {profile.twitter_url && (
                  <a
                    href={profile.twitter_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 hover:underline"
                  >
                    Twitter
                  </a>
                )}
              </div>
            </Card>
          )}

          {profile.company_photos?.length > 0 && (
            <Card className="p-6 shadow-lg rounded-xl space-y-4">
              <h2 className="text-xl font-semibold border-b pb-2">Photos</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {profile.company_photos.map((photo, index) => (
                  <img
                    key={index}
                    src={
                      photo.startsWith("http")
                        ? photo
                        : `http://localhost:3000/uploads/company_photos/${photo}`
                    }
                    alt={`Photo ${index + 1}`}
                    className="w-full h-48 object-cover rounded-lg shadow-md"
                  />
                ))}
              </div>
            </Card>
          )}
        </main>
      </div>
    </section>
  );
};

export default CompanyProfileViewPublic;
