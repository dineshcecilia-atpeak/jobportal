"use client";

import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import EditBranch from "@/components/EditBranch";

interface Branch {
  id: number;
  branchId: string;
  name: string;
  city: string;
  state: string;
  location?: string;
  manager: string;
  employees: number;
  password: string;
  companyId: number;
}

const Branches = () => {
  const [branches, setBranches] = useState<Branch[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editingBranch, setEditingBranch] = useState<Branch | null>(null);

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  useEffect(() => {
    fetchBranches();
  }, []);

  const fetchBranches = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:3000/api/branches");
      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
      const data = await res.json();

      // Normalize backend fields to frontend expected fields
      const normalizedBranches = data.map((branch: any) => ({
        id: branch.id || branch.branch_id,               // use id or fallback branch_id
        branchId: branch.branch_id ? String(branch.branch_id) : "", // convert to string
        name: branch.name,
        city: branch.city,
        state: branch.state,
        location: branch.city && branch.state ? `${branch.city}, ${branch.state}` : "",
        manager: branch.manager,
        employees: branch.employees,
        password: branch.password,
        companyId: branch.company_id || branch.companyId,
      }));

      console.log("Normalized branches:", normalizedBranches);
      setBranches(normalizedBranches);
      setError(null);
    } catch (err: any) {
      setError(err.message || "Failed to fetch branches");
    } finally {
      setLoading(false);
    }
  };

  const handleEditClick = (branch: Branch) => {
    console.log("Editing branch selected:", branch);  // DEBUG
    setEditingBranch(branch);
  };

  const handleCancelEdit = () => {
    setEditingBranch(null);
  };

  const handleUpdateSuccess = () => {
    fetchBranches();
    setEditingBranch(null);
  };

  if (loading) return <p className="text-center mt-10">Loading branches...</p>;
  if (error) return <p className="text-center mt-10 text-red-600">Error: {error}</p>;

  return (
    <section className="bg-white py-16 px-4" data-aos="fade-up" data-aos-delay="200">
      <div className="max-w-[1300px] mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 font-serif">
            Manage <span className="text-[#e09040]">Branches</span>
          </h2>
          <p className="text-sm text-gray-600 mt-2">
            Create new branches or explore existing ones below.
          </p>
        </div>

        {!editingBranch && (
          <>
            <div className="flex justify-center mb-10 gap-4 flex-col sm:flex-row items-center">
              <Button
                onClick={() => (window.location.href = "/company/createbranch")}
                className="!bg-[#0097b2] hover:bg-[#007d94] text-white text-sm px-5 py-2 rounded-md"
              >
                Create New Branch
              </Button>

              <Button
                variant="outline"
                className="border border-[#0097b2] text-[#0097b2] hover:bg-[#e6f7fa] px-6 py-2 text-sm"
                onClick={() => window.location.reload()}
              >
                Refresh List
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {branches.length === 0 ? (
                <p className="text-center text-gray-500 mt-10">No branches available.</p>
              ) : (
                branches.map((branch) => (
                  <Card
                    key={branch.id}
                    className="hover:scale-[1.02] transition-transform duration-300 shadow-md"
                    data-aos="fade-up"
                    data-aos-delay="100"
                  >
                    <CardContent className="p-6">
                      <h3 className="text-lg font-semibold text-gray-800">{branch.name}</h3>
                      <p className="text-sm text-gray-500">{branch.location}</p>

                      <div className="mt-4 space-y-1 text-sm text-gray-700">
                        <p><strong>Manager:</strong> {branch.manager}</p>
                        <p><strong>Employees:</strong> {branch.employees}</p>
                      </div>

                      <Button
                        variant="outline"
                        className="mt-4"
                        onClick={() => handleEditClick(branch)}
                      >
                        Edit
                      </Button>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </>
        )}

        {editingBranch && (
          <EditBranch
            branchToEdit={editingBranch}
            onCancel={handleCancelEdit}
            onSuccess={handleUpdateSuccess}
          />
        )}
      </div>
    </section>
  );
};

export default Branches;
