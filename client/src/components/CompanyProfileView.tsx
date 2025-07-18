import React, { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FiLink } from "react-icons/fi";
import AOS from "aos";
import "aos/dist/aos.css";

interface CompanyProfile {
    company_id: number;
    company_name: string;
    branch_name?: string;
    branch_status?: string;  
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
    achievements?: string; // comma separated
    linkedin_url?: string;
    twitter_url?: string;
    company_photos?: string[]; // array of URLs
    manager_name?: string;
    contact_number?: string;
    contact_email?: string;
    pin_code?: string;
    company_contact_person?: string;


}

interface Props {
    profile: CompanyProfile;
    onEdit: () => void;
}

const CompanyProfileView: React.FC<Props> = ({ profile, onEdit }) => {
    const [activeTab, setActiveTab] = useState<"about" | "photos">("about");

    useEffect(() => {
        AOS.init({ duration: 1000, once: false });
    }, []);

    const profilePicUrl = profile.profile_pic
        ? profile.profile_pic.startsWith("http")
            ? profile.profile_pic
            : `http://localhost:3000${profile.profile_pic}`
        : null;


    return (
        <section className="min-h-screen py-6 px-0">
            <div className="w-full bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col lg:flex-row">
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


                    <h3 className="text-base font-semibold text-white mb-2">Website</h3>

                    <a
                        href={profile.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-white text-[#0097b2] px-4 py-2 rounded-lg shadow-md text-sm font-semibold hover:bg-blue-100 transition"
                    >
                        {profile.website}
                    </a>

                    <div className="text-white text-sm space-y-4 mt-6 w-full">
                        <div>
                            <h3 className="font-semibold text-base mb-1">Address</h3>
                            <p className="text-blue-100">{profile.address}</p>
                        </div>
                        <div>
                            <h3 className="font-semibold text-base mb-1">Branch</h3>
                            <p className="text-white">{profile.branch_name}</p>
                        </div>

                        <div>
                            <h3 className="font-semibold text-base mb-1">Industry Type</h3>
                            <p className="text-blue-100">{profile.industry_type?.join(" / ")}</p>
                        </div>
                    </div>

                    <div className="pt-4 flex flex-col gap-3 w-full">
                        <Button
                            onClick={onEdit}
                            className="!bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 rounded-lg shadow-md transition"
                        >
                            Edit Profile
                        </Button>
                        <Button
                            onClick={() => {
                                const url = `${window.location.origin}/company/${profile.company_id}`;
                                navigator.clipboard.writeText(url);
                                alert("Profile link copied to clipboard!");
                            }}
                            className="!bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg shadow-md transition flex items-center justify-center gap-2"
                        >
                            <FiLink /> Copy Public Link
                        </Button>
                    </div>
                </aside>

                {/* Main Content */}
                <main className="flex-1 p-10 space-y-8">
                    {/* Company Name Header */}
                    <div data-aos="fade-down">
                        <h1 className="text-3xl font-bold text-gray-800 mb-1">
                            {profile.company_name} – {profile.branch_name || "Branch"}
                        </h1>
                        <p className="text-sm text-gray-500 mb-4">
                            {profile.city}, {profile.state}, {profile.country}
                        </p>
                    </div>


                    {/* Tabs */}
                    <nav className="flex border-b border-gray-300 mb-6">
                        {["about", "photos"].map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab as "about" | "photos")}
                                className={`px-6 py-3 font-semibold transition ${activeTab === tab
                                    ? "border-b-4 border-[#0097b2] text-[#0097b2]"
                                    : "text-gray-500 hover:text-gray-800"
                                    }`}
                            >
                                {tab === "about" ? "About Us" : "Photos"}
                            </button>
                        ))}
                    </nav>

                    {activeTab === "about" && (
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                            {/* About the Company */}
                            <Card className="lg:col-span-1 p-4 sm:p-5 md:p-6 shadow-lg hover:shadow-xl transition rounded-xl space-y-6" data-aos="fade-left">
                                <h2 className="text-2xl font-semibold mb-4 border-b pb-2">About the Company</h2>
                                <div
                                    className="text-gray-700 leading-relaxed space-y-4 text-justify"
                                    dangerouslySetInnerHTML={{ __html: profile.company_description }}
                                />
                            </Card>

                            {/* Details */}
                            <Card className="lg:col-span-1 p-4 sm:p-5 md:p-6 shadow-lg hover:shadow-xl transition rounded-xl space-y-6" data-aos="fade-left">
                                {/* Location */}
                                <div>
                                    <h2 className="text-xl font-semibold mb-4 border-b pb-2">Office Location</h2>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div>
                                            <h3 className="font-semibold">City</h3>
                                            <p className="text-gray-800">{profile.city}</p>
                                        </div>
                                        <div>
                                            <h3 className="font-semibold">State</h3>
                                            <p className="text-gray-800">{profile.state}</p>
                                        </div>
                                        <div>
                                            <h3 className="font-semibold">Country</h3>
                                            <p className="text-gray-800">{profile.country}</p>
                                        </div>
                                        {profile.pin_code && (
                                            <div>
                                                <h3 className="font-semibold">PIN Code</h3>
                                                <p className="text-gray-800">{profile.pin_code}</p>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Contacts */}
                                <div>
                                    <h2 className="text-xl font-semibold mb-4 border-b pb-2">Contacts</h2>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                        {profile.manager_name && (
                                            <div>
                                                <h3 className="font-semibold">Manager</h3>
                                                <p className="text-gray-800">{profile.manager_name}</p>
                                            </div>
                                        )}
                                        {profile.company_contact_person && (
                                            <div>
                                                <h3 className="font-semibold">Contact Person</h3>
                                                <p className="text-gray-800">{profile.company_contact_person}</p>
                                            </div>
                                        )}
                                        {profile.contact_number && (
                                            <div>
                                                <h3 className="font-semibold">Contact Number</h3>
                                                <p className="text-gray-800">{profile.contact_number}</p>
                                            </div>
                                        )}
                                        {profile.contact_email && (
                                            <div>
                                                <h3 className="font-semibold">Contact Email</h3>
                                                <p className="text-gray-800">{profile.contact_email}</p>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Achievements */}
                                {profile.achievements && profile.achievements.length > 0 && (
                                    <div>
                                        <h2 className="text-xl font-semibold mb-4 border-b pb-2">Achievements</h2>
                                        <ul className="list-disc list-inside text-gray-800 space-y-1">
                                            {profile.achievements.map((achievement, i) => (
                                                <li key={i}>{achievement}</li>
                                            ))}
                                        </ul>
                                    </div>
                                )}

                                {/* Social Media */}
                                {(profile.linkedin_url || profile.twitter_url) && (
                                    <div>
                                        <h2 className="text-xl font-semibold mb-4 border-b pb-2">Social Media</h2>
                                        <div className="flex gap-4">
                                            {profile.linkedin_url && (
                                                <a
                                                    href={profile.linkedin_url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-blue-600 hover:underline"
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
                                    </div>
                                )}
                            </Card>
                        </div>
                    )}

                    {activeTab === "photos" && (
                        <div data-aos="fade-up">
                            {profile.company_photos && profile.company_photos.length > 0 ? (
                                <>
                                    <h2 className="text-2xl font-semibold mb-6">Office Gallery</h2>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                                        {profile.company_photos.map((photo, index) => (
                                            <img
                                                key={index}
                                                src={
                                                    photo.startsWith("http")
                                                        ? photo
                                                        : `http://localhost:3000/uploads/company_photos/${photo}`
                                                }
                                                alt={`Company Photo ${index + 1}`}
                                                className="w-full h-48 object-cover rounded-lg shadow-md hover:shadow-xl transition"
                                            />
                                        ))}
                                    </div>
                                </>
                            ) : (
                                <p className="text-gray-600 text-sm">No company photos available.</p>
                            )}
                        </div>
                    )}
                </main>
            </div>
        </section>
    );
};

export default CompanyProfileView;