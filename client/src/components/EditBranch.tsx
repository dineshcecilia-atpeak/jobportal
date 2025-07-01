"use client";

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import toast from "react-hot-toast";

interface EditBranchProps {
  branchToEdit: {
    id: number;
    branchId: string;
    name: string;
    city: string;
    state: string;
    address: string;
    manager: string;
    employees: number;
    password: string;
    companyId: number;
  };
  onCancel?: () => void;
  onSuccess?: () => void;
}

const EditBranch: React.FC<EditBranchProps> = ({
  branchToEdit,
  onCancel,
  onSuccess,
}) => {
  // Debug: verify branchToEdit received correctly
  console.log("EditBranch received branchToEdit:", branchToEdit);

  const [formData, setFormData] = useState({
    name: branchToEdit.name,
    city: branchToEdit.city,
    state: branchToEdit.state,
    address: branchToEdit.address,
    manager: branchToEdit.manager,
    employees: branchToEdit.employees.toString(),
    password: branchToEdit.password,
  });

  const [branchId] = useState(branchToEdit.branchId);
  const companyId = branchToEdit.companyId;
  const navigate = useNavigate();

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Confirm branchToEdit.id is present here
    console.log("Submitting update for branch ID:", branchToEdit.id);

    const finalData = {
      ...formData,
      branchId,
      companyId,
      employees: parseInt(formData.employees),
    };

    try {
      const res = await fetch(`http://localhost:3000/api/branches/${branchToEdit.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(finalData),
      });

      const data = await res.json();

      if (res.ok) {
        toast.success(`Branch '${data.branch.name}' updated successfully!`);
        if (onSuccess) onSuccess();
        else setTimeout(() => navigate("/company/home"), 1500);
      } else {
        toast.error(`Failed: ${data.error || "Update failed"}`);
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
            Edit <span className="text-[#e09040]">Branch</span>
          </h2>
          <p className="text-sm text-gray-600 mt-2">
            Update the form and submit to save changes.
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
                  disabled
                  className="w-full px-4 py-2 bg-gray-100 border rounded-md text-sm text-gray-700 cursor-not-allowed"
                />
              </div>

              {/* Branch ID */}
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

              {/* Address */}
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

              {/* Manager */}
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

              {/* Submit */}
              <Button
                type="submit"
                className="w-full !bg-[#0097b2] hover:bg-[#007d94] text-white py-2 rounded-md text-sm mt-4"
              >
                Update Branch
              </Button>

              {onCancel && (
                <Button
                  type="button"
                  variant="outline"
                  className="w-full mt-2"
                  onClick={onCancel}
                >
                  Cancel
                </Button>
              )}
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default EditBranch;
