// candiate profile card component

import React from "react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { FaMapMarkerAlt } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";

type ProfileProps = {
  name: string;
  title: string;
  description: string;
  profileImage: string;
  location: string;
  email: string;
  roles?: string[];
};

const CandiateProfileCard: React.FC<ProfileProps> = ({
  name,
  title,
  description,
  profileImage,
  location,
  email,
  roles = [],
}) => {
  const getInitials = () =>
    name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();

  return (
    <div className="p-5 w-80 text-gray-800">
      {/* Header */}
      <div className="flex items-center gap-4 mb-4">
        <Avatar className="w-16 h-16 ring-2 ring-[#e09040]">
          <AvatarImage
            src={profileImage}
            alt={name}
            className="object-cover"
          />
          <AvatarFallback className="text-md font-semibold text-[#e09040]">
            {getInitials()}
          </AvatarFallback>
        </Avatar>
        <div>
          <h2 className="text-lg font-semibold">{name}</h2>
          <p className="text-sm text-gray-500">{title}</p>
          <div className="flex flex-wrap gap-1 mt-1">
            {roles.map((role, idx) => (
              <span
                key={idx}
                className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full"
              >
                {role}
              </span>
            ))}
          </div>
        </div>
      </div>

      <hr className="my-3 border-gray-200" />

      {/* Description */}
      <p className="text-sm text-gray-600 mb-4 line-clamp-3">{description}</p>

      <hr className="my-3 border-gray-200" />

      {/* Info */}
      <div className="text-sm text-gray-600 flex items-center gap-2 mb-1">
        <FaMapMarkerAlt className="text-[#0097b2]" />
        <strong className="text-gray-700">{location}</strong>
      </div>
      <div className="text-sm text-gray-600 flex items-center gap-2 mb-4">
        <HiOutlineMail className="text-[#0097b2]" />
        <strong className="text-gray-700">{email}</strong>
      </div>

      <hr className="my-3 border-gray-200" />

      {/* Buttons */}
      <div className="flex gap-2 pt-1">
        <Button className="w-full !bg-white !text-[#0097b2] !border !border-[#0097b2] hover:!bg-[#f0faff]">
          View Profile
        </Button>
        <Button className="w-full !bg-[#e09040] !text-white hover:!bg-[#cc7f36]">
          Logout
        </Button>
      </div>
    </div>
  );
};

export default CandiateProfileCard;
