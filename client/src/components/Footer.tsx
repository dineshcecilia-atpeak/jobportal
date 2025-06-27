//import React from 'react';
import {
  FaFacebookF,
  FaXTwitter,
  FaYoutube,
  FaInstagram,
  FaPinterestP,
  FaTiktok
} from 'react-icons/fa6';
import { MdEmail } from 'react-icons/md';
import { PiBriefcase } from 'react-icons/pi';

const Footer = () => {
  return (
    <footer className="bg-white text-black py-10">
      <div className="mt-10 border-t pt-6 px-4 max-w-7xl mx-auto flex flex-col md:flex-row flex-wrap justify-between items-center text-sm text-gray-600">
</div>
      {/* Grid Container */}
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 sm:gap-12 md:gap-20">
        {/* Logo & Description */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-xl font-semibold text-gray-800">
            <PiBriefcase className="text-2xl" />
            Job
          </div>
          <p className="text-sm text-gray-700 lg:text-justify">
            Job Portal is more than just a platform – it's a movement to transform the future of work. We empower individuals with access to meaningful opportunities and provide companies with intelligent hiring solutions.
          </p>
        </div>

        {/* Company Links */}
        <div className="space-y-4">
          <h3 className="font-bold text-lg text-gray-900">Company</h3>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="hover:underline">About Us </li>
            <li className="hover:underline">Contact us </li>
            <li className="hover:underline">For Candidates </li>
            <li className="hover:underline">For Employers</li>
          </ul>
        </div>

        {/* Job Categories */}
        <div className="space-y-4">
          <h3 className="font-bold text-lg text-gray-900">Job Categories</h3>
          <ul className="space-y-2 text-sm text-gray-700">
            <li>Telecommunications</li>
            <li>Hotels & Tourism</li>
            <li>Construction</li>
            <li>Education</li>
            <li>Financial Services</li>
          </ul>
        </div>

        {/* Connect With Us */}
        <div className="space-y-4">
          <h3 className="font-bold text-lg text-gray-900">CONNECT WITH US</h3>
          <div className="flex gap-4 text-lg text-gray-800">
            <FaFacebookF className="cursor-pointer hover:text-[#0097b2] transition" />
            <FaXTwitter className="cursor-pointer hover:text-[#0097b2] transition" />
            <FaYoutube className="cursor-pointer hover:text-[#0097b2] transition" />
            <FaInstagram className="cursor-pointer hover:text-[#0097b2] transition" />
            <FaPinterestP className="cursor-pointer hover:text-[#0097b2] transition" />
            <FaTiktok className="cursor-pointer hover:text-[#0097b2] transition" />
          </div>
          <p className="text-sm text-gray-700">Facing any issues?</p>
          <p className="text-sm text-gray-700">Feel free to reach out to us via email. We’re here to help!</p>
          <button className="!bg-[#e44d3a] text-white flex items-center gap-2 px-4 py-2 text-sm rounded shadow hover:brightness-110 transition">
            <MdEmail /> Contact Support
          </button>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mt-10 border-t pt-6 px-4 max-w-7xl mx-auto flex flex-col md:flex-row flex-wrap justify-between items-center text-sm text-gray-600">
        <p className="text-center md:text-left">
          © Copyright Job Portal 2024. Designed by Interns: <span className="font-medium">Cecilia, Suwinsa, Siddhesh, Sudhanshu</span>
        </p>
        <div className="flex gap-4 mt-4 md:mt-0">
        </div>
      </div>
    </footer>
  );
};

export default Footer;
