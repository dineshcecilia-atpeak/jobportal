import React, { useEffect, useState } from "react";
import axios from "axios";
import { Country, State, City, type IState, type ICity } from "country-state-city";
import CompanyProfileView from "@/components/CompanyProfileView";

interface CompanyProfile {
  company_id: number;
  company_name: string;
  industry_type: string[];
  profile_pic?: string;
  website: string;
  company_description: string;
  city: string;
  state: string;
  country: string;
  address: string;
  created_at: string;
  updated_at: string;
  achievements?: string; // comma separated
  linkedin_url?: string;
  twitter_url?: string;
  company_photos?: string[]; // array of URLs
  manager_name?: string;
  contact_number?: string;
  contact_email?: string;
  pin_code?: string;
  company_contact_person?: string;
  branch_name?: string;
}



const industryOptions = [
  "Information Technology (IT)",
  "Software Development",
  "Artificial Intelligence / Machine Learning",
  "Telecommunications",
  "Finance / FinTech",
  "Banking & Insurance",
  "Healthcare",
  "Pharmaceuticals",
  "E-commerce",
  "Retail / Consumer Goods",
  "Manufacturing",
  "Automotive",
  "Aerospace & Defense",
  "Construction / Real Estate",
  "Education / EdTech",
  "Media & Entertainment",
  "Travel & Hospitality",
  "Logistics & Supply Chain",
  "Agriculture / AgriTech",
  "Renewable Energy / Environment",
  "Legal Services",
  "Consulting & Business Services",
  "Non-Profit / NGO",
  "Cybersecurity",
  "Blockchain / Web3"
];

