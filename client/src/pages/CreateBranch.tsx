"use client";

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import toast from "react-hot-toast";

const CreateBranch = () => {
  const [formData, setFormData] = useState({
    name: "",
    city: "",
    state: "",
    address: "",
    manager: "",
    employees: "",
    password: "",
  });

  const [branchId, setBranchId] = useState("");
  const navigate = useNavigate();

  const companyId = localStorage.getItem("company_id"); 

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  useEffect(() => {
    if (!companyId) {
      toast.error("Session expired. Please login again.");
      navigate("/auth/company/login");
    }
  }, [companyId, navigate]);

  const sanitize = (str: string) =>
    str.trim().toLowerCase().replace(/\s+/g, "_").replace(/[^a-z0-9_]/g, "");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => {
      const updated = { ...prev, [name]: value };

      if (name === "name" && companyId) {
        const newBranchId = `${companyId}_${sanitize(value)}`;
        setBranchId(newBranchId);
      }

      return updated;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!companyId) {
      toast.error("Invalid company session.");
      return;
    }

    const finalData = {
      ...formData,
      branchId,
      companyId: parseInt(companyId),
      employees: parseInt(formData.employees),
    };

    try {
      const res = await fetch("http://localhost:3000/api/branches", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(finalData),
      });

      const data = await res.json();

      if (res.ok) {
        toast.success(`Branch '${data.branch.name}' created successfully!`);

        // Reset form
        setFormData({
          name: "",
          city: "",
          state: "",
          address: "",
          manager: "",
          employees: "",
          password: "",
        });
        setBranchId("");

        setTimeout(() => {
          navigate(`/company/${companyId}/home`); // ✅ redirect to dynamic home
        }, 1500);
      } else {
        toast.error(`Failed: ${data.error || "Unable to create branch"}`);
      }
    } catch (error) {
      console.error("Submit error:", error);
      toast.error("Server error. Please try again.");
    }
  };

  return (
    <section className="min-h-screen bg-white py-20 px-4" data-aos="fade-up">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-extrabold text-gray-900 font-serif">
            Create <span className="text-[#e09040]">Branch</span>
          </h2>
          <p className="text-sm text-gray-600 mt-2">
            Fill in the form to register a new branch.
          </p>
        </div>

        <Card className="shadow-md hover:shadow-lg transition">
          <CardContent className="p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Branch Name */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Branch Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Eg. Bangalore HQ"
                  className="w-full px-4 py-2 border rounded-md text-sm outline-blue-300"
                />
              </div>

              {/* Auto-generated Branch ID */}
              {branchId && (
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">
                    Branch ID
                  </label>
                  <input
                    type="text"
                    value={branchId}
                    readOnly
                    className="w-full px-4 py-2 bg-gray-100 border rounded-md text-sm text-gray-700 cursor-not-allowed"
                  />
                </div>
              )}

              {/* City */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  City
                </label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  required
                  placeholder="Eg. Mumbai"
                  className="w-full px-4 py-2 border rounded-md text-sm outline-blue-300"
                />
              </div>

              {/* State */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  State
                </label>
                <input
                  type="text"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  required
                  placeholder="Eg. Maharashtra"
                  className="w-full px-4 py-2 border rounded-md text-sm outline-blue-300"
                />
              </div>

              {/* Full Address */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Full Address
                </label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                  placeholder="Complete address with pin code"
                  className="w-full px-4 py-2 border rounded-md text-sm outline-blue-300"
                  rows={3}
                />
              </div>

              {/* Manager Name */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Manager Name
                </label>
                <input
                  type="text"
                  name="manager"
                  value={formData.manager}
                  onChange={handleChange}
                  required
                  placeholder="Full name of branch head"
                  className="w-full px-4 py-2 border rounded-md text-sm outline-blue-300"
                />
              </div>

              {/* Employees */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Total Employees
                </label>
                <input
                  type="number"
                  name="employees"
                  value={formData.employees}
                  onChange={handleChange}
                  required
                  placeholder="Eg. 24"
                  className="w-full px-4 py-2 border rounded-md text-sm outline-blue-300"
                />
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Branch Password
                </label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  placeholder="Set secure password"
                  className="w-full px-4 py-2 border rounded-md text-sm outline-blue-300"
                />
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                className="w-full !bg-[#0097b2] hover:bg-[#007d94] text-white py-2 rounded-md text-sm mt-4"
              >
                Create Branch
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default CreateBranch;
