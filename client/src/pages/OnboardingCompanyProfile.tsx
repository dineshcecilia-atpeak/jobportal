// File: OnboardingCompanyProfile.tsx
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import { Country, State, City, type IState, type ICity } from "country-state-city";

const industryOptions = [
  "Information Technology (IT)", "Software Development", "Artificial Intelligence / Machine Learning",
  "Telecommunications", "Finance / FinTech", "Banking & Insurance", "Healthcare", "Pharmaceuticals",
  "E-commerce", "Retail / Consumer Goods", "Manufacturing", "Automotive", "Aerospace & Defense",
  "Construction / Real Estate", "Education / EdTech", "Media & Entertainment", "Travel & Hospitality",
  "Logistics & Supply Chain", "Agriculture / AgriTech", "Renewable Energy / Environment", "Legal Services",
  "Consulting & Business Services", "Non-Profit / NGO", "Cybersecurity", "Blockchain / Web3"
];

const initialFormData = {
  company_id: undefined,
  company_name: "",
  website: "",
  industry_type: [] as string[],
  profile_pic: "",
  company_description: "",
  linkedin_url: "",
  twitter_url: "",
  country: "",
  state: "",
  city: "",
  address: "",
  achievements: "",
  company_photos: [] as string[],
  branch_name: "",
};

