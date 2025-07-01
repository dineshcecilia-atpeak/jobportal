"use client";

import React, { useEffect, useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import AOS from "aos";
import "aos/dist/aos.css";
import { AiOutlineFileDone, AiOutlineHeart, AiOutlineProfile, AiOutlineVideoCamera } from "react-icons/ai";
import { FaSearch } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogTrigger, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import hiringBanner from "@/assets/banner.png";

const interviews = [
  {
    date: new Date(2025, 6, 2),
    title: "Interview with ShadowFox Ltd",
    time: "11:00 AM - 12:00 PM",
    zoom: "https://zoom.us/shadowfox",
    interviewer: "https://randomuser.me/api/portraits/men/45.jpg",
  },
];

const isSameDay = (d1: Date, d2: Date) => d1.toDateString() === d2.toDateString();

const CandidateHeroSection = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedInterview, setSelectedInterview] = useState<any | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return (
    <section className="bg-white min-h-screen py-10 px-4">
      <div className="max-w-[1300px] mx-auto space-y-10">
        {/* Header */}
        <div className="text-center mb-10" data-aos="fade-down">
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3 font-serif">
            Welcome, <span className="text-[#e09040]">Cecilia</span>
          </h1>
          <Badge className="bg-green-100 text-green-600 text-sm px-4 py-1 rounded-full shadow-sm">
            Candidate Panel
          </Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-start">
          {/* Profile Card */}
          <Card className="p-6 text-center md:col-span-1 shadow-md hover:scale-[1.02] transition-transform duration-300" data-aos="fade-right">
            <CardContent className="p-0">
              <div className="relative mb-6">
                <img
                  src="https://randomuser.me/api/portraits/women/65.jpg"
                  alt="Candidate"
                  className="w-20 h-20 rounded-full border-4 border-white shadow-md mx-auto -mt-12 bg-white"
                />
              </div>
              <h2 className="text-lg font-semibold text-gray-800">Cecilia Dinesh</h2>
              <p className="text-sm text-gray-600">Computer Science Graduate</p>
              <p className="text-xs text-gray-500">Mumbai, India</p>

              <div className="mt-4 space-y-2 text-sm text-gray-700">
                <div className="flex justify-between">
                  <span>Jobs Applied</span>
                  <span className="text-blue-600 font-medium">6</span>
                </div>
                <div className="flex justify-between">
                  <span>Saved Jobs</span>
                  <span className="text-blue-600 font-medium">4</span>
                </div>
              </div>

              <ul className="mt-6 space-y-3 text-left text-sm text-gray-700">
                <li>
                  <a href="/saved-jobs" className="flex items-center gap-2 hover:text-[#0097b2] transition-colors duration-200">
                    <AiOutlineHeart /> Saved Jobs
                  </a>
                </li>
                <li>
                  <a href="/applications" className="flex items-center gap-2 hover:text-[#0097b2] transition-colors duration-200">
                    <AiOutlineFileDone /> Applications
                  </a>
                </li>
                <li>
                  <a href="/candidate/profile" className="flex items-center gap-2 hover:text-[#0097b2] transition-colors duration-200">
                    <AiOutlineProfile /> View Profile
                  </a>
                </li>
              </ul>

              <div className="mt-6">
                <p className="text-sm font-medium text-gray-700 mb-1">Profile Strength</p>
                <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden mb-2">
                  <div className="h-full bg-[#0097b2] w-[80%]"></div>
                </div>
                <p className="text-xs text-gray-500">80% complete</p>
              </div>
            </CardContent>
          </Card>

          {/* Main Section */}
          <main className="col-span-1 md:col-span-2 bg-white p-8 rounded-xl shadow-md" data-aos="fade-up">
            <img src={hiringBanner} alt="Illustration" className="w-full h-48 object-cover rounded-xl mb-6" />
            <h1 className="text-base md:text-lg font-bold text-gray-900 mb-2">Find Your Dream Job</h1>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Search jobs, track applications, attend interviews, and get hired faster—all from your dashboard.
            </p>
            <Button className="!bg-[#0097b2] !hover:bg-[#007d94] !text-white !px-6 !mb-6">
              🔍 Search Jobs
            </Button>
            <div className="relative bg-green-50 border-l-4 border-green-400 text-green-800 p-4 rounded-lg shadow-sm mb-6">
              <p className="font-semibold text-sm">💡 Tip for You</p>
              <p className="text-sm mt-1 animate-pulse">“Tailor your resume for every job application.”</p>
            </div>
          </main>

          {/* Right Panel */}
          <div className="hidden lg:flex flex-col gap-6 md:col-span-1" data-aos="fade-left">
            <Card className="p-6 shadow-md hover:scale-[1.02] transition-transform duration-300">
              <CardContent className="p-0 space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">Today’s Updates</h3>
                  <ul className="space-y-3 text-sm text-gray-700">
                    <li className="flex items-center gap-2">
                      <AiOutlineFileDone className="text-green-600" />
                      2 applications under review
                    </li>
                    <li className="flex items-center gap-2">
                      <AiOutlineVideoCamera className="text-purple-600" />
                      Interview with ShadowFox Ltd at 11 AM
                    </li>
                  </ul>
                  <hr className="my-4" />
                  <p className="text-sm text-gray-500">
                    Last updated: <span className="text-gray-800 font-medium">2 mins ago</span>
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Interview Calendar */}
            <Card className="p-6 shadow-md hover:scale-[1.02] transition-transform duration-300">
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
                          view === "month" && interviews.some((ev) => isSameDay(ev.date, date)) ? (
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
                            src={selectedInterview.interviewer}
                            alt="Interviewer"
                            className="w-8 h-8 rounded-full object-cover"
                          />
                          {selectedInterview.title}
                        </DialogTitle>
                        <DialogDescription className="space-y-3 text-gray-700 mt-2">
                          <p><strong>Date:</strong> {selectedInterview.date.toDateString()}</p>
                          <p><strong>Time:</strong> {selectedInterview.time}</p>
                          <p><strong>Zoom:</strong>{" "}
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

export default CandidateHeroSection;
