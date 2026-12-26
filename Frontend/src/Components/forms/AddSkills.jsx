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
import { useLang } from "../../lib/i18n";

const inputStyle =
  "flex h-11 w-full rounded-xl border border-line bg-surface px-3.5 text-[13px] text-fg outline-none transition-all duration-200 placeholder:text-fg-subtle focus:border-ink-400 focus:ring-4 focus:ring-ink-900/5";

const labelStyle = "mb-1.5 block text-[11.5px] font-semibold text-fg-soft";

function SectionHeading({ icon: Icon, title, hint }) {
  return (
    <div className="mb-5 flex items-start gap-3">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-canvas text-fg-soft">
        <Icon size={14} />
      </span>

      <div>
        <h3 className="text-[13.5px] font-semibold text-fg">{title}</h3>
        {hint && <p className="mt-0.5 text-[11.5px] text-fg-subtle">{hint}</p>}
      </div>
    </div>
  );
}

export default function AddFreelancerProfile() {
  const { t } = useLang();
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
        setError([t("form.err500")]);
      } else {
        setError([
          err.response?.data?.message || t("form.errGeneric"),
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
          <p className="eyebrow text-fg-subtle">{t("form.eyebrow")}</p>

          <h1 className="mt-2.5 text-[32px] font-semibold leading-[1.08] tracking-[-0.035em] text-fg sm:text-[40px]">
            {t("form.title")}
          </h1>

          <p className="mt-3 text-[13px] leading-6 text-fg-muted">
            {t("form.lead")}
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-[1.55fr_1fr]">
          <form
            onSubmit={handleSubmit}
            className="rounded-[24px] border border-line bg-surface"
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
                    {t("form.saved")}
                  </p>
                </div>
              )}

              <section>
                <SectionHeading
                  icon={UserRound}
                  title={t("form.basics")}
                  hint={t("form.basicsHint")}
                />

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className={labelStyle}>
                      {t("form.professionalTitle")} <span className="text-[#B04545]">*</span>
                    </label>

                    <input
                      name="title"
                      value={formData.title}
                      onChange={handleChange}
                      placeholder={t("form.titlePlaceholder")}
                      className={inputStyle}
                    />

                    <FieldError name="title" />
                  </div>

                  <div>
                    <label className={labelStyle}>{t("form.location")}</label>

                    <div className="relative">
                      <MapPin
                        size={14}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-fg-subtle"
                      />

                      <input
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        placeholder={t("form.locationPlaceholder")}
                        className={`${inputStyle} pl-9`}
                      />
                    </div>

                    <FieldError name="location" />
                  </div>

                  <div>
                    <label className={labelStyle}>{t("form.portfolio")}</label>

                    <div className="relative">
                      <Globe
                        size={14}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-fg-subtle"
                      />

                      <input
                        type="url"
                        name="portfolio"
                        value={formData.portfolio}
                        onChange={handleChange}
                        placeholder={t("form.portfolioPlaceholder")}
                        className={`${inputStyle} pl-9`}
                      />
                    </div>

                    <FieldError name="portfolio" />
                  </div>

                  <div>
                    <label className={labelStyle}>
                      {t("form.category")} <span className="text-[#B04545]">*</span>
                    </label>

                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      className={inputStyle}
                    >
                      <option value="">{t("form.selectDiscipline")}</option>
                      <option value="Design">Design</option>
                      <option value="Programming">Programming</option>
                      <option value="Video & Animation">Video &amp; Animation</option>
                      <option value="Marketing">Marketing</option>
                      <option value="Copywriting">Copywriting</option>
                    </select>

                    <FieldError name="category" />
                  </div>

                  <div className="sm:col-span-2">
                    <label className={labelStyle}>{t("form.aboutYou")}</label>

                    <textarea
                      name="bio"
                      value={formData.bio}
                      onChange={handleChange}
                      placeholder={t("form.aboutPlaceholder")}
                      rows={4}
                      maxLength={500}
                      className="w-full resize-none rounded-xl border border-line bg-surface px-3.5 py-3 text-[13px] text-fg outline-none transition-all duration-200 placeholder:text-fg-subtle focus:border-ink-400 focus:ring-4 focus:ring-ink-900/5"
                    />

                    <div className="mt-1 flex justify-between">
                      <FieldError name="bio" />
                      <p className="ml-auto text-[10.5px] tabular-nums text-fg-subtle">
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
                  title={t("form.skillsServices")}
                  hint={t("form.skillsHint")}
                />

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="min-w-0">
                    <label className={labelStyle}>
                      {t("form.skills")} <span className="text-[#B04545]">*</span>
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
                        placeholder={t("form.skillsPlaceholder")}
                        className={`${inputStyle} min-w-0 flex-1`}
                      />

                      <button
                        type="button"
                        onClick={addSkill}
                        className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-xl border border-line bg-surface px-3 text-[12px] font-medium text-fg-soft transition-colors hover:border-fg-subtle hover:bg-canvas"
                      >
                        <Plus size={13} />
                        {t("form.add")}
                      </button>
                    </div>

                    <p className="mt-1.5 text-[10.5px] text-fg-subtle">
                      {t("form.pressEnter")}
                    </p>

                    {skills.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {skills.map((skill) => (
                          <span
                            key={skill}
                            className="inline-flex items-center gap-1.5 rounded-full border border-line bg-canvas px-2.5 py-1 text-[11.5px] font-medium text-fg-soft"
                          >
                            {skill}

                            <button
                              type="button"
                              onClick={() => removeSkill(skill)}
                              className="text-fg-subtle transition-colors hover:text-[#B04545]"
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
                      {t("form.services")} <span className="text-[#B04545]">*</span>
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
                        placeholder={t("form.servicesPlaceholder")}
                        className={`${inputStyle} min-w-0 flex-1`}
                      />

                      <button
                        type="button"
                        onClick={addService}
                        className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-xl border border-line bg-surface px-3 text-[12px] font-medium text-fg-soft transition-colors hover:border-fg-subtle hover:bg-canvas"
                      >
                        <Plus size={13} />
                        {t("form.add")}
                      </button>
                    </div>

                    <p className="mt-1.5 text-[10.5px] text-fg-subtle">
                      {t("form.pressEnter")}
                    </p>

                    {services.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {services.map((service) => (
                          <span
                            key={service}
                            className="inline-flex items-center gap-1.5 rounded-full border border-line bg-canvas px-2.5 py-1 text-[11.5px] font-medium text-fg-soft"
                          >
                            {service}

                            <button
                              type="button"
                              onClick={() => removeService(service)}
                              className="text-fg-subtle transition-colors hover:text-[#B04545]"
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
                  title={t("form.working")}
                  hint={t("form.workingHint")}
                />

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label className={labelStyle}>
                      {t("form.experience")} <span className="text-[#B04545]">*</span>
                    </label>

                    <select
                      name="experience"
                      value={formData.experience}
                      onChange={handleChange}
                      className={inputStyle}
                    >
                      <option value="">{t("form.select")}</option>
                      <option value="Beginner">{t("form.beginner")}</option>
                      <option value="Intermediate">{t("form.intermediate")}</option>
                      <option value="Experienced">{t("form.experienced")}</option>
                      <option value="Expert">{t("form.expert")}</option>
                    </select>

                    <FieldError name="experience" />
                  </div>

                  <div>
                    <label className={labelStyle}>
                      {t("form.hourlyRate")} <span className="text-[#B04545]">*</span>
                    </label>

                    <div className="relative">
                      <DollarSign
                        size={14}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-fg-subtle"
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
                      {t("form.availability")} <span className="text-[#B04545]">*</span>
                    </label>

                    <select
                      name="availability"
                      value={formData.availability}
                      onChange={handleChange}
                      className={inputStyle}
                    >
                      <option value="">{t("form.select")}</option>
                      <option value="available">{t("form.available")}</option>
                      <option value="part-time">{t("form.partTime")}</option>
                      <option value="busy">{t("form.busy")}</option>
                    </select>

                    <FieldError name="availability" />
                  </div>
                </div>
              </section>
            </div>

            <div className="flex flex-col-reverse items-stretch gap-3 rounded-b-[24px] border-t border-line bg-canvas/60 p-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[11px] text-fg-subtle">
                {t("form.footer")}
              </p>

              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-strong px-5 py-2.5 text-[12.5px] font-semibold text-on-strong transition-all duration-300 hover:opacity-90 disabled:opacity-70"
              >
                {loading ? (
                  <>
                    <LoaderCircle size={14} className="animate-spin" />
                    {t("form.saving")}
                  </>
                ) : (
                  t("form.save")
                )}
              </button>
            </div>
          </form>

          <aside className="lg:sticky lg:top-[100px] lg:h-fit">
            <div className="rounded-[24px] border border-line bg-surface p-5">
              <p className="eyebrow text-fg-subtle">{t("form.preview")}</p>

              <div className="mt-4 rounded-2xl border border-line-soft bg-canvas/60 p-4">
                <div className="flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-2xl bg-strong text-[11px] font-semibold uppercase text-accent">
                    {previewInitials || "CO"}
                  </span>

                  <div className="min-w-0">
                    <p className="truncate text-[13px] font-semibold text-fg">
                      {formData.title || t("form.previewName")}
                    </p>
                    <p className="truncate text-[11.5px] text-fg-muted">
                      {formData.category || t("form.previewDiscipline")}
                    </p>
                  </div>
                </div>

                <p className="mt-3 line-clamp-3 text-[11.5px] leading-6 text-fg-muted">
                  {formData.bio || t("form.previewBio")}
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {(skills.length ? skills : [t("form.previewSkills")]).slice(0, 4).map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg bg-surface px-2 py-1 text-[10.5px] font-medium text-fg-soft"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-line-soft pt-3">
                  <span className="text-[11px] text-fg-subtle">
                    {formData.location || t("common.morocco")}
                  </span>

                  <span className="text-[12px] font-semibold text-fg">
                    {formData.hourlyRate ? `$${formData.hourlyRate}/hr` : "$—/hr"}
                  </span>
                </div>
              </div>

              <p className="mt-4 text-[11px] leading-6 text-fg-subtle">
                {t("form.lookAt")}{" "}
                <Link
                  to="/freelancers"
                  className="font-medium text-fg-soft underline decoration-line decoration-2 underline-offset-4"
                >
                  {t("form.lookAtLink")}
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
