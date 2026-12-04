
import { useState } from "react";
import {
  UserRound,
  BriefcaseBusiness,
  MapPin,
  Plus,
  X,
  Globe,
  DollarSign,
  Sparkles,
} from "lucide-react";
import Header from "../layouts/Header";
import axios from "axios";
import { freelancerSchema } from "../validation/freelancerSchema";

export default function AddFreelancerProfile() {
  const [skills, setSkills] = useState([]);
  const [skillInput, setSkillInput] = useState("");
  const [services, setServices] = useState([]);
  const [servicesInput, setServicesInput] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [errors, setErrors] = useState({});

  const initialFormData = {
    title: "",
    location: "",
    bio: "",
    experience: "",
    hourlyRate: "",
    portfolio: "",
    availability: "",
    category: "",
  };

  const [formData, setFormData] = useState(initialFormData);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: undefined,
    }));

    setError(null);
  };

  // Add skill
  const addSkill = () => {
    const skill = skillInput.trim();

    if (
      skill &&
      !skills.some((s) => s.toLowerCase() === skill.toLowerCase())
    ) {
      setSkills((prev) => [...prev, skill]);
    }

    setSkillInput("");
    setErrors((prev) => ({ ...prev, skills: undefined }));
  };

  // Remove skill
  const removeSkill = (skillToRemove) => {
    setSkills((prev) => prev.filter((skill) => skill !== skillToRemove));
  };

  // Add service
  const addService = () => {
    const service = servicesInput.trim();

    if (
      service &&
      !services.some((s) => s.toLowerCase() === service.toLowerCase())
    ) {
      setServices((prev) => [...prev, service]);
    }

    setServicesInput("");
    setErrors((prev) => ({ ...prev, services: undefined }));
  };

  // Remove service
  const removeService = (serviceToRemove) => {
    setServices((prev) =>
      prev.filter((service) => service !== serviceToRemove)
    );
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();

    const profile = {
      ...formData,
      skills,
      services,
    };

    // Zod validation
    const result = freelancerSchema.safeParse(profile);

    if (!result.success) {
      const validationErrors = result.error.flatten().fieldErrors;

      setErrors(validationErrors);
      setError(null);

      return;
    }

    setErrors({});
    setError(null);
    setLoading(true);

    try {
      const token = localStorage.getItem("token");

      const response = await axios.post(
        "http://127.0.0.1:8000/api/Add_profile",
        result.data,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
            "Content-Type": "application/json",
          },
        }
      );

      console.log("Profile created:", response.data);

      // Reset form
      setFormData(initialFormData);
      setSkills([]);
      setServices([]);
      setSkillInput("");
      setServicesInput("");
      setErrors({});
      setError(null);

    } catch (err) {
      console.error("Register Error:", err.response?.data || err);

      if (err.response?.status === 422) {
        setError(
          Object.values(err.response.data.errors).flat()
        );
      } else if (err.response?.status === 500) {
        setError([
          "Something went wrong. Please try again later.",
        ]);
      } else {
        setError([
          err.response?.data?.message ||
          "An unexpected error occurred.",
        ]);
      }

    } finally {
      setLoading(false);
    }
  };

  const inputStyle =
    "flex h-9 w-full rounded-md border border-zinc-200 bg-white px-3 py-2 text-[13px] text-zinc-900 shadow-sm outline-none transition placeholder:text-zinc-400 focus:border-zinc-400 focus:ring-[3px] focus:ring-zinc-100";

  const labelStyle =
    "mb-2 block text-[12px] font-medium text-zinc-700";

  // Reusable error display
  const FieldError = ({ name }) => {
    if (!errors[name]?.length) return null;

    return (
      <p className="mt-1 text-xs text-red-500">
        {errors[name][0]}
      </p>
    );
  };

  return (
    <div className="mx-auto mb-5 w-full max-w-5xl">
      <Header />

      {/* Header */}
      <div className="mt-20">
        <h2 className="text-xl font-semibold tracking-tight text-zinc-900">
          Create freelancer profile
        </h2>

        <p className="mt-1 text-[13px] text-zinc-500">
          Add your professional information to help clients discover you.
        </p>
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="rounded-xl border border-zinc-200 bg-white shadow-sm"
      >
        <div className="space-y-5 p-5 sm:p-6">

          {/* Backend errors */}
          {error && (
            <div className="bg-red-50 py-2 px-3 rounded-md">
              <p className="text-red-700 text-sm">
                {Array.isArray(error)
                  ? error.map((message, index) => (
                      <span key={index} className="block">
                        {message}
                      </span>
                    ))
                  : error}
              </p>
            </div>
          )}

          {/* Personal Information */}
          <div>
            <div className="mb-4 flex items-center gap-2">
              <UserRound size={15} className="text-zinc-500" />

              <h3 className="text-[13px] font-semibold text-zinc-900">
                Personal information
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

              {/* Professional title */}
              <div>
                <label className={labelStyle}>
                  Professional title
                  <span className="text-red-600">*</span>
                </label>

                <input
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="e.g. Full Stack Developer"
                  className={inputStyle}
                />

                <FieldError name="title" />
              </div>

              {/* Location */}
              <div>
                <label className={labelStyle}>Location</label>

                <div className="relative">
                  <MapPin
                    size={15}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"
                  />

                  <input
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="e.g. Casablanca, Morocco"
                    className={`${inputStyle} pl-9`}
                  />
                </div>

                <FieldError name="location" />
              </div>

              {/* Portfolio */}
              <div>
                <label className={labelStyle}>Portfolio website</label>

                <div className="relative">
                  <Globe
                    size={15}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"
                  />

                  <input
                    type="url"
                    name="portfolio"
                    value={formData.portfolio}
                    onChange={handleChange}
                    placeholder="https://yourportfolio.com"
                    className={`${inputStyle} pl-9`}
                  />
                </div>

                <FieldError name="portfolio" />
              </div>

              {/* Bio */}
              <div className="sm:col-span-2">
                <label className={labelStyle}>About you</label>

                <textarea
                  name="bio"
                  value={formData.bio}
                  onChange={handleChange}
                  placeholder="Describe your experience, expertise and what you bring to a project..."
                  rows={3}
                  maxLength={500}
                  className="w-full resize-none rounded-md border border-zinc-200 bg-white px-3 py-2 text-[13px] text-zinc-900 shadow-sm outline-none transition placeholder:text-zinc-400 focus:border-zinc-400 focus:ring-[3px] focus:ring-zinc-100"
                />

                <p className="mt-1 text-right text-[11px] text-zinc-400">
                  {formData.bio.length}/500
                </p>

                <FieldError name="bio" />
              </div>
            </div>
          </div>

          <div className="border-t border-zinc-100" />

          {/* Skills */}
          <div>
            <div className="mb-4 flex items-center gap-2">
              <Sparkles size={15} className="text-zinc-500" />

              <h3 className="text-[13px] font-semibold text-zinc-900">
                Skills & expertise
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 w-full">

              {/* Skills */}
              <div className="min-w-0">
                <label className={labelStyle}>
                  Skills <span className="text-red-600">*</span>
                </label>

                <div className="mt-2 flex gap-2">
                  <input
                    value={skillInput}
                    onChange={(e) => setSkillInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addSkill();
                      }
                    }}
                    placeholder="e.g. React, Laravel..."
                    className={`${inputStyle} min-w-0 flex-1`}
                  />

                  <button
                    type="button"
                    onClick={addSkill}
                    className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-md border border-zinc-200 bg-white px-3 text-[12px] font-medium text-zinc-700 shadow-sm transition hover:bg-zinc-50"
                  >
                    <Plus size={14} />
                    Add
                  </button>
                </div>

                <p className="mt-2 text-[11px] text-zinc-400">
                  Press Enter or click Add to add a skill.
                </p>

                {skills.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {skills.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-[12px] font-medium text-zinc-700"
                      >
                        {skill}

                        <button
                          type="button"
                          onClick={() => removeSkill(skill)}
                          className="text-zinc-400 transition hover:text-red-500"
                        >
                          <X size={13} />
                        </button>
                      </span>
                    ))}
                  </div>
                )}

                <FieldError name="skills" />
              </div>

              {/* Services */}
              <div className="min-w-0">
                <label className={labelStyle}>
                  Services <span className="text-red-600">*</span>
                </label>

                <div className="mt-2 flex gap-2">
                  <input
                    value={servicesInput}
                    onChange={(e) => setServicesInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addService();
                      }
                    }}
                    placeholder="e.g. Web Development..."
                    className={`${inputStyle} min-w-0 flex-1`}
                  />

                  <button
                    type="button"
                    onClick={addService}
                    className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-md border border-zinc-200 bg-white px-3 text-[12px] font-medium text-zinc-700 shadow-sm transition hover:bg-zinc-50"
                  >
                    <Plus size={14} />
                    Add
                  </button>
                </div>

                <p className="mt-2 text-[11px] text-zinc-400">
                  Press Enter or click Add to add a service.
                </p>

                {services.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {services.map((service) => (
                      <span
                        key={service}
                        className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-[12px] font-medium text-zinc-700"
                      >
                        {service}

                        <button
                          type="button"
                          onClick={() => removeService(service)}
                          className="text-zinc-400 transition hover:text-red-500"
                        >
                          <X size={13} />
                        </button>
                      </span>
                    ))}
                  </div>
                )}

                <FieldError name="services" />
              </div>
            </div>
          </div>

          <div className="border-t border-zinc-100" />

          {/* Professional Details */}
          <div>
            <div className="mb-4 flex items-center gap-2">
              <BriefcaseBusiness size={15} className="text-zinc-500" />

              <h3 className="text-[13px] font-semibold text-zinc-900">
                Professional details
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

              {/* Experience */}
              <div>
                <label className={labelStyle}>
                  Experience level
                  <span className="text-red-600">*</span>
                </label>

                <select
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                  className={inputStyle}
                >
                  <option value="">Select experience</option>
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Experienced">Experienced</option>
                  <option value="Expert">Expert</option>
                </select>

                <FieldError name="experience" />
              </div>

              {/* Hourly rate */}
              <div>
                <label className={labelStyle}>
                  Hourly rate (USD)
                  <span className="text-red-600">*</span>
                </label>

                <div className="relative">
                  <DollarSign
                    size={15}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"
                  />

                  <input
                    type="number"
                    min="0"
                    name="hourlyRate"
                    value={formData.hourlyRate}
                    onChange={handleChange}
                    placeholder="25"
                    className={`${inputStyle} pl-9`}
                  />
                </div>

                <FieldError name="hourlyRate" />
              </div>

              {/* Availability */}
              <div>
                <label className={labelStyle}>
                  Availability
                  <span className="text-red-600">*</span>
                </label>

                <select
                  name="availability"
                  value={formData.availability}
                  onChange={handleChange}
                  className={inputStyle}
                >
                  <option value="">Select availability</option>
                  <option value="available">Available for work</option>
                  <option value="busy">Busy</option>
                  <option value="part-time">Part-time</option>
                </select>

                <FieldError name="availability" />
              </div>

              {/* Category */}
              <div>
                <label className={labelStyle}>
                  Category
                  <span className="text-red-600">*</span>
                </label>

                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className={inputStyle}
                >
                  <option value="">Select category</option>
                  <option value="Design">Design</option>
                  <option value="Programming">Programming</option>
                  <option value="Video & Animation">Video & Animation</option>
                  <option value="Marketing">Marketing</option>
                  <option value="Copywriting">Copywriting</option>
                </select>

                <FieldError name="category" />
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex flex-col-reverse gap-3 border-t border-zinc-100 bg-zinc-50/70 p-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[11px] text-zinc-400">
            Your profile will help clients find your skills.
          </p>

          <button
            type="submit"
            disabled={loading}
            className={`inline-flex h-9 items-center justify-center gap-2 rounded-md px-4 text-[13px] font-semibold text-white shadow-sm transition ${
              loading
                ? "bg-emerald-950/80 cursor-not-allowed shadow-none"
                : "bg-emerald-800 hover:bg-emerald-900 active:scale-[0.99] shadow-emerald-900/10"
            }`}
          >
            {loading ? (
              <>
                <svg
                  className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />

                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l-2.647z"
                  />
                </svg>

                <span>Save profile en cours ...</span>
              </>
            ) : (
              "Save profile"
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
