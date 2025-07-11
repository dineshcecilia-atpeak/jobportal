// File: CompanyProfileCard.tsx
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { FaMapMarkerAlt } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";
import toast from "react-hot-toast";
import { getProfilePicUrl } from "@/utils/imageUtils"; // ✅ import utility

type CompanyProfileProps = {
  company_name: string;
  profile_pic: string;
  company_description: string;
  industry_type: string[];
  website: string;
  location: string;
  email: string;
};

const CompanyProfileCard: React.FC<CompanyProfileProps> = ({
  company_name,
  profile_pic,
  company_description,
  industry_type,
  website,
  location,
  email,
}) => {
  const getInitials = () =>
    company_name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();

  const [expanded, setExpanded] = useState(false);
  const navigate = useNavigate();
  const companyId = localStorage.getItem("company_id");

  const profilePicUrl = getProfilePicUrl(profile_pic); // ✅ use utility here

  const handleLogout = () => {
    localStorage.removeItem("company_id");
    localStorage.removeItem("access_token");
    toast.success("Logged out successfully!");
    navigate("/");
  };

  return (
    <div className="p-5 w-80 text-gray-800">
      {/* Header */}
      <div className="flex items-center gap-4 mb-4">
        <Avatar className="w-16 h-16 ring-2 ring-[#e09040]">
          <AvatarImage
            src={profilePicUrl}
            alt={company_name}
            className="object-cover"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = "/default-company-logo.png"; // ✅ fallback
            }}
          />
          <AvatarFallback className="text-md font-semibold text-[#e09040]">
            {getInitials()}
          </AvatarFallback>
        </Avatar>

        <div>
          <h2 className="text-lg font-semibold">{company_name}</h2>
          <a
            href={website}
            target="_blank"
            className="text-sm text-blue-600 underline hover:text-blue-800"
            rel="noopener noreferrer"
          >
            {website.replace(/^https?:\/\//, "")}
          </a>
          <div className="flex flex-wrap gap-1 mt-1">
            {industry_type.map((industry, idx) => (
              <span
                key={idx}
                className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full"
              >
                {industry}
              </span>
            ))}
          </div>
        </div>
      </div>

      <hr className="my-3 border-gray-200" />

      {/* Description */}
      <div className="text-sm text-gray-600 mb-4">
        <p className={`text-justify ${expanded ? "" : "line-clamp-3"}`}>
          {company_description}
        </p>
        {company_description.length > 120 && (
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-[#0097b2] text-xs mt-1 underline hover:text-blue-800"
          >
            {expanded ? "Read less" : "Read more"}
          </button>
        )}
      </div>

      <hr className="my-3 border-gray-200" />

      {/* Info */}
      <div className="text-sm text-gray-600 flex items-center gap-2 mb-1">
        <FaMapMarkerAlt className="text-[#0097b2]" />
        <strong className="text-gray-700">{location}</strong>
      </div>
      {email && (
        <div className="text-sm text-gray-600 flex items-center gap-2 mb-4">
          <HiOutlineMail className="text-[#0097b2]" />
          <strong className="text-gray-700">{email}</strong>
        </div>
      )}

      <hr className="my-3 border-gray-200" />

      {/* Buttons */}
      <div className="flex gap-2 pt-1">
        <Link to={`/company/${companyId}/profile`} className="w-full">
          <Button className="w-full !bg-white !text-[#0097b2] !border !border-[#0097b2] hover:!bg-[#f0faff]">
            View Company
          </Button>
        </Link>

        <Button
          onClick={handleLogout}
          className="w-full !bg-[#e09040] !text-white hover:!bg-[#cc7f36]"
        >
          Logout
        </Button>
      </div>
    </div>
  );
};

export default CompanyProfileCard;
