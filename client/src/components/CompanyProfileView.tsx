import React, { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FiLink } from "react-icons/fi";
import AOS from "aos";
import "aos/dist/aos.css";

interface CompanyProfile {
    company_id: number;
    company_name: string;
    industry_type: string[];
    total_employees: number;
    profile_pic: string;
    website: string;
    company_description: string;
    city: string;
    state: string;
    country: string;
    address: string;
    created_at: string;
    updated_at: string;
    achievements?: string[];
    linkedin_url?: string;
    twitter_url?: string;
    cin_number: string;
    gst_number: string;
    company_photos?: { photo_url: string }[];
    reviews?: {
        reviewer: string;
        rating: number;
        message: string;
    }[];
}

interface Props {
    profile: CompanyProfile;
    onEdit: () => void;
}

const CompanyProfileView: React.FC<Props> = ({ profile, onEdit }) => {
    const [activeTab, setActiveTab] = useState<"about" | "photos" | "reviews">("about");

    useEffect(() => {
        AOS.init({ duration: 1000, once: false });
    }, []);

    return (
        <section className="bg-white min-h-screen w-full py-6 px-4">
            <div className="max-w-7xl mx-auto space-y-10">
                {/* Header */}


                <Card className="p-6 rounded-xl border hover:shadow-lg transition duration-300" data-aos="fade-up">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                        <div className="flex items-center gap-4">
                            {profile.profile_pic ? (
                                <img
                                    src={profile.profile_pic}
                                    alt="Company Logo"
                                    className="w-16 h-16 rounded-full object-cover border"
                                    onError={(e) => (e.currentTarget.style.display = "none")}
                                />
                            ) : (
                                <div className="w-16 h-16 rounded-full bg-[#0097b2] text-white flex items-center justify-center text-2xl font-bold">
                                    {profile.company_name?.charAt(0)}
                                </div>
                            )}
                            <div>
                                <h1 className="text-2xl font-semibold text-gray-900">{profile.company_name}</h1>
                                <p className="text-sm text-muted-foreground">
                                    {profile.city}, {profile.state}, {profile.country}
                                </p>
                                <a href={profile.website} target="_blank" className="text-sm text-blue-600 underline">
                                    {profile.website}
                                </a>
                            </div>
                        </div>
                        <div className="flex gap-3">
                            <Button
                                onClick={onEdit}
                                className="!bg-[#e09040] !text-white !hover:bg-[#cf7f33] transition duration-300"
                            >
                                Edit Profile
                            </Button>
                            <Button
                                className="!bg-[#0097b2] !text-white !hover:bg-[#007b91] flex items-center gap-2 transition duration-300"
                                onClick={() => {
                                    const url = `${window.location.origin}/company/${profile.company_id}`;
                                    navigator.clipboard.writeText(url);
                                    alert("Profile link copied to clipboard!");
                                }}
                            >
                                <FiLink /> Copy Public Link
                            </Button>
                        </div>
                    </div>
                </Card>

                {/* Stats */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6" data-aos="zoom-in">
                    <Card className="p-5 hover:shadow-xl transition duration-300">
                        <h3 className="text-lg font-semibold mb-4">Registration Number</h3>

                        <div className="grid grid-cols-2 gap-6">
                            <div>
                                <p className="text-sm text-muted-foreground">CIN Number</p>
                                <p className="text-base font-medium mt-1">{profile.cin_number || "—"}</p>
                            </div>

                            <div>
                                <p className="text-sm text-muted-foreground">GST Number</p>
                                <p className="text-base font-medium mt-1">{profile.gst_number || "—"}</p>
                            </div>
                        </div>
                    </Card>



                    <Card className="p-5 hover:shadow-xl transition duration-300">
                        <CardContent className="p-0">
                            <p className="text-sm text-muted-foreground">Total Employees</p>
                            <p className="text-3xl font-bold text-emerald-600 mt-1">{profile.total_employees} K</p>
                        </CardContent>
                    </Card>
                </div>

                {/* Tab Switcher */}
                <div className="flex gap-4 border-b pb-2 mt-4" data-aos="fade-in">
                    {["about", "photos", "reviews"].map((tab) => (
                        <button
                            key={tab}
                            className={`text-sm font-medium capitalize px-3 py-2 border-b-2 transition ${activeTab === tab
                                ? "border-[#0097b2] text-[#0097b2]"
                                : "border-transparent text-gray-500 hover:text-black"
                                }`}
                            onClick={() => setActiveTab(tab as "about" | "photos" | "reviews")}
                        >
                            {tab === "about" ? "About Us" : tab.charAt(0).toUpperCase() + tab.slice(1)}
                        </button>
                    ))}
                </div>

                {/* Tab Content */}
                {activeTab === "about" && (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                        {/* About */}
                        <Card className="lg:col-span-2 p-6 hover:shadow-xl transition duration-300" data-aos="fade-right">
                            <CardContent className="p-0 space-y-4">
                                <h2 className="text-xl font-semibold text-gray-900 border-b pb-2">About the Company</h2>
                                <div
                                    className="text-base text-gray-700 leading-relaxed text-justify space-y-4"
                                    dangerouslySetInnerHTML={{ __html: profile.company_description }}
                                ></div>
                            </CardContent>
                        </Card>

                        {/* Sidebar */}
                        <Card className="p-6 hover:shadow-xl transition duration-300 space-y-5" data-aos="fade-left">
                            <CardContent className="p-0 space-y-5">
                                <div>
                                    <p className="text-sm text-muted-foreground">Address</p>
                                    <p className="text-base">{profile.address}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground">Industry Type</p>
                                    <p className="text-base">{profile.industry_type?.join(" / ")}</p>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <p className="text-sm text-muted-foreground">City</p>
                                        <p className="text-base">{profile.city}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-muted-foreground">State</p>
                                        <p className="text-base">{profile.state}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-muted-foreground">Country</p>
                                        <p className="text-base">{profile.country}</p>
                                    </div>
                                </div>
                                {profile.achievements && (
                                    <div>
                                        <p className="text-sm text-muted-foreground">Achievements</p>
                                        <ul className="list-disc pl-4 text-base text-gray-800 space-y-1">
                                            {(() => {
                                                let achievementsArray: string[] = [];

                                                if (Array.isArray(profile.achievements)) {
                                                    achievementsArray = profile.achievements.map((a) => {
                                                        try {
                                                            return typeof a === "string" ? JSON.parse(a) : a;
                                                        } catch {
                                                            return a;
                                                        }
                                                    });
                                                } else if (typeof profile.achievements === "string") {
                                                    try {
                                                        achievementsArray = JSON.parse(profile.achievements);
                                                    } catch {
                                                        achievementsArray = profile.achievements.split(",");
                                                    }
                                                }

                                                return achievementsArray.map((item, index) => (
                                                    <li key={index}>{item.trim().replace(/^["{]+|["}]+$/g, "")}</li>
                                                ));
                                            })()}
                                        </ul>

                                    </div>
                                )}


                                {(profile.linkedin_url || profile.twitter_url) && (
                                    <div>
                                        <p className="text-sm text-muted-foreground">Social Media</p>
                                        <div className="flex gap-4 mt-1">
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
                            </CardContent>
                        </Card>
                    </div>
                )}
                {activeTab === "photos" && (
                    <div data-aos="fade-up">
                        {profile.company_photos && profile.company_photos.length > 0 ? (
                            <div>
                                <h2 className="text-xl font-semibold text-gray-900 mb-4">Company Photos</h2>
                                <div className="flex flex-wrap gap-4">
                                    {profile.company_photos.map((photo, index) => (
                                        <img
                                            key={index}
                                            src={`http://localhost:3000/uploads/company_photos/${photo.photo_url}`}
                                            alt={`Company Photo ${index + 1}`}
                                            className="w-full max-w-[200px] h-40 object-cover rounded border shadow"
                                        />
                                    ))}
                                </div>
                            </div>
                        ) : (
                            <p className="text-gray-600 text-sm">No company photos available.</p>
                        )}
                    </div>
                )}


                {activeTab === "reviews" && (
                    <div className="space-y-6" data-aos="fade-up">
                        {(profile.reviews ?? [
                            { reviewer: "Priya Sharma", rating: 5, message: "Excellent partnership and professional approach!" },
                            { reviewer: "Amit Verma", rating: 4, message: "Timely delivery and great communication." },
                        ]).map((review, idx) => (
                            <Card key={idx} className="p-5 hover:shadow-lg transition duration-300">
                                <CardContent className="p-0 space-y-2">
                                    <div className="flex items-center justify-between">
                                        <p className="font-semibold text-gray-800">{review.reviewer}</p>
                                        <div className="text-yellow-500">
                                            {"★".repeat(review.rating) + "☆".repeat(5 - review.rating)}
                                        </div>
                                    </div>
                                    <p className="text-gray-700 text-sm">{review.message}</p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
};

export default CompanyProfileView;
