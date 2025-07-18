import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import HeadquarterProfileView from "../components/HeadquarterProfileView";
import AOS from "aos";
import "aos/dist/aos.css";
import axios from "axios";
import { motion } from "framer-motion";
import { toast } from "react-toastify";

interface HeadquarterProfileData {
    hq_id: number;
    hq_name: string;
    hq_address: string;
    hq_contact: string;
    created_at: string;
    updated_at: string;
    company_id?: number;
}

const HeadquarterProfile: React.FC = () => {
    const { hqId = "" } = useParams<{ hqId: string }>();

    const [editMode, setEditMode] = useState(false);
    const [formData, setFormData] = useState<HeadquarterProfileData | null>(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        AOS.init({ duration: 1000, once: false });
    }, []);

    useEffect(() => {
        if (hqId) {
            axios
                .get(`/api/headquarters/hq/${hqId}`)
                .then((res) => {
                    const patchedData: HeadquarterProfileData = {
                        ...res.data,
                        hq_id: Number(hqId),
                        created_at: res.data.created_at ?? "",
                        updated_at: res.data.updated_at ?? "",
                    };
                    setFormData(patchedData);
                })
                .catch((err) => {
                    console.error("Fetch error:", err);
                    toast.error("Failed to load HQ profile.");
                })
                .finally(() => setLoading(false));
        }
    }, [hqId]);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;
        setFormData((prev) =>
            prev ? { ...prev, [name]: value } : null
        );
    };

    const handleSubmit = () => {
        if (!formData?.hq_id) return alert("Headquarter ID is missing.");
        if (!formData.hq_name || !formData.hq_address || !formData.hq_contact) {
            return alert("Please fill all required fields.");
        }

        setSaving(true);
        axios
            .put(`http://localhost:3000/api/headquarters/${formData.hq_id}`, formData)
            .then(() => {
                toast.success("Changes saved!");
                setEditMode(false);
            })
            .catch((err) => {
                console.error("Update error:", err);
                toast.error("Failed to update HQ profile.");
            })
            .finally(() => setSaving(false));
    };

    if (loading) return <div className="text-center mt-10">Loading...</div>;
    if (!formData) return <div className="text-center mt-10">No HQ found.</div>;

    if (!editMode) {
        return (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <HeadquarterProfileView
                    profile={formData}
                    onEdit={() => setEditMode(true)}
                />
            </motion.div>
        );
    }

    return (
        <motion.div
            className="max-w-5xl mx-auto mt-10 p-6 rounded-xl shadow bg-white"
            data-aos="fade-up"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
        >
            <h2 className="text-3xl font-bold text-gray-800 mb-6">
                Edit Headquarter Details
            </h2>

            <div className="space-y-5">
                <div>
                    <label className="font-semibold">Headquarter Name</label>
                    <input
                        name="hq_name"
                        value={formData.hq_name}
                        onChange={handleChange}
                        className="w-full p-2 border rounded mt-1"
                        required
                    />
                </div>

                <div>
                    <label className="font-semibold">Address</label>
                    <textarea
                        name="hq_address"
                        value={formData.hq_address}
                        onChange={handleChange}
                        className="w-full p-2 border rounded mt-1"
                        rows={2}
                        required
                    />
                </div>

                <div>
                    <label className="font-semibold">Contact</label>
                    <input
                        name="hq_contact"
                        value={formData.hq_contact}
                        onChange={handleChange}
                        className="w-full p-2 border rounded mt-1"
                        required
                    />
                </div>

                <div className="flex justify-end gap-3 mt-6">
                    <button
                        onClick={() => setEditMode(false)}
                        className="px-6 py-2.5 border rounded-xl text-white font-semibold"
                        style={{ backgroundColor: "#e09040" }}
                        disabled={saving}
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSubmit}
                        className="px-6 py-2.5 rounded-xl text-white font-semibold"
                        style={{ backgroundColor: "#0097b2" }}
                        disabled={saving}
                    >
                        {saving ? "Saving..." : "Save"}
                    </button>
                </div>
            </div>
        </motion.div>
    );
};

export default HeadquarterProfile;
