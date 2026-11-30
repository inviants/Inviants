import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import {
  ArrowUpRight,
  BriefcaseBusiness,
  MapPin,
  Sparkles,
  Code2,
  RefreshCw,
  AlertCircle,
} from "lucide-react";

const API_URL =
  "https://script.google.com/macros/s/AKfycby-x1czJcLaCE4h2xzOrzj2EriwMwkiQR7JKIEzqjp7EZwi7fZfk4SYek9Pi1AuJBhp/exec";

function JobSkeleton() {
  return (
    <div className="animate-pulse border-b border-white/15 py-8 md:py-10">
      <div className="grid gap-6 md:grid-cols-[60px_1fr_auto] md:items-center">
        <div className="h-3 w-8 rounded bg-white/10" />

        <div>
          <div className="mb-4 h-8 w-64 max-w-full rounded bg-white/10" />
          <div className="mb-5 h-4 max-w-2xl rounded bg-white/10" />

          <div className="flex gap-2">
            <div className="h-7 w-20 rounded bg-white/10" />
            <div className="h-7 w-24 rounded bg-white/10" />
            <div className="h-7 w-20 rounded bg-white/10" />
          </div>
        </div>

        <div className="h-12 w-full rounded bg-white/10 sm:w-32" />
      </div>
    </div>
  );
}

function JobCard({ job, index }) {
  const skills = Array.isArray(job.skills)
    ? job.skills
    : String(job.skills || "")
        .split(",")
        .map((skill) => skill.trim())
        .filter(Boolean);

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay: index * 0.08 }}
      className="group border-b border-white/15 py-8 transition-all duration-300 hover:border-[#FF4B12] md:py-10"
    >
      <div className="grid gap-6 md:grid-cols-[60px_1fr_auto] md:items-center">

        <span className="text-xs font-bold text-[#FF4B12]">
          / {String(index + 1).padStart(2, "0")}
        </span>

        <div>
          <div className="mb-3 flex flex-wrap items-center gap-3">
            <h3 className="text-2xl font-bold tracking-tight transition-colors group-hover:text-[#FF4B12] sm:text-3xl md:text-4xl">
              {job.title}
            </h3>

            {job.type && (
              <span className="border border-[#FF4B12]/50 px-3 py-1 text-[9px] font-bold uppercase tracking-wider text-[#FF4B12]">
                {job.type}
              </span>
            )}
          </div>

          <p className="mb-5 max-w-2xl text-[13px] leading-7 text-white/45 sm:text-sm">
            {job.description}
          </p>

          {skills.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, skillIndex) => (
                <span
                  key={`${job.jobId}-${skillIndex}`}
                  className="border border-white/15 px-3 py-1.5 text-[9px] uppercase tracking-wider text-white/55 sm:text-[10px]"
                >
                  {skill}
                </span>
              ))}
            </div>
          )}

          <div className="mt-5 flex flex-wrap gap-5 text-[9px] font-bold uppercase tracking-wider text-white/40 sm:text-[10px]">
            {job.department && (
              <span className="flex items-center gap-2">
                <BriefcaseBusiness size={13} />
                {job.department}
              </span>
            )}

            {job.location && (
              <span className="flex items-center gap-2">
                <MapPin size={13} />
                {job.location}
              </span>
            )}
          </div>
        </div>

        {/* APPLY BUTTON */}
        <Link
          to={`/careers/apply?position=${encodeURIComponent(job.title)}`}
          className="group/apply flex h-12 w-full items-center justify-between gap-5 border border-white/20 px-5 text-[10px] font-bold uppercase tracking-widest transition-all hover:border-[#FF4B12] hover:bg-[#FF4B12] sm:w-fit sm:justify-center"
        >
          Apply Now

          <ArrowUpRight
            size={17}
            className="transition-transform group-hover/apply:translate-x-1 group-hover/apply:-translate-y-1"
          />
        </Link>
      </div>
    </motion.div>
  );
}

export default function OpenPositions() {
  const [opportunities, setOpportunities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchJobs = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Unable to connect to Careers API.");
      }

      const data = await response.json();

      if (!data.success) {
        throw new Error(data.message || "Unable to fetch positions.");
      }

      setOpportunities(Array.isArray(data.jobs) ? data.jobs : []);
    } catch (err) {
      console.error("Careers API Error:", err);
      setError("We couldn't load the current opportunities. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  return (
    <section
      id="open-positions"
      className="overflow-hidden bg-[#111111] px-5 py-20 text-[#F0EFE5] sm:px-8 md:px-14 md:py-28"
    >
      <div className="mx-auto max-w-[1200px]">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-14 max-w-3xl text-center md:mb-16"
        >
          <h2 className="text-5xl font-semibold leading-[1.05] tracking-[-0.065em] sm:text-6xl md:text-7xl">
            Explore Opportunities.
          </h2>
        </motion.div>

        <div className="mb-6 flex items-center justify-between border-b border-white/15 pb-5">
          <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/40 sm:text-[10px]">
            Current Opportunities
          </span>

          <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#FF4B12] sm:text-[10px]">
            {loading
              ? "Loading..."
              : `${String(opportunities.length).padStart(2, "0")} Roles`}
          </span>
        </div>

        {loading && (
          <div>
            {[1, 2, 3].map((item) => (
              <JobSkeleton key={item} />
            ))}
          </div>
        )}

        {!loading && error && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <AlertCircle size={35} className="mb-5 text-[#FF4B12]" />

            <h3 className="text-xl font-semibold">
              Something went wrong
            </h3>

            <p className="mt-3 max-w-md text-sm leading-7 text-white/45">
              {error}
            </p>

            <button
              onClick={fetchJobs}
              className="mt-7 flex items-center gap-3 border border-white/20 px-6 py-3 text-[10px] font-bold uppercase tracking-widest transition-all hover:border-[#FF4B12] hover:bg-[#FF4B12]"
            >
              <RefreshCw size={14} />
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && opportunities.length > 0 && (
          <div>
            {opportunities.map((job, index) => (
              <JobCard
                key={job.jobId || `${job.title}-${index}`}
                job={job}
                index={index}
              />
            ))}
          </div>
        )}

        {!loading && !error && opportunities.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-white/10">
              <Code2 size={27} className="text-[#FF4B12]" />
            </div>

            <h3 className="text-2xl font-semibold">
              No Open Positions
            </h3>

            <p className="mt-3 max-w-md text-sm leading-7 text-white/45">
              We don't have any open positions right now.
              Check back soon for new opportunities.
            </p>
          </div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 flex flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left"
        >
          <div>
            <p className="text-sm text-white/40">
              Don't see a role that fits?
            </p>

            <p className="mt-1 text-sm font-medium text-white">
              We'd still love to hear from you.
            </p>
          </div>

          <Link
            to="/careers/apply"
            className="group flex items-center gap-3 text-[10px] font-bold uppercase tracking-widest text-[#FF4B12] sm:text-xs"
          >
            <Sparkles size={15} />
            Send an Open Application
            <ArrowUpRight
              size={17}
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}