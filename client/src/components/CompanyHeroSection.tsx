"use client";

import React, { useEffect, useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import AOS from "aos";
import "aos/dist/aos.css";
import hiringBanner from "@/assets/banner.png";
import { AiOutlineFlag, AiOutlineGlobal, AiOutlineUser, AiOutlineVideoCamera, AiOutlineBell } from "react-icons/ai";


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
import { FaSearch } from "react-icons/fa";

const interviews = [
  {
    date: new Date(2025, 5, 28),
    title: "Interview with Priya R.",
    time: "2:30 PM - 3:30 PM",
    zoom: "https://zoom.us/priya-interview",
    profileLink: "https://yourportal.com/profile/priya",
    profileImage: "https://randomuser.me/api/portraits/women/79.jpg",
  },
  {
    date: new Date(2025, 5, 29),
    title: "Team Round: UX Lead",
    time: "10:00 AM - 11:00 AM",
    zoom: "https://zoom.us/ux-lead-round",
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

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return (
<section className="bg-white min-h-screen py-10 px-4">
<div className="max-w-[1300px] mx-auto space-y-10">
        {/* Top Header */}
        <div className="text-center mb-10" data-aos="fade-down">
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3 font-serif">
            Welcome to <span className="text-[#e09040]">Our Portal</span>
          </h1>
          <Badge className="bg-orange-100 text-orange-600 text-sm px-4 py-1 rounded-full shadow-sm">
            Recruiter Panel
          </Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-start">
          {/* Profile Card */}
          <Card
            className="p-6 text-center md:col-span-1 hover:scale-[1.02] transition-transform duration-300 shadow-md"
            data-aos="fade-right"
          >
            <CardContent className="p-0">
              <div className="relative mb-6">
                <img
                  src="https://raw.githubusercontent.com/alohe/avatars/main/png/3d_4.png"
                  alt="Company Logo"
                  className="w-20 h-20 rounded-full border-4 border-white shadow-md mx-auto -mt-12 bg-white"
                />
              </div>
              <h2 className="text-lg font-semibold text-gray-800">ShadowFox Ltd</h2>
              <p className="text-sm text-gray-600">AI & Software Development Company</p>
              <p className="text-xs text-gray-500">Vasai Virar, Maharashtra</p>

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
    <a
      href="/saved-items"
      className="flex items-center gap-2 hover:text-[#0097b2] transition-colors duration-200"
    >
      Saved Items
    </a>
  </li>
  <li>
    <a
      href="/events"
      className="flex items-center gap-2 hover:text-[#0097b2] transition-colors duration-200"
    >
      Events
    </a>
  </li>
  <li>
    <a
      href="/company/profile"
      className="flex items-center gap-2 hover:text-[#0097b2] transition-colors duration-200"
    >
      View profile
    </a>
  </li>
</ul>


              <div className="mt-6">
                <p className="text-sm font-medium text-gray-700 mb-1">Profile Completeness</p>
                <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden mb-2">
                  <div className="h-full bg-[#0097b2] w-[50%]"></div>
                </div>
                <p className="text-xs text-gray-500">50% complete</p>
              </div>
            </CardContent>
          </Card>

          {/* Main Section */}
          <main className="col-span-1 md:col-span-2 bg-white p-8 rounded-xl shadow-md" data-aos="fade-up">
            <img
              src={hiringBanner}
              alt="Hiring Illustration"
              className="w-full h-48 object-cover rounded-xl mb-6"
            />
            <h1 className="text-base md:text-lg font-bold text-gray-900 mb-2">Manage Your Hiring Seamlessly</h1>

            <p className="text-gray-600 mb-4 leading-relaxed">
              Post jobs, track applicants, manage interviews, and review profiles—all in one platform.
              Make smarter hiring decisions with real-time data and insights.
            </p>

            <Button className="!bg-[#0097b2] !hover:bg-[#007d94] !text-white !px-6 !mb-6">
              + Post New Job
            </Button>

            <p className="text-sm text-blue-600 mb-3 italic">
              Search and view jobs posted by other companies or explore talent.
            </p>
            {/* Recruiter Tips */}
            <div className="relative bg-yellow-50 border-l-4 border-yellow-400 text-yellow-800 p-4 rounded-lg shadow-sm mb-6">
              <p className="font-semibold text-sm">🎯 Recruiter Tip</p>
              <p className="text-sm mt-1 animate-pulse">“Interviews scheduled early in the week have higher acceptance rates.”</p>
            </div>


            {/* Search Bar */}
            <div className="flex justify-center mb-10">
              <Popover>
                <PopoverTrigger asChild>
                  <div className="flex items-center bg-gray-100 shadow-sm border rounded-full px-4 py-2 w-full max-w-3xl hover:ring-2 ring-blue-500 transition">
                    <FaSearch className="text-gray-500 text-sm mr-2" />
                    <input
                      type="text"
                      placeholder="Search jobs, candidates, skills..."
                      className="bg-transparent outline-none text-sm px-2 text-gray-700 placeholder:text-gray-400 w-full"
                    />
                  </div>
                </PopoverTrigger>
                <PopoverContent
                  side="bottom"
                  align="center"
                  className="absolute top-full mt-2 left-1/2 -translate-x-1/2 w-[90vw] max-w-4xl rounded-xl shadow-lg border border-gray-200 px-6 py-4 bg-white z-50 flex flex-col gap-4"
                >
                  <div className="flex flex-col md:flex-row items-center gap-4 w-full">
                    <input
                      type="text"
                      placeholder="Enter keyword / designation / company"
                      className="flex-1 bg-gray-100 rounded-md px-4 py-2 outline-none text-sm text-gray-600 placeholder:text-gray-400"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                    />
                    <select className="text-sm text-gray-600 bg-gray-100 px-4 py-2 rounded-md outline-none">
                      <option>Select experience</option>
                      <option>0-1 years</option>
                      <option>1-3 years</option>
                      <option>3-5 years</option>
                    </select>
                    <input
                      type="text"
                      placeholder="Location"
                      className="text-sm bg-gray-100 px-4 py-2 rounded-md outline-none text-gray-600 placeholder:text-gray-400"
                    />
                    <Button className="bg-[#2563eb] hover:bg-[#1d4ed8] text-white px-5 py-2 rounded-md text-sm flex items-center gap-2">
                      <FaSearch /> Search
                    </Button>
                  </div>
                </PopoverContent>
              </Popover>
            </div>

            {/* Logos */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
              {["xuvGCOXi8Wyg", "62YmgvjaywD2", "3tC9EQumUAuq"].map((id, idx) => (
                <img
                  key={idx}
                  src={`https://img.icons8.com/?size=100&id=${id}&format=png&color=000000`}
                  className="w-12 h-12 object-contain mx-auto"
                  alt="Brand Logo"
                />
              ))}
            </div>
          </main>

          {/* Right Panel (Stacked): Today’s Updates + Interview Calendar */}
          <div className="hidden lg:flex flex-col gap-6 md:col-span-1" data-aos="fade-left">
            {/* Today’s Updates */}
            <Card className="p-6 hover:scale-[1.02] transition-transform duration-300 shadow-md">
              <CardContent className="p-0 space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">Today’s Updates</h3>
                  <ul className="space-y-3 text-sm text-gray-700">
                    <li className="flex items-center gap-2">
                      <AiOutlineFlag className="text-blue-600" />
                      4 new applicants for “UI Designer” (UK)
                    </li>
                    <li className="flex items-center gap-2">
                      <AiOutlineVideoCamera className="text-purple-600" />
                      Interview at 2:30 PM with Priya R. (UK)
                    </li>
                    <li className="flex items-center gap-2">
                      <AiOutlineGlobal className="text-green-600" />
                      Job post expiring soon: “React Developer”
                    </li>
                    <li className="flex items-center gap-2">
                      <AiOutlineUser className="text-gray-700" />
                      2 applicants reviewed internally
                    </li>
                  </ul>


                  <hr className="my-4" />
                  <p className="text-sm text-gray-500">
                    Last synced: <span className="text-gray-800 font-medium">5 mins ago</span>
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Interview Calendar Card */}
            <Card className="p-6 hover:scale-[1.02] transition-transform duration-300 shadow-md">
              <CardContent className="p-0">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Interview Calendar</h3>

                <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                  <DialogTrigger asChild>
                    <div className="rounded-md border p-2 bg-white cursor-pointer">
                      <Calendar
                        onClickDay={(date) => {
                          const match = interviews.find((event) => isSameDay(event.date, date));
                          if (match) {
                            setSelectedInterview(match);
                            setDialogOpen(true);
                          }
                        }}
                        value={selectedDate}
                        tileContent={({ date, view }) =>
                          view === "month" &&
                            interviews.some((ev) => isSameDay(ev.date, date)) ? (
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
                          <a
                            href={selectedInterview.profileLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:opacity-80 transition"
                          >
                            <img
                              src={selectedInterview.profileImage}
                              alt="Profile"
                              className="w-8 h-8 rounded-full object-cover"
                            />
                          </a>
                          {selectedInterview.title}
                        </DialogTitle>

                        <DialogDescription className="space-y-3 text-gray-700 mt-2">
                          <p>
                            <strong>Date:</strong> {selectedInterview.date.toDateString()}
                          </p>
                          <p>
                            <strong>Time:</strong> {selectedInterview.time}
                          </p>
                          <p>
                            <strong>Ends:</strong>{" "}
                            {selectedInterview.time.split("-")[1]?.trim() || "N/A"}
                          </p>
                          <p>
                            <strong>Zoom:</strong>{" "}
                            <a
                              href={selectedInterview.zoom}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-blue-600 underline"
                            >
                              Join Meeting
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
