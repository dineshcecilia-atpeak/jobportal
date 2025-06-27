import React, { useState } from 'react';
import {
    Popover,
    PopoverTrigger,
    PopoverContent,
} from "@/components/ui/popover";
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { FaSearch } from 'react-icons/fa';
import logo from '@/assets/logo.png';
import CandiateProfileCard from '@/components/ui/CandiateProfileCard';
import profile from '@/assets/profile.png';

const HomeNavbar: React.FC = () => {
    const [query, setQuery] = useState('');

    const profileData = {
        name: "CECILIA DINESH",
        title: "Engineering Student at XYZ University",
        description:
            "Passionate about building impactful software, designing seamless user experiences, and solving real-world problems using technology.",
        profileImage: profile,
        location: "Chennai, India",
        email: "cecilia@example.com",
        roles: ["Frontend Developer", "Open Source Contributor"],
    };

    return (
        <div className="bg-white shadow-md z-50 relative">
            <div className="flex items-center justify-between mx-auto max-w-7xl h-16 px-4 w-full">
                {/* Logo */}
                <div className="flex items-center gap-x-3 flex-shrink-0">
                    <img src={logo} alt="logo" className="h-9 w-9 object-contain" />
                    <h2 className="text-2xl font-bold text-[#e09040]">
                        Job<span className="text-[#0097b2]">Portal</span>
                    </h2>
                </div>

                {/* Search Bar */}
                <div className="hidden md:flex items-center gap-6">
                    <Popover>
                        <PopoverTrigger asChild>
                        <div
    className="flex items-center bg-gray-100 rounded-full px-4 py-2 cursor-pointer hover:ring-2 ring-blue-500 transition w-48 md:w-96"
>
    <FaSearch className="text-gray-500 text-sm" />
    <input
        type="text"
        placeholder="Search..."
        className="bg-transparent outline-none text-sm px-3 text-gray-600 placeholder:text-gray-400 w-full"
        readOnly
    />
</div>

                        </PopoverTrigger>
                        <PopoverContent
                            side="bottom"
                            align="center"
                            className="absolute top-full mt-2 left-1/2 -translate-x-1/2 w-[90vw] max-w-4xl rounded-full shadow-lg border border-gray-200 px-6 py-3 flex items-center gap-4 bg-white z-50"
                        >
                            <input
                                type="text"
                                placeholder="Enter keyword / designation / companies"
                                className="flex-1 bg-transparent outline-none text-sm text-gray-600 placeholder:text-gray-400"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                            />
                            <div className="border-l border-gray-200 h-5"></div>
                            <select className="text-sm text-gray-600 bg-transparent outline-none">
                                <option>Select experience</option>
                                <option>0-1 years</option>
                                <option>1-3 years</option>
                                <option>3-5 years</option>
                            </select>
                            <div className="border-l border-gray-200 h-5"></div>
                            <input
                                type="text"
                                placeholder="Enter location"
                                className="text-sm bg-transparent outline-none text-gray-600 placeholder:text-gray-400"
                            />
                            <Button className="!bg-[#2563eb] !hover:bg-[#1d4ed8] !text-white !px-5 !py-2 !rounded-full !text-sm !flex !items-center !gap-2">
                                <FaSearch /> Search
                            </Button>
                        </PopoverContent>
                    </Popover>
                </div>

                {/* Menu and Profile */}
                <div className="flex items-center gap-6 text-gray-700">
                    <ul className="hidden md:flex font-medium items-center gap-6 text-gray-700">
                        <li className="cursor-pointer hover:text-[#0097b2]">Home</li>
                        <li className="cursor-pointer hover:text-[#0097b2]">Jobs</li>
                        <li className="cursor-pointer hover:text-[#0097b2]">Analytics</li>
                        
                    </ul>

                    {/* Profile Popover */}
                    <Popover>
                        <PopoverTrigger asChild>
                            <Avatar className="w-10 h-10 cursor-pointer ring-2 ring-[#e09040] hover:ring-[#0097b2] transition duration-300">
                                <AvatarImage
                                    src={profileData.profileImage}
                                    alt={profileData.name}
                                    className="object-cover"
                                />
                                <AvatarFallback className="bg-[#fcd9b3] text-[#e09040] font-semibold text-sm">
                                    {profileData.name
                                        .split(" ")
                                        .map((n) => n[0])
                                        .join("")
                                        .toUpperCase()}
                                </AvatarFallback>
                            </Avatar>
                        </PopoverTrigger>
                        <PopoverContent side="bottom" align="end" className="p-0 w-auto">
                            <CandiateProfileCard {...profileData} />
                        </PopoverContent>
                    </Popover>
                </div>
            </div>
        </div>
    );
};

export default HomeNavbar;
