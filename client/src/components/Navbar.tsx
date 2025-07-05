import React, { useState } from 'react';
import {
    HoverCard,
    HoverCardTrigger,
    HoverCardContent
} from "@/components/ui/hover-card";
import { Button } from "@/components/ui/button";
import { FaBars, FaTimes } from 'react-icons/fa';
import logo from '@/assets/logo.png';
import { NavLink } from "react-router-dom";


//Tailwind is working what is the problem
const Navbar: React.FC = () => {
    const [menuOpen, setMenuOpen] = useState<boolean>(false);

    return (
        <div className="bg-white shadow-md z-50 relative">
            <div className="flex  items-center justify-between mx-auto max-w-7xl h-16 px-4 w-full">
                {/* Logo */}
                <div className="flex items-center gap-x-3">
                    <img src={logo} alt="logo" className="h-9 w-9 object-contain" />
                    <h2 className='text-2xl font-bold text-[#e09040]'>
                        Job<span className='text-[#0097b2]'>Portal</span>
                    </h2>
                </div>

                {/* Desktop Menu */}
                <div className="hidden md:flex flex-1 justify-center">
                    <ul className="flex font-medium items-center gap-8 text-gray-700">
                        <li className="cursor-pointer hover:text-[#0097b2]">Home</li>
                        <li className="cursor-pointer hover:text-[#0097b2]">About Us</li>
                        <li className="cursor-pointer hover:text-[#0097b2]">Contact Us</li>
                    </ul>
                </div>

                {/* Right Menu - Desktop */}
                <div className="hidden md:flex items-center gap-5 text-gray-700">
                    <li className="list-none cursor-pointer hover:text-[#0097b2]">Login</li>
                    <li className="list-none cursor-pointer hover:text-[#0097b2]">
                        <Button className="!bg-[#e09040] !text-white !opacity-100 hover:!bg-[#cc7f36]">
                            Register
                        </Button>

                    </li>
                    <HoverCard openDelay={0} closeDelay={100}>
                        <HoverCardTrigger asChild>
                            <div className="cursor-pointer font-medium text-gray-800 hover:underline hover:decoration-[#e09040] hover:underline-offset-[10px] transition">
                                For employers/admin <span className="ml-1">▼</span>
                            </div>
                        </HoverCardTrigger>
                        <HoverCardContent className="mt-2 w-60 bg-white rounded-xl shadow-lg px-4 py-3 space-y-2">
                            <NavLink
                                to="/auth/company/login"
                                className={({ isActive }) =>
                                    `transition cursor-pointer ${isActive
                                        ? "text-[#0097b2] font-semibold underline"
                                        : "text-[#333] hover:text-[#0097b2]"}`
                                }
                            >
                                Company Login
                            </NavLink>
                            <div className="text-[#333] hover:text-[#0097b2] cursor-pointer transition">
                                Admin Login
                            </div>
                        </HoverCardContent>

                    </HoverCard>
                </div>

                {/* Hamburger Icon - Mobile */}
                <div className="md:hidden">
                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="text-gray-700 text-xl focus:outline-none"
                        aria-label="Toggle menu"
                    >
                        {menuOpen ? <FaTimes /> : <FaBars />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {menuOpen && (
                <div className="md:hidden px-4 pt-4 pb-6 bg-white shadow-inner space-y-4">
                    <ul className="space-y-3 text-gray-700 font-medium">
                        <li className="cursor-pointer hover:text-[#0097b2]">Home</li>
                        <li className="cursor-pointer hover:text-[#0097b2]">About Us</li>
                        <li className="cursor-pointer hover:text-[#0097b2]">Contact Us</li>
                        <li className="cursor-pointer hover:text-[#0097b2]">Login</li>
                        <li>
                            <Button className="bg-[#e09040] text-white hover:bg-[#cc7f36] w-full text-sm rounded-md shadow-md">
                                Register
                            </Button>
                        </li>
                        <div className="pt-2 border-t border-gray-200">
                            <div className="text-sm font-medium mb-1 text-gray-500">For employers/admin</div>
                            <div className="text-[#333] hover:text-[#0097b2] cursor-pointer transition">Company Login</div>
                            <div className="text-[#333] hover:text-[#0097b2] cursor-pointer transition">Admin Login</div>
                        </div>
                    </ul>
                </div>
            )}
        </div>
    );
};

export default Navbar;
