import React, { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import AOS from "aos";
import "aos/dist/aos.css";
import { FiLink, FiEye } from "react-icons/fi";
import axios from "axios";
import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from "recharts";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useParams } from "react-router-dom";

interface HeadquarterProfile {
    hq_id: number;
    hq_name: string;
    hq_address: string;
    hq_contact: string;
    created_at: string;
    updated_at: string;
    company_id: number;
}


interface Props {
    profile: HeadquarterProfile;
    onEdit: () => void;
}

interface Branch {
    name: string;
    status: "pending" | "accepted" | "rejected";
    details: any;
}

const COLORS = ["#facc15", "#4ade80", "#f87171"]; // yellow, green, red

const HeadquarterProfileView: React.FC<Props> = ({ profile, onEdit }) => {
    const [branches, setBranches] = useState<Branch[]>([]);
    const [viewBranch, setViewBranch] = useState<any | null>(null);
    const [filterStatus, setFilterStatus] = useState<"all" | "pending" | "accepted" | "rejected">("all");
    const [searchText, setSearchText] = useState<string>("");
    const [loading, setLoading] = useState<boolean>(true);
    const { hqId } = useParams<{ hqId: string }>();

    useEffect(() => {
        AOS.init({ duration: 1000 });

        const fetchBranches = async () => {
            try {
                const response = await axios.get(`/api/company/branches/headquarter/${hqId}`);

                const data = response.data;

                if (!Array.isArray(data)) {
                    console.error("Expected an array of branches, got:", data);
                    toast.error("Invalid data format received from the server.");
                    return;
                }

                const mappedBranches: Branch[] = data.map((item: any) => ({
                    name: item.name || item.details?.branch_name || "Unnamed Branch", 
                    status: item.status || item.branch_status || item.details?.status || "pending",
                    details: item.details || {
                    branch_name: item.branch_name,
                        company_name: item.company_name,
                        manager_name: item.manager_name,
                        company_description: item.company_description,
                        address: item.address,
                        city: item.city,
                        state: item.state,
                        contact_number: item.contact_number,
                        contact_email: item.contact_email,
                        website: item.website,
                        linkedin_url: item.linkedin_url,
                        twitter_url: item.twitter_url,
                    },
                }));

                setBranches(mappedBranches);
            } catch (error) {
                console.error("Error fetching branches:", error);
                toast.error("Failed to load branches.");
            } finally {
                setLoading(false);
            }
        };


        fetchBranches();
    }, [hqId]);

    const handleCopyLink = () => {
        const url = `${window.location.origin}/headquarters/${profile.hq_id}`;
        navigator.clipboard.writeText(url);
        toast.success("Headquarter link copied to clipboard!");
    };

    const updateStatus = async (index: number, newStatus: "accepted" | "rejected") => {
        // Optimistically update UI immediately
        setBranches((prev) =>
            prev.map((b, i) => (i === index ? { ...b, status: newStatus } : b))
        );
    
        try {
            await axios.put(`/api/company/branches/update-status`, {
                hqId: profile.hq_id,
                branchName: branches[index].name.trim(),
                status: newStatus,
            });            
              
            toast.success(`Branch marked as ${newStatus}`);
        } catch (error) {
            console.error("Failed to update branch status:", error);
            toast.error("Status update failed.");
            // Rollback UI update if error
            setBranches((prev) =>
                prev.map((b, i) => (i === index ? { ...b, status: "pending" } : b))
            );
        }
    };
    
    const filteredBranches = branches.filter(
        (branch) =>
            (filterStatus === "all" || branch.status === filterStatus) &&
            branch.name.toLowerCase().includes(searchText.toLowerCase())
    );

    const statusCounts = branches.reduce(
        (acc, branch) => {
            acc[branch.status]++;
            return acc;
        },
        { pending: 0, accepted: 0, rejected: 0 }
    );

    const pieData = [
        { name: "Pending", value: statusCounts.pending },
        { name: "Accepted", value: statusCounts.accepted },
        { name: "Rejected", value: statusCounts.rejected },
    ];

    return (
        <section className="min-h-screen py-10 px-6 sm:px-10 md:px-16 lg:px-24 bg-gray-50">
            <ToastContainer />
            <div className="w-full bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col lg:flex-row" data-aos="fade-up">
                {/* Sidebar */}
                <aside className="bg-[#004d6d] text-white w-full lg:w-72 flex flex-col items-center p-8 space-y-6">
                    <div className="w-32 h-32 rounded-full bg-white text-[#004d6d] flex items-center justify-center text-6xl font-bold shadow-lg">
                        {profile.hq_name?.charAt(0)}
                    </div>

                    <h3 className="text-xl font-semibold text-center">{profile.hq_name}</h3>

                    <div className="text-white text-sm space-y-4 mt-6 w-full">
                        <div>
                            <h3 className="font-semibold text-base mb-1">Headquarter Address</h3>
                            <p className="text-blue-100">{profile.hq_address}</p>
                        </div>
                        <div>
                            <h3 className="font-semibold text-base mb-1">Contact Number</h3>
                            <p className="text-blue-100">{profile.hq_contact}</p>
                        </div>
                        <div>
                            <h3 className="font-semibold text-base mb-1">Branch Overview</h3>
                            <p className="text-blue-100">
                                {branches.length} Total, {statusCounts.pending} Pending
                            </p>

                        </div>

                    </div>

                    <div className="pt-4 flex flex-col gap-3 w-full">
                        <Button
                            onClick={onEdit}
                            className="!bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 rounded-lg shadow-md transition"
                        >
                            Edit Headquarter
                        </Button>
                        <Button
                            onClick={handleCopyLink}
                            className="!bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg shadow-md transition flex items-center justify-center gap-2"
                        >
                            <FiLink /> Copy Public Link
                        </Button>
                    </div>
                </aside>

                {/* Main Content */}
                <main className="flex-1 p-10 space-y-8">
                    <div data-aos="fade-down">
                        <h1 className="text-3xl font-bold text-gray-800 mb-1">
                            {profile.hq_name} – Headquarters
                        </h1>
                        <p className="text-sm text-gray-500 mb-4">
                            HQ ID: {profile.hq_id} | Company ID: {profile.company_id}
                        </p>
                    </div>

                    <Card className="p-6 shadow-lg hover:shadow-xl transition rounded-xl" data-aos="fade-up">
                        <h2 className="text-2xl font-semibold mb-4 border-b pb-2">Manage Branches</h2>

                        {/* Search + Filter */}
                        <div className="mb-4 flex flex-col md:flex-row justify-between gap-4">
                            <input
                                type="text"
                                placeholder="Search branches..."
                                value={searchText}
                                onChange={(e) => setSearchText(e.target.value)}
                                className="border px-3 py-2 rounded-md text-sm w-full md:w-1/2"
                            />
                            <select
                                value={filterStatus}
                                onChange={(e) => setFilterStatus(e.target.value as any)}
                                className="border px-3 py-2 rounded-md text-sm w-full md:w-40"
                            >
                                <option value="all">All</option>
                                <option value="pending">Pending</option>
                                <option value="accepted">Accepted</option>
                                <option value="rejected">Rejected</option>
                            </select>
                        </div>

                        {loading ? (
                            <p className="text-gray-500 italic">Loading branches...</p>
                        ) : filteredBranches.length > 0 ? (
                            <div className="space-y-4">
                                {filteredBranches.map((branch, idx) => (
                                    <div key={idx} className="flex items-center justify-between bg-gray-100 px-4 py-3 rounded-lg">
                                        <div className="text-gray-800 font-medium flex items-center gap-2">
                                            {branch.name}
                                            <span className={`ml-2 text-xs px-2 py-1 rounded-full font-semibold 
                        ${branch.status === "pending" ? "bg-yellow-100 text-yellow-800" :
                                                    branch.status === "accepted" ? "bg-green-100 text-green-800" :
                                                        "bg-red-100 text-red-800"}`}>
                                                {branch.status}
                                            </span>
                                        </div>
                                        <div className="flex gap-2">
                                            <Button
                                                variant="outline"
                                                className="text-blue-600 border-blue-600 hover:bg-blue-100"
                                                onClick={() => setViewBranch(branch.details)}
                                            >
                                                <FiEye /> View
                                            </Button>
                                            {branch.status === "pending" && (
                                                <>
                                                    <Button
                                                        className="border-green-600 text-green-700 hover:bg-green-100"
                                                        variant="outline"
                                                        onClick={() => updateStatus(idx, "accepted")}
                                                    >
                                                        Accept
                                                    </Button>
                                                    <Button
                                                        className="border-red-600 text-red-700 hover:bg-red-100"
                                                        variant="outline"
                                                        onClick={() => updateStatus(idx, "rejected")}
                                                    >
                                                        Reject
                                                    </Button>
                                                </>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-gray-500 italic">No branches match the selected filter.</p>
                        )}
                    </Card>

                    {/* Pie Chart Overview */}
                    <Card className="p-6 mt-6 shadow-lg rounded-xl" data-aos="fade-up">
                        <h2 className="text-xl font-semibold mb-4 border-b pb-2 text-gray-700">Branch Status Overview</h2>
                        <ResponsiveContainer width="100%" height={250}>
                            <PieChart>
                                <Pie
                                    data={pieData}
                                    cx="50%"
                                    cy="50%"
                                    labelLine={false}
                                    outerRadius={80}
                                    dataKey="value"
                                    nameKey="name"
                                >
                                    {pieData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    </Card>
                </main>
            </div>

            {/* Branch Details Modal */}
            {viewBranch && (
                <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm bg-white/30">
                    <div className="bg-white rounded-2xl p-8 w-[90%] max-w-2xl shadow-2xl border border-gray-200 relative">
                        <button
                            onClick={() => setViewBranch(null)}
                            className="absolute top-4 right-4 text-gray-500 hover:text-red-500 text-2xl font-bold"
                        >
                            ×
                        </button>
                        <h3 className="text-2xl font-bold mb-4 text-gray-800 border-b pb-2">
                            {viewBranch.branch_name} – Branch Profile
                        </h3>
                        <div className="text-gray-700 space-y-3">
                            <p><strong>Company:</strong> {viewBranch.company_name}</p>
                            <p><strong>Manager:</strong> {viewBranch.manager_name}</p>
                            <p><strong>Description:</strong> {viewBranch.company_description}</p>
                            <p><strong>Address:</strong> {viewBranch.address}, {viewBranch.city}, {viewBranch.state}</p>
                            <p><strong>Contact:</strong> {viewBranch.contact_number} | {viewBranch.contact_email}</p>
                            <p><strong>Website:</strong> <a href={viewBranch.website} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">{viewBranch.website}</a></p>
                            <p><strong>LinkedIn:</strong> <a href={viewBranch.linkedin_url} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">{viewBranch.linkedin_url}</a></p>
                            <p><strong>Twitter:</strong> <a href={viewBranch.twitter_url} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">{viewBranch.twitter_url}</a></p>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};

export default HeadquarterProfileView;
