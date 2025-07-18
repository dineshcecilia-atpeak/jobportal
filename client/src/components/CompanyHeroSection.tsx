"use client";

import React, { useEffect, useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import AOS from "aos";
import "aos/dist/aos.css";
import hiringBanner from "@/assets/banner.png";
import {
  AiOutlineFlag,
  AiOutlineGlobal,
  AiOutlineUser,
  AiOutlineVideoCamera,
} from "react-icons/ai";
import { FaSearch } from "react-icons/fa";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

type CompanyProfile = {
  company_id: string;
  company_name: string;
  company_description: string;
  profile_pic?: string;
  industry_type: string[];
  city: string;
  state: string;
  linkedin_url?: string;
  twitter_url?: string;
};

const getProfilePicUrl = (url: string) => {
  if (!url) return "/default-profile.png";
  return url.startsWith("http") ? url : `http://localhost:3000${url}`;
};

const interviews = [
  {
    date: new Date(2025, 5, 28),
    title: "Interview with Priya R.",
    time: "2:30 PM - 3:30 PM",
    zoom: "https://zoom.us/priya-interview",
    profileLink: "https://yourportal.com/profile/priya",
    profileImage: "https://randomuser.me/api/portraits/women/79.jpg",
  },
];

const isSameDay = (d1: Date, d2: Date) => d1.toDateString() === d2.toDateString();

const CompanyHeroSection = () => {
  const [query, setQuery] = useState("");
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedInterview, setSelectedInterview] = useState<any | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [profile, setProfile] = useState<CompanyProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    AOS.init({ duration: 800, once: true });

    const companyId = Number(localStorage.getItem("company_id")) || 1;

    const fetchProfile = async () => {
      try {
        setLoading(true);
        setError("");
        const res = await fetch(`http://localhost:3000/api/profiles/${companyId}`);
        if (!res.ok) throw new Error("Network response was not ok");
        const data = await res.json();

        // Normalize industry_type to always be an array
        if (!Array.isArray(data.industry_type)) {
          data.industry_type = data.industry_type ? [data.industry_type] : [];
        }

        setProfile(data);
      } catch (err) {
        setError("Failed to load profile.");
        console.error("Failed to fetch profile:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading)
    return <div className="text-center p-10 text-gray-500">Loading profile...</div>;

  if (error)
    return <div className="text-center p-10 text-red-500">{error}</div>;

  if (!profile)
    return <div className="text-center p-10 text-gray-500">No profile found.</div>;

  const calculateCompleteness = (profile: CompanyProfile): number => {
    let filled = 0;
    const total = 6;
    if (profile.company_name) filled++;
    if (profile.profile_pic) filled++;
    if (profile.industry_type && profile.industry_type.length > 0) filled++;
    if (profile.city) filled++;
    if (profile.state) filled++;
    if (profile.company_description) filled++;
    return Math.round((filled / total) * 100);
  };

  const completeness = calculateCompleteness(profile);

  return (
    <section className="bg-white min-h-screen py-10 px-4">
      <div className="max-w-[1300px] mx-auto space-y-10">
        <div className="text-center mb-10" data-aos="fade-down">
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3 font-serif">
            Welcome to <span className="text-[#e09040]">{profile.company_name}</span>
          </h1>
          <Badge className="bg-orange-100 text-orange-600 text-sm px-4 py-1 rounded-full shadow-sm">
            Recruiter Panel
          </Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-start">
          {/* Profile Card */}
          <Card className="p-6 text-center md:col-span-1 shadow-md" data-aos="fade-right">
            <CardContent className="p-0">
              <div className="relative mb-6 flex justify-center">
                <img
                  src={getProfilePicUrl(profile.profile_pic)}
                  alt="Company Logo"
                  className="w-24 h-24 rounded-full border-4 border-white shadow-md object-cover"
                />
              </div>

              <h2 className="text-lg font-semibold text-gray-800">{profile.company_name}</h2>
              <p className="text-sm text-gray-600">
                {profile.industry_type?.length
                  ? profile.industry_type.join(", ")
                  : "Industry info not available"}
              </p>
              <p className="text-xs text-gray-500">
                {profile.city}, {profile.state}
              </p>

              <div className="mt-4 space-y-2 text-sm text-gray-700">
                <div className="flex justify-between">
                  <span>Profile views</span>
                  <span className="text-blue-600 font-medium">59</span>
                </div>
                <div className="flex justify-between">
                  <span>Jobs Posted</span>
                  <span className="text-blue-600 font-medium">12</span>
                </div>
              </div>

              <ul className="mt-6 space-y-3 text-left text-sm text-gray-700">
                <li>
                  <a href="/saved-items" className="hover:text-[#0097b2]">
                    Saved Items
                  </a>
                </li>
                <li>
                  <a href="/events" className="hover:text-[#0097b2]">
                    Events
                  </a>
                </li>
                <li>
                  <a
                    href={`/company/profile/${profile.company_id}`}
                    className="hover:text-[#0097b2]"
                  >
                    View profile
                  </a>
                </li>
              </ul>

              <div className="mt-6">
                <p className="text-sm font-medium text-gray-700 mb-1">Profile Completeness</p>
                <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden mb-2">
                  <div className="h-full bg-[#0097b2]" style={{ width: `${completeness}%` }}></div>
                </div>
                <p className="text-xs text-gray-500">{completeness}% complete</p>
              </div>
            </CardContent>
          </Card>

          {/* Main Section */}
          <main
            className="col-span-1 md:col-span-2 bg-white p-8 rounded-xl shadow-md"
            data-aos="fade-up"
          >
            <img
              src={hiringBanner}
              alt="Hiring Illustration"
              className="w-full h-48 object-cover rounded-xl mb-6"
            />
            <h1 className="text-base md:text-lg font-bold text-gray-900 mb-2">
              Manage Your Hiring Seamlessly
            </h1>
            <p className="text-gray-600 mb-4">
              Post jobs, track applicants, manage interviews, and review profiles—all
              in one platform.
            </p>
            <Button className="!bg-[#0097b2] !hover:bg-[#007d94] !text-white !px-6 !mb-6">
              + Post New Job
            </Button>
            {/* Recruiter Tip */}
            <div className="relative bg-yellow-50 border-l-4 border-yellow-400 text-yellow-800 p-4 rounded-lg shadow-sm">
              <p className="font-semibold text-sm">🎯 Recruiter Tip</p>
              <p className="text-sm mt-1 animate-pulse">
                “Interviews scheduled early in the week have higher acceptance rates.”
              </p>
            </div>
            <br />
            {/* Search */}
            <div className="flex justify-center mb-10">
              <Popover>
                <PopoverTrigger asChild>
                  <div className="flex items-center bg-gray-100 shadow-sm border rounded-full px-4 py-2 w-full max-w-3xl hover:ring-2 ring-blue-500 transition">
                    <FaSearch className="text-gray-500 text-sm mr-2" />
                    <input
                      type="text"
                      placeholder="Search jobs, candidates, skills..."
                      className="bg-transparent outline-none text-sm px-2 text-gray-700 w-full"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                    />
                  </div>
                </PopoverTrigger>
                <PopoverContent className="w-full max-w-3xl bg-white shadow-lg p-4 rounded-xl">
                  <div className="flex flex-col md:flex-row gap-4">
                    <input
                      type="text"
                      placeholder="Keyword / Role"
                      className="flex-1 bg-gray-100 px-4 py-2 rounded-md"
                    />
                    <select className="bg-gray-100 px-4 py-2 rounded-md">
                      <option>Experience</option>
                      <option>0-1 yrs</option>
                      <option>1-3 yrs</option>
                    </select>
                    <input
                      type="text"
                      placeholder="Location"
                      className="bg-gray-100 px-4 py-2 rounded-md"
                    />
                    <Button className="bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-2 px-4">
                      <FaSearch /> Search
                    </Button>
                  </div>
                </PopoverContent>
              </Popover>
            </div>

            {/* Brand logos */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
              {["xuvGCOXi8Wyg", "62YmgvjaywD2", "3tC9EQumUAuq"].map((id, idx) => (
                <img
                  key={idx}
                  src={`https://img.icons8.com/?size=100&id=${id}&format=png&color=000000`}
                  className="w-12 h-12 object-contain mx-auto"
                  alt="Logo"
                />
              ))}
            </div>
          </main>

          {/* Right Panel */}
          <div
            className="hidden lg:flex flex-col gap-6 md:col-span-1"
            data-aos="fade-left"
          >
            {/* Today’s Updates */}
            <Card className="p-6 shadow-md">
              <CardContent className="p-0 space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">
                    Today’s Updates
                  </h3>
                  <ul className="space-y-3 text-sm text-gray-700">
                    <li className="flex items-center gap-2">
                      <AiOutlineFlag className="text-blue-600" /> 4 new applicants for “UI Designer” (UK)
                    </li>
                    <li className="flex items-center gap-2">
                      <AiOutlineVideoCamera className="text-purple-600" /> Interview at 2:30 PM with Priya R.
                    </li>
                    <li className="flex items-center gap-2">
                      <AiOutlineGlobal className="text-green-600" /> Job post expiring soon: “React Developer”
                    </li>
                    <li className="flex items-center gap-2">
                      <AiOutlineUser className="text-gray-700" /> 2 applicants reviewed internally
                    </li>
                  </ul>
                  <hr className="my-4" />
                  <p className="text-sm text-gray-500">
                    Last synced: <span className="text-gray-800 font-medium">5 mins ago</span>
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Interview Calendar */}
            <Card className="p-6 shadow-md">
              <CardContent className="p-0">
                <h3 className="text-lg font-semibold mb-4">Interview Calendar</h3>
                <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                  <DialogTrigger asChild>
                    <div className="border rounded-md p-2 cursor-pointer">
                      <Calendar
                        value={selectedDate}
                        onClickDay={(date) => {
                          const match = interviews.find((i) => isSameDay(i.date, date));
                          if (match) {
                            setSelectedInterview(match);
                            setDialogOpen(true);
                          }
                        }}
                        tileContent={({ date }) =>
                          interviews.some((i) => isSameDay(i.date, date)) ? (
                            <div className="flex justify-center items-center mt-1">
                              <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                            </div>
                          ) : null
                        }
                      />
                    </div>
                  </DialogTrigger>
                  <DialogContent className="max-w-md">
                    {selectedInterview ? (
                      <>
                        <DialogTitle className="flex items-center gap-3">
                          <img
                            src={selectedInterview.profileImage}
                            alt="Profile"
                            className="w-8 h-8 rounded-full"
                          />
                          {selectedInterview.title}
                        </DialogTitle>
                        <DialogDescription className="space-y-2 mt-2 text-gray-700">
                          <p>
                            <strong>Date:</strong> {selectedInterview.date.toDateString()}
                          </p>
                          <p>
                            <strong>Time:</strong> {selectedInterview.time}
                          </p>
                          <p>
                            <strong>Zoom:</strong>{" "}
                            <a
                              href={selectedInterview.zoom}
                              target="_blank"
                              className="text-blue-600 underline"
                            >
                              Join
                            </a>
                          </p>
                        </DialogDescription>
                      </>
                    ) : (
                      <p>No interviews scheduled.</p>
                    )}
                  </DialogContent>
                </Dialog>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CompanyHeroSection;
