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
  Check,
  LoaderCircle,
} from "lucide-react";
import { Link } from "react-router-dom";
import Header from "../layouts/Header";
import Footer from "../layouts/Footer";
import api, { authHeaders } from "../Api/axios";
import { freelancerSchema } from "../validation/freelancerSchema";

const inputStyle =
  "flex h-11 w-full rounded-xl border border-line bg-white px-3.5 text-[13px] text-ink-900 outline-none transition-all duration-200 placeholder:text-ink-400 focus:border-ink-400 focus:ring-4 focus:ring-ink-900/5";

const labelStyle = "mb-1.5 block text-[11.5px] font-semibold text-ink-700";

function SectionHeading({ icon: Icon, title, hint }) {
  return (
    <div className="mb-5 flex items-start gap-3">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-canvas text-ink-600">
        <Icon size={14} />
      </span>

      <div>
        <h3 className="text-[13.5px] font-semibold text-ink-900">{title}</h3>
        {hint && <p className="mt-0.5 text-[11.5px] text-ink-400">{hint}</p>}
      </div>
    </div>
  );
}

export default function AddFreelancerProfile() {
  const [skills, setSkills] = useState([]);
  const [skillInput, setSkillInput] = useState("");
  const [services, setServices] = useState([]);
  const [servicesInput, setServicesInput] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [saved, setSaved] = useState(false);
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

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
    setError(null);
    setSaved(false);
  };

  const addSkill = () => {
    const skill = skillInput.trim();

    if (skill && !skills.some((item) => item.toLowerCase() === skill.toLowerCase())) {
      setSkills((prev) => [...prev, skill]);
    }

    setSkillInput("");
    setErrors((prev) => ({ ...prev, skills: undefined }));
  };

  const removeSkill = (skillToRemove) => {
    setSkills((prev) => prev.filter((skill) => skill !== skillToRemove));
  };

  const addService = () => {
    const service = servicesInput.trim();

    if (
      service &&
      !services.some((item) => item.toLowerCase() === service.toLowerCase())
    ) {
      setServices((prev) => [...prev, service]);
    }

    setServicesInput("");
    setErrors((prev) => ({ ...prev, services: undefined }));
  };

  const removeService = (serviceToRemove) => {
    setServices((prev) => prev.filter((service) => service !== serviceToRemove));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const profile = { ...formData, skills, services };
    const result = freelancerSchema.safeParse(profile);

    if (!result.success) {
      setErrors(result.error.flatten().fieldErrors);
      setError(null);
      return;
    }

    setErrors({});
    setError(null);
    setLoading(true);

    try {
      await api.post("/Add_profile", result.data, {
        headers: authHeaders({ "Content-Type": "application/json" }),
      });

      setFormData(initialFormData);
      setSkills([]);
      setServices([]);
      setSkillInput("");
      setServicesInput("");
      setErrors({});
      setError(null);
      setSaved(true);
    } catch (err) {
      console.error("Profile error:", err.response?.data || err);

      if (err.response?.status === 422) {
        setError(Object.values(err.response.data.errors).flat());
      } else if (err.response?.status === 500) {
        setError(["Something went wrong. Please try again later."]);
      } else {
        setError([
          err.response?.data?.message || "An unexpected error occurred.",
        ]);
      }
    } finally {
      setLoading(false);
    }
  };

  const FieldError = ({ name }) => {
    if (!errors[name]?.length) return null;

    return <p className="mt-1 text-[11px] text-[#B04545]">{errors[name][0]}</p>;
  };

  const previewInitials =
    (formData.title ? formData.title.slice(0, 1) : "Y") +
    (formData.category ? formData.category.slice(0, 1) : "");

  return (
    <div className="min-h-screen bg-canvas">
      <Header />

      <main className="shell pb-20 pt-[104px]">
        <div className="max-w-[560px]">
          <p className="eyebrow text-ink-400">Your profile</p>

          <h1 className="mt-2.5 text-[32px] font-semibold leading-[1.08] tracking-[-0.035em] text-ink-900 sm:text-[40px]">
            Show people what you can build
          </h1>

          <p className="mt-3 text-[13px] leading-6 text-ink-500">
            This is what appears in the talent directory. The clearer your
            skills and services, the easier it is to find you.
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-[1.55fr_1fr]">
          <form
            onSubmit={handleSubmit}
            className="rounded-[24px] border border-line bg-white"
          >
            <div className="space-y-8 p-6 sm:p-7">
              {error && (
                <div className="rounded-xl border border-[#F3D6D6] bg-[#FDF3F3] px-3.5 py-2.5">
                  {Array.isArray(error) ? (
                    error.map((message, index) => (
                      <p
                        key={index}
                        className="text-[12px] font-medium text-[#9B3B3B]"
                      >
                        {message}
                      </p>
                    ))
                  ) : (
                    <p className="text-[12px] font-medium text-[#9B3B3B]">
                      {error}
                    </p>
                  )}
                </div>
              )}

              {saved && (
                <div className="flex items-center gap-2 rounded-xl bg-accent-soft px-3.5 py-2.5">
                  <Check size={14} className="text-[#4F6B12]" />
                  <p className="text-[12px] font-medium text-[#4F6B12]">
                    Profile saved. It is now visible in the talent directory.
                  </p>
                </div>
              )}

              <section>
                <SectionHeading
                  icon={UserRound}
                  title="Basics"
                  hint="Who you are and what you do."
                />

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className={labelStyle}>
                      Professional title <span className="text-[#B04545]">*</span>
                    </label>

                    <input
                      name="title"
                      value={formData.title}
                      onChange={handleChange}
                      placeholder="Full-Stack Developer"
                      className={inputStyle}
                    />

                    <FieldError name="title" />
                  </div>

                  <div>
                    <label className={labelStyle}>Location</label>

                    <div className="relative">
                      <MapPin
                        size={14}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-400"
                      />

                      <input
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        placeholder="Casablanca, Morocco"
                        className={`${inputStyle} pl-9`}
                      />
                    </div>

                    <FieldError name="location" />
                  </div>

                  <div>
                    <label className={labelStyle}>Portfolio website</label>

                    <div className="relative">
                      <Globe
                        size={14}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-400"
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

                  <div>
                    <label className={labelStyle}>
                      Category <span className="text-[#B04545]">*</span>
                    </label>

                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      className={inputStyle}
                    >
                      <option value="">Select a discipline</option>
                      <option value="Design">Design</option>
                      <option value="Programming">Programming</option>
                      <option value="Video & Animation">Video &amp; Animation</option>
                      <option value="Marketing">Marketing</option>
                      <option value="Copywriting">Copywriting</option>
                    </select>

                    <FieldError name="category" />
                  </div>

                  <div className="sm:col-span-2">
                    <label className={labelStyle}>About you</label>

                    <textarea
                      name="bio"
                      value={formData.bio}
                      onChange={handleChange}
                      placeholder="Describe your experience, your expertise and what you bring to a project..."
                      rows={4}
                      maxLength={500}
                      className="w-full resize-none rounded-xl border border-line bg-white px-3.5 py-3 text-[13px] text-ink-900 outline-none transition-all duration-200 placeholder:text-ink-400 focus:border-ink-400 focus:ring-4 focus:ring-ink-900/5"
                    />

                    <div className="mt-1 flex justify-between">
                      <FieldError name="bio" />
                      <p className="ml-auto text-[10.5px] tabular-nums text-ink-400">
                        {formData.bio.length}/500
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              <div className="hairline" />

              <section>
                <SectionHeading
                  icon={Sparkles}
                  title="Skills and services"
                  hint="Skills are what you do. Services are what someone can hire."
                />

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="min-w-0">
                    <label className={labelStyle}>
                      Skills <span className="text-[#B04545]">*</span>
                    </label>

                    <div className="flex gap-2">
                      <input
                        value={skillInput}
                        onChange={(event) => setSkillInput(event.target.value)}
                        onKeyDown={(event) => {
                          if (event.key === "Enter") {
                            event.preventDefault();
                            addSkill();
                          }
                        }}
                        placeholder="React, Laravel..."
                        className={`${inputStyle} min-w-0 flex-1`}
                      />

                      <button
                        type="button"
                        onClick={addSkill}
                        className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-xl border border-line bg-white px-3 text-[12px] font-medium text-ink-700 transition-colors hover:border-ink-300 hover:bg-canvas"
                      >
                        <Plus size={13} />
                        Add
                      </button>
                    </div>

                    <p className="mt-1.5 text-[10.5px] text-ink-400">
                      Press Enter to add.
                    </p>

                    {skills.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {skills.map((skill) => (
                          <span
                            key={skill}
                            className="inline-flex items-center gap-1.5 rounded-full border border-line bg-canvas px-2.5 py-1 text-[11.5px] font-medium text-ink-700"
                          >
                            {skill}

                            <button
                              type="button"
                              onClick={() => removeSkill(skill)}
                              className="text-ink-400 transition-colors hover:text-[#B04545]"
                              aria-label={`Remove ${skill}`}
                            >
                              <X size={11} />
                            </button>
                          </span>
                        ))}
                      </div>
                    )}

                    <FieldError name="skills" />
                  </div>

                  <div className="min-w-0">
                    <label className={labelStyle}>
                      Services <span className="text-[#B04545]">*</span>
                    </label>

                    <div className="flex gap-2">
                      <input
                        value={servicesInput}
                        onChange={(event) => setServicesInput(event.target.value)}
                        onKeyDown={(event) => {
                          if (event.key === "Enter") {
                            event.preventDefault();
                            addService();
                          }
                        }}
                        placeholder="Web app development..."
                        className={`${inputStyle} min-w-0 flex-1`}
                      />

                      <button
                        type="button"
                        onClick={addService}
                        className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-xl border border-line bg-white px-3 text-[12px] font-medium text-ink-700 transition-colors hover:border-ink-300 hover:bg-canvas"
                      >
                        <Plus size={13} />
                        Add
                      </button>
                    </div>

                    <p className="mt-1.5 text-[10.5px] text-ink-400">
                      Press Enter to add.
                    </p>

                    {services.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {services.map((service) => (
                          <span
                            key={service}
                            className="inline-flex items-center gap-1.5 rounded-full border border-line bg-canvas px-2.5 py-1 text-[11.5px] font-medium text-ink-700"
                          >
                            {service}

                            <button
                              type="button"
                              onClick={() => removeService(service)}
                              className="text-ink-400 transition-colors hover:text-[#B04545]"
                              aria-label={`Remove ${service}`}
                            >
                              <X size={11} />
                            </button>
                          </span>
                        ))}
                      </div>
                    )}

                    <FieldError name="services" />
                  </div>
                </div>
              </section>

              <div className="hairline" />

              <section>
                <SectionHeading
                  icon={BriefcaseBusiness}
                  title="Working details"
                  hint="How you work and what you charge."
                />

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label className={labelStyle}>
                      Experience <span className="text-[#B04545]">*</span>
                    </label>

                    <select
                      name="experience"
                      value={formData.experience}
                      onChange={handleChange}
                      className={inputStyle}
                    >
                      <option value="">Select</option>
                      <option value="Beginner">Beginner</option>
                      <option value="Intermediate">Intermediate</option>
                      <option value="Experienced">Experienced</option>
                      <option value="Expert">Expert</option>
                    </select>

                    <FieldError name="experience" />
                  </div>

                  <div>
                    <label className={labelStyle}>
                      Hourly rate (USD) <span className="text-[#B04545]">*</span>
                    </label>

                    <div className="relative">
                      <DollarSign
                        size={14}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-400"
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

                  <div>
                    <label className={labelStyle}>
                      Availability <span className="text-[#B04545]">*</span>
                    </label>

                    <select
                      name="availability"
                      value={formData.availability}
                      onChange={handleChange}
                      className={inputStyle}
                    >
                      <option value="">Select</option>
                      <option value="available">Available</option>
                      <option value="part-time">Part-time</option>
                      <option value="busy">Busy</option>
                    </select>

                    <FieldError name="availability" />
                  </div>
                </div>
              </section>
            </div>

            <div className="flex flex-col-reverse items-stretch gap-3 rounded-b-[24px] border-t border-line bg-canvas/60 p-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[11px] text-ink-400">
                Your profile helps clients find your skills.
              </p>

              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-ink-900 px-5 py-2.5 text-[12.5px] font-semibold text-white transition-all duration-300 hover:bg-ink-800 disabled:opacity-70"
              >
                {loading ? (
                  <>
                    <LoaderCircle size={14} className="animate-spin" />
                    Saving...
                  </>
                ) : (
                  "Save profile"
                )}
              </button>
            </div>
          </form>

          <aside className="lg:sticky lg:top-[100px] lg:h-fit">
            <div className="rounded-[24px] border border-line bg-white p-5">
              <p className="eyebrow text-ink-400">Live preview</p>

              <div className="mt-4 rounded-2xl border border-line-soft bg-canvas/60 p-4">
                <div className="flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-2xl bg-ink-900 text-[11px] font-semibold uppercase text-accent">
                    {previewInitials || "CO"}
                  </span>

                  <div className="min-w-0">
                    <p className="truncate text-[13px] font-semibold text-ink-900">
                      {formData.title || "Your name here"}
                    </p>
                    <p className="truncate text-[11.5px] text-ink-500">
                      {formData.category || "Your discipline"}
                    </p>
                  </div>
                </div>

                <p className="mt-3 line-clamp-3 text-[11.5px] leading-6 text-ink-500">
                  {formData.bio ||
                    "Your bio appears here. Two or three sentences is enough to make people want to talk to you."}
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {(skills.length ? skills : ["Your skills"]).slice(0, 4).map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg bg-white px-2 py-1 text-[10.5px] font-medium text-ink-600"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-line-soft pt-3">
                  <span className="text-[11px] text-ink-400">
                    {formData.location || "Morocco"}
                  </span>

                  <span className="text-[12px] font-semibold text-ink-900">
                    {formData.hourlyRate ? `$${formData.hourlyRate}/hr` : "$—/hr"}
                  </span>
                </div>
              </div>

              <p className="mt-4 text-[11px] leading-6 text-ink-400">
                Not sure what to write? Look at{" "}
                <Link
                  to="/freelancers"
                  className="font-medium text-ink-700 underline decoration-line decoration-2 underline-offset-4"
                >
                  how others present themselves
                </Link>
                .
              </p>
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  );
}
