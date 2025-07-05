import { Link, useNavigate } from "react-router-dom";
import React, { FormEvent, useState } from "react";
import Navbar from "../components/Navbar.tsx";
import axios from "axios";

const LoginCompany: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
  
    try {
      const { data } = await axios.post(
        "http://localhost:3000/api/auth/login",
        { email, password },
        { withCredentials: true }
      );
  
      localStorage.setItem("company_id", data.company_id);
      localStorage.setItem("company_email", data.email);
  
      alert(data.message || "Login successful!");
      navigate(`/company/${data.company_id}/onboarding`);
    } catch (err: any) {
      console.error(err);
      setError(
        err.response?.data?.message || "Something went wrong. Please try again."
      );
    }
  };
  
  const inputcss =
    "w-full px-4 py-2 border-2 border-gray-300 rounded-xl focus:border-[#0097b2] focus:outline-none";

  return (
    <div className="relative bg-white min-h-screen overflow-hidden">
      <Navbar />

      <div className="flex items-center justify-center pt-32 sm:pt-40 px-4 sm:px-6 lg:px-8 relative z-0">
        <div className="bg-white shadow-2xl rounded-2xl overflow-hidden max-w-4xl w-full grid grid-cols-1 md:grid-cols-2">
          {/* Left Section */}
          <div className="bg-[#0097b2] text-white flex flex-col justify-center items-center p-6 md:p-10">
            <h2 className="text-2xl md:text-3xl font-extrabold mb-4 text-center">
              Welcome Back!
            </h2>
            <p className="mb-6 text-m md:text-xl font-light text-center">
              Log in to post jobs and manage your company profile.
            </p>

            <div className="mt-6 text-m text-center">
              New company?{" "}
              <Link to="/auth/company/register">
                <span className="underline cursor-pointer font-semibold hover:text-gray-200">
                  Register now
                </span>
              </Link>
            </div>
          </div>

          {/* Right Section */}
          <div className="bg-white p-6 md:p-10">
            <h2 className="text-lg md:text-xl font-bold text-gray-800">
              Company Login
            </h2>
            <p className="mb-6 text-sm md:text-base text-gray-500">
              Enter your credentials to continue
            </p>

            {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

            <form className="space-y-4" onSubmit={handleLogin}>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="your@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className={inputcss}
                />
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                  Password <span className="text-red-500">*</span>
                </label>
                <input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className={inputcss}
                />
              </div>

              <div className="text-right mt-1">
                <Link
                  to="/auth/forgot-password"
                  className="text-sm text-[#0097b2] hover:underline"
                >
                  Forgot Password?
                </Link>
              </div>

              <button
                type="submit"
                className="w-full bg-[#e09040] hover:bg-[#cc7f36] text-white py-3 rounded-md font-semibold text-lg"
              >
                Login
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginCompany;