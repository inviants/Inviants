import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  LoaderCircle,
  CheckCircle2,
} from "lucide-react";

// ======================================
// GOOGLE FORM CONFIGURATION
// ======================================

const GOOGLE_FORM_ACTION =
  "https://docs.google.com/forms/d/e/1FAIpQLSdU76Leo7VV3mo1gcbkWMsVdq11ogWdk5V8jhp0gGwVMq-AkA/formResponse";

const FORM_ENTRIES = {
  fullName: "entry.854364426",
  email: "entry.1936604014",
  phone: "entry.1350478457",
  location: "entry.2136221125",
  position: "entry.1602161380",
  skills: "entry.139620561",
  linkedin: "entry.55264833",
  reason: "entry.315410251",
};

// ======================================
// INITIAL FORM DATA
// ======================================

const initialForm = {
  fullName: "",
  email: "",
  phone: "",
  location: "",
  position: "",
  skills: "",
  linkedin: "",
  reason: "",
};

// ======================================
// STYLES
// ======================================

const inputClass =
  "h-[46px] w-full border border-[#DCD9CE] bg-transparent px-4 text-[13px] text-[#222222] outline-none transition-colors placeholder:text-[#96948B] hover:border-[#B8B4A8] focus:border-[#FF4B12]";

const labelClass =
  "mb-2 block text-[12px] font-medium text-[#41413D]";

const textareaClass =
  "w-full resize-none border border-[#DCD9CE] bg-transparent px-4 py-3 text-[13px] text-[#222222] outline-none transition-colors placeholder:text-[#96948B] hover:border-[#B8B4A8] focus:border-[#FF4B12]";

// ======================================
// CAREER FORM COMPONENT
// ======================================

export default function CareerForm() {
  const [form, setForm] = useState(initialForm);

  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  // ======================================
  // GET SELECTED POSITION FROM URL
  // ======================================

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    const selectedPosition = params.get("position");

    setForm((prev) => ({
      ...prev,
      position: selectedPosition || "Open Application",
    }));
  }, []);

  // ======================================
  // HANDLE INPUT CHANGE
  // ======================================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  // ======================================
  // FORM VALIDATION
  // ======================================

  const validateForm = () => {
    if (!form.fullName.trim()) {
      setError("Please enter your full name.");
      return false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("Please enter a valid email address.");
      return false;
    }

    if (!/^[0-9+\-\s()]{7,20}$/.test(form.phone)) {
      setError("Please enter a valid phone number.");
      return false;
    }

    if (!form.location.trim()) {
      setError("Please enter your current location.");
      return false;
    }

    if (!form.position.trim()) {
      setError("Applying position is missing.");
      return false;
    }

    if (!form.skills.trim()) {
      setError("Please enter your primary skills.");
      return false;
    }

    if (!form.reason.trim()) {
      setError("Please tell us why you want to join Inviants.");
      return false;
    }

    if (
      form.linkedin.trim() &&
      !/^https?:\/\/.+\..+/.test(form.linkedin.trim())
    ) {
      setError("Please enter a valid LinkedIn URL.");
      return false;
    }

    return true;
  };

  // ======================================
  // SUBMIT APPLICATION TO GOOGLE FORMS
  // ======================================

  const handleSubmit = (e) => {
    e.preventDefault();

    if (submitting) return;

    setError("");

    if (!validateForm()) return;

    try {
      setSubmitting(true);

      const iframeName = "inviants-google-form-frame";

      // Create hidden iframe
      let iframe = document.querySelector(
        `iframe[name="${iframeName}"]`
      );

      if (!iframe) {
        iframe = document.createElement("iframe");
        iframe.name = iframeName;
        iframe.style.display = "none";

        document.body.appendChild(iframe);
      }

      // Create hidden Google Form
      const googleForm = document.createElement("form");

      googleForm.action = GOOGLE_FORM_ACTION;
      googleForm.method = "POST";
      googleForm.target = iframeName;
      googleForm.style.display = "none";

      // Add all form fields
      Object.entries(FORM_ENTRIES).forEach(([field, entryId]) => {
        const input = document.createElement("input");

        input.type = "hidden";
        input.name = entryId;
        input.value = form[field] || "";

        googleForm.appendChild(input);
      });

      document.body.appendChild(googleForm);

      // Submit to Google Forms
      googleForm.submit();

      googleForm.remove();

      // Google Forms does not expose its cross-origin
      // submission response to this React application.
      // This displays a client-side completion screen.
      setTimeout(() => {
        setSubmitting(false);
        setSuccess(true);
      }, 2000);

    } catch (err) {
      console.error("Application submission error:", err);

      setError(
        "Something went wrong. Please try again."
      );

      setSubmitting(false);
    }
  };

  // ======================================
  // SUCCESS SCREEN
  // ======================================

  if (success) {
    return (
      <section className="flex min-h-screen items-center justify-center bg-[#F0EFE5] px-5">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-xl text-center"
        >

          <CheckCircle2
            size={52}
            strokeWidth={1.5}
            className="mx-auto mb-6 text-[#FF4B12]"
          />

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Application{" "}
            <span className="text-[#FF4B12]">
              submitted.
            </span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-black/50">
            Thank you for your interest in Inviants.
            Our team will review your application and
            get in touch with you.
          </p>

          <button
            onClick={() => {
              window.location.href = "/";
            }}
            className="mt-8 inline-flex items-center gap-3 bg-[#FF4B12] px-6 py-4 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#E83F0B]"
          >
            Back to Home
            <ArrowUpRight size={17} />
          </button>

        </motion.div>

      </section>
    );
  }

  // ======================================
  // MAIN FORM UI
  // ======================================

  return (
    <section className="min-h-screen bg-[#F0EFE5] px-5 py-10 text-[#222222] sm:px-8 md:px-10 md:py-14">

      <div className="mx-auto max-w-[1200px]">

        {/* HEADER */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >

          <h1 className="text-[clamp(2.7rem,6vw,4.5rem)] font-bold leading-[1.05] tracking-[-0.065em]">
            Join the{" "}
            <span className="text-[#FF4B12]">
              team.
            </span>
          </h1>

          <p className="mt-5 max-w-[550px] text-[13px] leading-7 text-[#85837B] sm:text-sm">
            Join a community of curious minds, builders,
            and problem solvers shaping a better tomorrow
            through technology.
          </p>

        </motion.div>

        {/* FORM DIVIDER */}

        <div className="mb-8 mt-10 flex items-center gap-3 border-y border-[#D6D3C8] py-4">

          <span className="h-2 w-2 bg-[#FF4B12]" />

          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#77756D]">
            Career Application
          </span>

        </div>

        {/* APPLICATION FORM */}

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          onSubmit={handleSubmit}
          className="space-y-6"
        >

          {/* NAME AND EMAIL */}

          <div className="grid gap-6 sm:grid-cols-2">

            <div>

              <label className={labelClass}>
                Full Name *
              </label>

              <input
                type="text"
                name="fullName"
                value={form.fullName}
                onChange={handleChange}
                placeholder="Enter your full name"
                className={inputClass}
                autoComplete="name"
                required
              />

            </div>

            <div>

              <label className={labelClass}>
                Email Address *
              </label>

              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="your@email.com"
                className={inputClass}
                autoComplete="email"
                required
              />

            </div>

          </div>

          {/* PHONE AND LOCATION */}

          <div className="grid gap-6 sm:grid-cols-2">

            <div>

              <label className={labelClass}>
                Phone Number *
              </label>

              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="+91 00000 00000"
                className={inputClass}
                autoComplete="tel"
                required
              />

            </div>

            <div>

              <label className={labelClass}>
                Current Location *
              </label>

              <input
                type="text"
                name="location"
                value={form.location}
                onChange={handleChange}
                placeholder="City, Country"
                className={inputClass}
                required
              />

            </div>

          </div>

          {/* POSITION AND LINKEDIN */}

          <div className="grid gap-6 sm:grid-cols-2">

            <div>

              <label className={labelClass}>
                Applying For *
              </label>

              <input
                type="text"
                name="position"
                value={form.position}
                placeholder="Selected position"
                className={`${inputClass} cursor-not-allowed bg-[#EAE7DC]`}
                readOnly
                required
              />

            </div>

            <div>

              <label className={labelClass}>
                LinkedIn Profile
              </label>

              <input
                type="url"
                name="linkedin"
                value={form.linkedin}
                onChange={handleChange}
                placeholder="https://linkedin.com/in/..."
                className={inputClass}
              />

            </div>

          </div>

          {/* SKILLS */}

          <div>

            <label className={labelClass}>
              Primary Skills *
            </label>

            <textarea
              name="skills"
              value={form.skills}
              onChange={handleChange}
              placeholder="e.g. React, JavaScript, UI/UX Design..."
              rows={3}
              className={textareaClass}
              required
            />

          </div>

          {/* REASON */}

          <div>

            <label className={labelClass}>
              Why do you want to join Inviants? *
            </label>

            <textarea
              name="reason"
              value={form.reason}
              onChange={handleChange}
              placeholder="Tell us what motivates you to join Inviants..."
              rows={4}
              className={textareaClass}
              required
            />

          </div>

          {/* ERROR MESSAGE */}

          {error && (

            <motion.p
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-600"
            >
              {error}
            </motion.p>

          )}

          {/* SUBMIT BUTTON */}

          <button
            type="submit"
            disabled={submitting}
            className="group flex h-[53px] w-full items-center justify-between bg-[#FF4B12] px-5 text-[12px] font-bold text-white transition-colors hover:bg-[#E83F0B] disabled:cursor-not-allowed disabled:opacity-60"
          >

            <span>
              {submitting
                ? "Submitting Application..."
                : "Submit Application"}
            </span>

            {submitting ? (

              <LoaderCircle
                size={19}
                className="animate-spin"
              />

            ) : (

              <ArrowUpRight
                size={20}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />

            )}

          </button>

          <p className="text-center text-[11px] text-[#96948B]">
            By submitting this form, you agree to be contacted
            by the Inviants recruitment team.
          </p>

        </motion.form>

      </div>

    </section>
  );
}