const CompanyProfile: React.FC = () => {
  const [profile, setProfile] = useState<CompanyProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState<Partial<CompanyProfile>>({});
  const [countries] = useState(Country.getAllCountries());
  const [states, setStates] = useState<IState[]>([]);
  const [cities, setCities] = useState<ICity[]>([]);
  const companyId = Number(localStorage.getItem("company_id")) || 1;

  useEffect(() => {
    if (!companyId) return;

    const fetchProfile = async () => {
      try {
        const response = await axios.get<CompanyProfile>(
          `http://localhost:3000/api/profiles/${companyId}`
        );
        const data = response.data;

        data.industry_type = Array.isArray(data.industry_type)
          ? data.industry_type
          : [data.industry_type];

        data.achievements = Array.isArray(data.achievements)
          ? data.achievements
          : typeof data.achievements === "string"
            ? data.achievements.split(",").map((a) => a.trim())
            : [];

        setProfile(data);
        setFormData(data);

        const selectedCountry = countries.find(c => c.name === data.country);
        if (selectedCountry) {
          const stateList = State.getStatesOfCountry(selectedCountry.isoCode);
          setStates(stateList as never);

          const selectedState = stateList.find((s) => s.name === data.state);
          if (selectedState) {
            const cityList = City.getCitiesOfState(
              selectedCountry.isoCode,
              selectedState.isoCode
            );
            setCities(cityList as never);
          }
        }
      } catch {
        setError("Failed to load profile.");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [companyId]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    if (name === "achievements") {
      setFormData((prev) => ({
        ...prev,
        achievements: value.split(",").map((a) => a.trim()),
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };


  const handleCountryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const countryName = e.target.value;
    const selectedCountry = countries.find(c => c.name === countryName);
    if (!selectedCountry) return;

    const newStates = State.getStatesOfCountry(selectedCountry.isoCode);
    setStates(newStates as never);
    setCities([]);
    setFormData((prev) => ({
      ...prev,
      country: countryName,
      state: "",
      city: ""
    }));
  };

  const handleStateChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const stateName = e.target.value;
    const selectedCountry = countries.find(c => c.name === formData.country);
    const selectedState = states.find((s) => s.name === stateName);
    if (!selectedCountry || !selectedState) return;

    const newCities = City.getCitiesOfState(selectedCountry.isoCode, selectedState.isoCode);
    setCities(newCities);
    setFormData((prev) => ({
      ...prev,
      state: stateName,
      city: ""
    }));
  };

  const handleCityChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, city: e.target.value }));
  };

  const handleSubmit = async () => {
    try {
      const {
        company_id,
        created_at,
        updated_at,
        company_photos,
        ...safeFormData
      } = formData;

      const payload = {
        ...safeFormData,
        // make sure industry_type is an array
        industry_type: Array.isArray(formData.industry_type)
          ? formData.industry_type
          : (formData.industry_type || "").split(",").map((s) => s.trim()),

        // achievements must be a string (not array)
        achievements: Array.isArray(formData.achievements)
          ? formData.achievements.join(", ")
          : formData.achievements || "",
      };

      console.log("Submitting payload:", payload);
      await axios.put(`http://localhost:3000/api/profiles/${companyId}`, payload);
      alert("Profile updated!");
      setEditMode(false);
    } catch (err) {
      console.error("Update error:", err);
      alert("Update failed. See console.");
    }
  };


  if (loading) return <div className="text-center mt-10">Loading profile...</div>;
  if (error) return <div className="text-red-500 text-center mt-10">{error}</div>;
  if (!profile) return <div className="text-center mt-10">No profile found.</div>;

  return (
    <div className="max-w-7xl mx-auto mt-10 p-6 rounded-lg" style={{ backgroundColor: '#ffffff' }}>
      {editMode ? (
        <div className="space-y-6">
          {/* Heading and Save Button */}
          <div className="flex justify-between items-center">
            <h2 className="text-3xl font-bold text-gray-800">Edit</h2>

          </div>

          {/* Form Fields */}
          <div className="flex flex-col md:flex-row gap-6">
            <div className="w-full">

              <label className="font-semibold">Company Name</label>
              <input
                name="company_name"
                value={formData.company_name || ""}
                onChange={handleChange}
                className="w-full p-2 border rounded mt-1"
              />
            </div>
            <div className="w-full">
  <label className="font-semibold">Branch Name</label>
  <input
    name="branch_name"
    value={formData.branch_name || ""}
    onChange={handleChange}
    className="w-full p-2 border rounded mt-1"
  />
</div>


          </div>


          <div>
            <label className="font-semibold">Industry Type (add multiple)</label>
            <div className="flex flex-wrap gap-2 mt-2">
              {formData.industry_type?.length === 0 && (
                <span className="text-gray-500 italic">None selected</span>
              )}
              {formData.industry_type?.map((industry) => (
                <span
                  key={industry}
                  className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm flex items-center"
                >
                  {industry}
                  <button
                    onClick={() => {
                      const updated = formData.industry_type?.filter((i) => i !== industry) || [];
                      setFormData((prev) => ({ ...prev, industry_type: updated }));
                    }}
                    className="ml-2 text-blue-500 hover:text-blue-800 font-bold"
                  >

                  </button>
                </span>
              ))}
            </div>

            <select
              className="w-full border p-2 rounded mt-2"
              value=""
              onChange={(e) => {
                const selected = e.target.value;
                if (selected && !formData.industry_type?.includes(selected)) {
                  setFormData((prev) => ({
                    ...prev,
                    industry_type: [...(prev.industry_type || []), selected],
                  }));
                }
                e.target.value = ""; // reset the dropdown after selection
              }}
            >
              <option value="" disabled>-- Select Industry --</option>
              {industryOptions
                .filter((opt) => !formData.industry_type?.includes(opt))
                .map((industry) => (
                  <option key={industry} value={industry}>
                    {industry}
                  </option>
                ))}
            </select>

          </div>

          <div>
            <label className="font-semibold">Website</label>
            <input
              name="website"
              value={formData.website || ""}
              onChange={handleChange}
              className="w-full p-2 border rounded mt-1"
            />
          </div>


          {/* Profile Picture */}
          <div>
            <label className="font-semibold">Profile Picture URL</label>
            <input
              type="file"
              onChange={async (e) => {
                const file = e.target.files?.[0];
                if (!file) return;

                const data = new FormData();
                data.append("profile_pic", file);

                try {
                  const res = await axios.post(
                    `http://localhost:3000/api/profiles/${companyId}/upload-profile-pic`,
                    data
                  );

                  const url = res.data.profile_pic;
                  setFormData((prev) => ({ ...prev, profile_pic: url }));
                  alert("Profile picture uploaded!");
                } catch (err) {
                  console.error("Upload failed:", err);
                  alert("Upload failed");
                }
              }}
            />

            {formData.profile_pic && (
              <div className="mt-3">
                <img
                  src={
                    formData.profile_pic?.startsWith("http")
                      ? formData.profile_pic
                      : `http://localhost:3000${formData.profile_pic}`
                  }
                  alt="Profile"
                  className="w-24 h-24 rounded-full border object-cover"
                />
              </div>
            )}
          </div>

          {/*Description */}

          <div>
            <label className="font-semibold">Description</label>
            <textarea
              name="company_description"
              value={formData.company_description ?? ""}
              onChange={handleChange}
              className="w-full p-2 border rounded mt-1"
              rows={4}
            />
          </div>

          {/* Contact Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="font-semibold">Manager Name</label>
              <input
                name="manager_name"
                value={formData.manager_name || ""}
                onChange={handleChange}
                className="w-full p-2 border rounded mt-1"
              />
            </div>
            <div>
              <label className="font-semibold">Company Contact Person</label>
              <input
                type="text"
                name="company_contact_person"
                value={formData.company_contact_person || ""}
                onChange={handleChange}
                className="w-full p-2 border rounded mt-1"
              />
            </div>
            <div>
              <label className="font-semibold">Contact Number</label>
              <input name="contact_number" value={formData.contact_number || ""} onChange={handleChange} className="w-full p-2 border rounded mt-1" />
            </div>
            <div>
              <label className="font-semibold">Contact Email</label>
              <input name="contact_email" value={formData.contact_email || ""} onChange={handleChange} className="w-full p-2 border rounded mt-1" />
            </div>
            <div>
              <label className="font-semibold">PIN Code</label>
              <input name="pin_code" value={formData.pin_code || ""} onChange={handleChange} className="w-full p-2 border rounded mt-1" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="font-semibold">Country</label>
              <select
                name="country"
                value={formData.country || ""}
                onChange={handleCountryChange}
                className="w-full p-2 border rounded mt-1"
              >
                <option value="">Select Country</option>
                {countries.map((c) => (
                  <option key={c.isoCode} value={c.name}>{c.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="font-semibold">State</label>
              <select
                name="state"
                value={formData.state || ""}
                onChange={handleStateChange}
                className="w-full p-2 border rounded mt-1"
              >
                <option value="">Select State</option>
                {states.map((s) => (
                  <option key={s.isoCode} value={s.name}>{s.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="font-semibold">City</label>
              <select
                name="city"
                value={formData.city || ""}
                onChange={handleCityChange}
                className="w-full p-2 border rounded mt-1"
              >
                <option value="">Select City</option>
                {cities.map((c, i) => (
                  <option key={i} value={c.name}>{c.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="font-semibold">Address</label>
            <input
              name="address"
              value={formData.address || ""}
              onChange={handleChange}
              className="w-full p-2 border rounded mt-1"
            />
          </div>


          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="font-semibold">LinkedIn URL</label>
              <input
                name="linkedin_url"
                value={formData.linkedin_url || ""}
                onChange={handleChange}
                className="w-full p-2 border rounded mt-1"
                placeholder="https://linkedin.com/company/example"
              />
            </div>

            <div>
              <label className="font-semibold">Twitter URL</label>
              <input
                name="twitter_url"
                value={formData.twitter_url || ""}
                onChange={handleChange}
                className="w-full p-2 border rounded mt-1"
                placeholder="https://twitter.com/yourcompany"
              />
            </div>

            <div>
              <label className="font-semibold">Achievements (comma separated)</label>
              <input
                name="achievements"
                value={Array.isArray(formData.achievements)
                  ? formData.achievements.join(", ")
                  : formData.achievements || ""}
                onChange={handleChange}
                className="w-full p-2 border rounded mt-1"
                placeholder="e.g., ISO Certified, Fastest Growing Startup"
              />

            </div>
          </div>
          <div>
            <label className="font-semibold">Company Photos</label>

            {/* Upload Section */}
            <input
              type="file"
              multiple
              onChange={(e) => {
                const files = e.target.files;
                if (!files) return;

                const formData = new FormData();
                for (let i = 0; i < files.length; i++) {
                  formData.append("company_photos", files[i]);
                }

                axios
                  .post(`http://localhost:3000/api/profiles/${companyId}/upload-photos`, formData)
                  .then(async () => {
                    alert("Photos uploaded!");
                    const updated = await axios.get<CompanyProfile>(`http://localhost:3000/api/profiles/${companyId}`);
                    setProfile(updated.data);
                    setFormData(updated.data);
                  })


                  .catch((err) => {
                    console.error("Upload error:", err);
                    alert("Photo upload failed.");
                  });
              }}
            />


            {/* Display Section */}
            <div className="flex flex-wrap gap-3 mt-4">
              {formData.company_photos?.map((photo, idx) => (
                <img
                  key={idx}
                  src={
                    photo.startsWith("http")
                      ? photo
                      : `http://localhost:3000/${photo}`
                  }
                  alt={`Photo ${idx + 1}`}
                  className="w-24 h-24 object-cover rounded border"
                />

              ))}

            </div>
          </div>


          {/* Bottom Buttons */}
          <div className="flex justify-end gap-3 mt-6">
            <button
              onClick={() => setEditMode(false)}
              className="px-6 py-2.5 border rounded-xl font-semibold"
              style={{ backgroundColor: '#e09040', color: 'white' }}
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              className="px-6 py-2.5 rounded-xl text-white font-semibold"
              style={{ backgroundColor: '#0097b2' }}
            >
              Save Changes
            </button>
          </div>
        </div>


      ) : (
        // view mode

        <CompanyProfileView profile={profile} onEdit={() => setEditMode(true)} />

      )}
    </div>
  );
};

export default CompanyProfile;