const OnboardingCompanyProfile: React.FC = () => {
  const { company_id } = useParams();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState(initialFormData);
  const [states, setStates] = useState<IState[]>([]);
  const [cities, setCities] = useState<ICity[]>([]);
  const [loading, setLoading] = useState(false);
  const countries = Country.getAllCountries();

  useEffect(() => {
    const fetchProfile = async () => {
      const profileId = company_id ? parseInt(company_id) : undefined;
      if (!profileId) return;

      try {
        const res = await axios.get(`http://localhost:3000/api/profiles/${profileId}`);
        const data = res.data;

        setFormData({
          ...initialFormData,
          ...data,
          company_id: data.company_id,
          achievements: Array.isArray(data.achievements)
            ? data.achievements.join(", ")
            : (data.achievements || ""),
          industry_type: Array.isArray(data.industry_type)
            ? data.industry_type
            : [],
          company_photos: data.company_photos || [],
        });

        const selectedCountry = countries.find((c) => c.name === data.country);
        if (selectedCountry) {
          const stateList = State.getStatesOfCountry(selectedCountry.isoCode);
          setStates(stateList);

          const selectedState = stateList.find((s) => s.name === data.state);
          if (selectedState) {
            const cityList = City.getCitiesOfState(selectedCountry.isoCode, selectedState.isoCode);
            setCities(cityList);
          }
        }

        toast.success("Loaded existing profile!");
      } catch (error) {
        console.warn("No existing profile found.");
      }
    };

    fetchProfile();
  }, [company_id]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "achievements"
        ? value
        : value
    }));
  };

  const sanitizeData = () => ({
    ...formData,
    industry_type: Array.isArray(formData.industry_type)
      ? formData.industry_type
      : typeof formData.industry_type === "string"
        ? formData.industry_type.split(",").map((i) => i.trim())
        : [],
    achievements: typeof formData.achievements === "string"
      ? formData.achievements.split(",").map((a) => a.trim()).join(", ")
      : "",
  });

  const saveDataToBackend = async (): Promise<number | undefined> => {
    setLoading(true);
    try {
      const payload = sanitizeData();
      let res;

      if (formData.company_id) {
        res = await axios.put(
          `http://localhost:3000/api/profiles/${formData.company_id}`,
          payload
        );
      } else {
        res = await axios.post("http://localhost:3000/api/profiles", payload);
      }

      const id = res.data?.company_id;
      if (id) {
        setFormData((prev) => ({ ...prev, company_id: id }));
      }

      return id;
    } catch (err) {
      console.error("Save error:", err);
      alert("Failed to save profile.");
      return undefined;
    } finally {
      setLoading(false);
    }
  };

  const uploadPhotos = async (files: FileList | null) => {
    if (!files || files.length === 0) return;

    if (!formData.company_id) {
      const id = await saveDataToBackend();
      if (!id) return;
    }

    const data = new FormData();
    for (let i = 0; i < files.length; i++) {
      data.append("company_photos", files[i]);
    }

    try {
      await axios.post(
        `http://localhost:3000/api/profiles/${formData.company_id}/upload-photos`,
        data,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      const updated = await axios.get(`http://localhost:3000/api/profiles/${formData.company_id}`);
      setFormData((prev) => ({
        ...prev,
        ...updated.data,
        achievements: Array.isArray(updated.data.achievements)
          ? updated.data.achievements.join(", ")
          : (updated.data.achievements || ""),
        industry_type: Array.isArray(updated.data.industry_type)
          ? updated.data.industry_type
          : [],
        company_photos: updated.data.company_photos || [],
      }));
    } catch (err) {
      console.error("Upload failed", err);
      alert("Upload failed.");
    }
  };

  const nextStep = async () => {
    const id = await saveDataToBackend();
    if (id) setStep((s) => Math.min(s + 1, 2));
  };

  const prevStep = () => setStep((s) => Math.max(s - 1, 0));
  const finish = async () => {
    const id = await saveDataToBackend();
    if (id) {
      alert("Profile onboarding complete!");
      navigate(`/company/${id}/profile`);
    } else {
      alert("Unable to complete onboarding.");
    }
  };


  const removeIndustry = (industry: string) => {
    setFormData((prev) => ({
      ...prev,
      industry_type: prev.industry_type.filter((i) => i !== industry),
    }));
  };

  const removePhoto = (index: number) => {
    const updated = [...formData.company_photos];
    updated.splice(index, 1);
    setFormData((prev) => ({ ...prev, company_photos: updated }));
  };

  const renderStep = () => {
    switch (step) {
      case 0:
        return (
          <div className="space-y-4">
            <h2 className="text-xl font-bold">Step 1: Company Basics</h2>

            <label className="block font-medium">Company Name</label>
            <input
              name="company_name"
              className="w-full p-2 border rounded"
              value={formData.company_name}
              onChange={handleChange}
            />
            <label className="block font-medium">Branch Name</label>
            <input
              name="branch_name"
              className="w-full p-2 border rounded"
              value={formData.branch_name}
              onChange={handleChange}
            />


            <label className="block font-medium">Website</label>
            <input
              name="website"
              className="w-full p-2 border rounded"
              value={formData.website}
              onChange={handleChange}
            />

            <label className="block font-medium">Industry Type(s)</label>
            <select
              className="w-full border p-2 rounded"
              value=""
              onChange={(e) => {
                const selected = e.target.value;
                if (selected && !formData.industry_type.includes(selected)) {
                  setFormData((prev) => ({
                    ...prev,
                    industry_type: [...prev.industry_type, selected],
                  }));
                }
              }}
            >
              <option value="">-- Select Industry --</option>
              {industryOptions
                .filter((i) => !formData.industry_type.includes(i))
                .map((i) => (
                  <option key={i}>{i}</option>
                ))}
            </select>

            <div className="flex flex-wrap gap-2 mt-2">
              {formData.industry_type.map((industry) => (
                <span
                  key={industry}
                  className="bg-blue-100 text-blue-800 text-sm px-2 py-1 rounded-full flex items-center gap-1"
                >
                  {industry}
                  <button onClick={() => removeIndustry(industry)}>&times;</button>
                </span>
              ))}
            </div>
          </div>
        );

      case 1:
        return (
          <div className="space-y-4">
            <h2 className="text-xl font-bold">Step 2: Media & Social</h2>

            <label className="inline-block px-4 py-2 bg-blue-600 text-white rounded cursor-pointer hover:bg-blue-700 w-max">
              Choose Profile Picture
              <input
                type="file"
                accept="image/*"
                onChange={async (e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;

                  if (!formData.company_id) {
                    const id = await saveDataToBackend();
                    if (!id) return;
                  }

                  const data = new FormData();
                  data.append("profile_pic", file);

                  try {
                    await axios.post(
                      `http://localhost:3000/api/profiles/${formData.company_id}/upload-profile-pic`,
                      data,
                      { headers: { "Content-Type": "multipart/form-data" } }
                    );

                    // ✅ Fetch updated profile
                    const updated = await axios.get(`http://localhost:3000/api/profiles/${formData.company_id}`);
                    setFormData((prev) => ({
                      ...prev,
                      ...updated.data,
                      achievements: Array.isArray(updated.data.achievements)
                        ? updated.data.achievements.join(", ")
                        : (updated.data.achievements || ""),
                      industry_type: Array.isArray(updated.data.industry_type)
                        ? updated.data.industry_type
                        : [],
                      company_photos: updated.data.company_photos || [],
                      profile_pic: updated.data.profile_pic || "", // ✅ updated profile pic
                    }));

                    toast.success("Profile picture uploaded!");
                  } catch (err) {
                    console.error("Profile picture upload failed", err);
                    alert("Upload failed.");
                  }

                }}
                className="hidden"
              />
            </label>


            {formData.profile_pic && (
              <img
                src={
                  formData.profile_pic.startsWith("http")
                    ? formData.profile_pic
                    : `http://localhost:3000/${formData.profile_pic}`
                }
                alt="Profile"
                className="w-24 h-24 mt-2 rounded-full border object-cover"
              />

            )}


            <label className="block font-medium">Description</label>
            <textarea
              name="company_description"
              className="w-full p-2 border rounded"
              value={formData.company_description}
              onChange={handleChange}
            />

            <label className="block font-medium">LinkedIn</label>
            <input
              name="linkedin_url"
              className="w-full p-2 border rounded"
              value={formData.linkedin_url}
              onChange={handleChange}
            />

            <label className="block font-medium">Twitter</label>
            <input
              name="twitter_url"
              className="w-full p-2 border rounded"
              value={formData.twitter_url}
              onChange={handleChange}
            />

            <label className="block font-medium">Upload Company Photos</label>
            <label className="inline-block px-4 py-2 bg-green-600 text-white rounded cursor-pointer hover:bg-green-700 w-max">
              Upload Company Photos
              <input
                type="file"
                multiple
                onChange={(e) => uploadPhotos(e.target.files)}
                className="hidden"
              />
            </label>

            <div className="flex flex-wrap gap-2 mt-3">
              {formData.company_photos.map((url, i) => (
                <div key={i} className="relative w-24 h-24">
                  <img
                    src={url.startsWith("http") ? url : `http://localhost:3000/${url}`}
                    alt={`Photo ${i + 1}`}
                    className="w-full h-full object-cover rounded border"
                  />
                  <button
                    className="absolute top-0 right-0 bg-red-600 text-white px-1 rounded"
                    onClick={() => removePhoto(i)}
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-4">
            <h2 className="text-xl font-bold">Step 3: Address & Achievements</h2>

            <label className="block font-medium">Country</label>
            <select
              name="country"
              className="w-full p-2 border rounded"
              value={formData.country}
              onChange={(e) => {
                const selectedCountry = countries.find((c) => c.name === e.target.value);
                if (selectedCountry) {
                  const stateList = State.getStatesOfCountry(selectedCountry.isoCode);
                  setStates(stateList);
                  setFormData((prev) => ({
                    ...prev,
                    country: selectedCountry.name,
                    state: "",
                    city: "",
                  }));
                }
              }}
            >
              <option>Select Country</option>
              {countries.map((c) => (
                <option key={c.isoCode}>{c.name}</option>
              ))}
            </select>

            <label className="block font-medium">State</label>
            <select
              name="state"
              className="w-full p-2 border rounded"
              value={formData.state}
              onChange={(e) => {
                const selectedCountry = countries.find((c) => c.name === formData.country);
                const selectedState = states.find((s) => s.name === e.target.value);
                if (selectedCountry && selectedState) {
                  const cityList = City.getCitiesOfState(selectedCountry.isoCode, selectedState.isoCode);
                  setCities(cityList);
                  setFormData((prev) => ({
                    ...prev,
                    state: selectedState.name,
                    city: "",
                  }));
                }
              }}
            >
              <option>Select State</option>
              {states.map((s) => (
                <option key={s.isoCode}>{s.name}</option>
              ))}
            </select>

            <label className="block font-medium">City</label>
            <select
              name="city"
              className="w-full p-2 border rounded"
              value={formData.city}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, city: e.target.value }))
              }
            >
              <option>Select City</option>
              {cities.map((c, i) => (
                <option key={i}>{c.name}</option>
              ))}
            </select>

            <label className="block font-medium">Address</label>
            <input
              name="address"
              className="w-full p-2 border rounded"
              value={formData.address}
              onChange={handleChange}
            />

            <label className="block font-medium">Achievements</label>
            <input
              name="achievements"
              className="w-full p-2 border rounded"
              value={formData.achievements}
              onChange={handleChange}
            />
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto mt-10 p-6 border rounded-lg shadow-xl space-y-6 bg-white">
      <div className="text-md font-semibold text-blue-700 mb-2">Progress: Step {step + 1} of 3</div>
      {renderStep()}
      <div className="flex justify-between pt-6">
        {step > 0 ? (
          <button disabled={loading} onClick={prevStep} className="px-4 py-2 border rounded hover:bg-gray-100">Back</button>
        ) : <div />}
        <div className="flex gap-2">
          {step < 2 ? (
            <button
              disabled={loading}
              onClick={nextStep}
              className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Next
            </button>
          ) : (
            <button
              disabled={loading}
              onClick={finish}
              className="px-6 py-2 bg-green-600 text-white rounded hover:bg-green-700"
            >
              Finish
            </button>
          )}
        </div>

      </div>
    </div>
  );
};

export default OnboardingCompanyProfile;
