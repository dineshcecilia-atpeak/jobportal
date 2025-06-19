import React from "react";
import { Button } from "@/components/ui/button";
import { Pencil, Link as LinkIcon } from "lucide-react";
import { FiExternalLink } from "react-icons/fi";


const ProfilePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header Banner */}
      <div
        className="w-full h-56 bg-cover bg-center bg-no-repeat rounded-b-xl shadow"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1600&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-white/70 backdrop-blur-sm"></div>

      </div>


      {/* Content Container */}
      <div className="relative -mt-24 mx-auto max-w-7xl px-4 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left - Main Card */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-lg p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-4">
              <div className="h-16 w-16 bg-gray-900 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                <span className="uppercase">R</span>
              </div>
              <div>
                <h1 className="text-2xl font-semibold">Recruit</h1>
                <p className="text-sm text-gray-500">California, United States</p>
              </div>
            </div>
            <div className="space-x-2">
              <Button
                className="!bg-[#e09040] !hover:bg-[#cb7c2e] !text-white"
                size="sm"
              >
                <Pencil className="w-4 h-4 mr-1" />
                Edit Profile
              </Button>

              <Button
                className="!bg-[#0097b2] !hover:bg-[#007a91] !text-white"
                size="sm"
              >
                <LinkIcon className="w-4 h-4 mr-1" />
                Copy Link
              </Button>

            </div>

          </div>



          {/* Website */}
          <a
            href="https://yourcompanywebsite.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#0097b2] hover:text-[#007a91] text-sm underline mb-6 inline-flex items-center gap-1"
          >
            <FiExternalLink className="inline-block" />
            www.yourcompanywebsite.com
          </a>


          {/* Tabs */}
          <div className="border-b border-gray-200 mb-4">
            <div className="flex space-x-4 text-sm">
              <button className="text-purple-600 font-semibold border-b-2 border-purple-600 pb-2">Overview</button>
              <button className="text-gray-500 pb-2">About</button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="text-center">
              <p className="text-gray-500 text-xs">Recurring Revenue</p>
              <p className="text-xl font-bold">2.5 B</p>
            </div>
            <div className="text-center">
              <p className="text-gray-500 text-xs">Total Employees</p>
              <p className="text-xl font-bold">2.5 K</p>
            </div>
            <div className="text-center">
              <p className="text-gray-500 text-xs">Industry Type</p>
              <p className="text-xl font-bold">SaaS / Genomics</p>
            </div>
          </div>

          {/* About Section - description of company*/}
          <div>
            <h2 className="font-semibold text-gray-800 mb-2">About Recruit</h2>
            <p className="text-sm text-gray-700 leading-relaxed">
              UI/UX designers – how would you like to work within a successful SaaS based firm in downtown Toronto,
              building customized tools for one of the largest genomics sequencing projects in the world?
            </p>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="bg-white rounded-xl shadow-md p-6 space-y-4">
          {/* Address */}
          <div>
            <p className="text-gray-400 text-xs uppercase">Address</p>
            <p className="text-gray-800 font-medium">123 Genomics Ave, Downtown</p>
          </div>

          {/* Industry */}
          <div>
            <p className="text-gray-400 text-xs uppercase">Industry Type</p>
            <p className="text-gray-800 font-medium">SaaS / Genomics</p>
          </div>

          {/* City, State, Country */}
          <div>
            <p className="text-gray-400 text-xs uppercase">City</p>
            <p className="text-gray-800 font-medium">Toronto</p>

            <p className="text-gray-400 text-xs uppercase mt-2">State</p>
            <p className="text-gray-800 font-medium">Ontario</p>

            <p className="text-gray-400 text-xs uppercase mt-2">Country</p>
            <p className="text-gray-800 font-medium">Canada</p>
          </div>

          {/* Live Map */}
          <div className="pt-4">
            <p className="text-gray-400 text-xs uppercase mb-2">Location Map</p>
            <iframe
              title="Company Location"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-79.41%2C43.64%2C-79.37%2C43.66&layer=mapnik&marker=43.65,-79.39"
              width="100%"
              height="200"
              className="rounded-md border"
            ></iframe>

          </div>
        </div>

      </div>
    </div>
  );
};

export default ProfilePage;
