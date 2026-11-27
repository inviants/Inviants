import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Papa from "papaparse";

import {
  CalendarDays,
  Clock3,
  MapPin,
  ArrowUpRight,
} from "lucide-react";

// ==========================================
// GOOGLE SPREADSHEET CONFIGURATION
// ==========================================

const SHEET_URL =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vRor9al_XdLMNsUEsVkGw5oK8YeD4tNoSL8VJR1tKOBALxSVQqDdTnjwqVD_O6Ulu_li73Xoq0H5imv/pub?output=csv";

// ==========================================
// FEATURED EVENT COMPONENT
// ==========================================

export default function FeaturedEvent() {
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const fetchFeaturedEvent = async () => {
      try {
        setLoading(true);
        setError(false);

        const response = await fetch(SHEET_URL);

        if (!response.ok) {
          throw new Error("Unable to fetch Google Spreadsheet");
        }

        const csvText = await response.text();

        if (!csvText || csvText.trim() === "") {
          throw new Error("Spreadsheet is empty");
        }

        const result = Papa.parse(csvText, {
          header: true,
          skipEmptyLines: true,

          transformHeader: (header) =>
            header.replace(/^\uFEFF/, "").trim(),

          transform: (value) => value.trim(),
        });

        console.log("Google Sheet Data:", result.data);

        if (result.errors.length > 0) {
          console.warn("CSV Parsing Warnings:", result.errors);
        }

        // Find active featured event
        const activeEvent = result.data.find(
          (item) =>
            String(item.active || "")
              .trim()
              .toUpperCase() === "TRUE"
        );

        console.log("Active Featured Event:", activeEvent);

        if (!activeEvent) {
          if (!cancelled) {
            setEvent(null);
          }
          return;
        }

        // Set event data
        if (!cancelled) {
          setEvent({
            title: activeEvent.title || "Untitled Event",
            category: activeEvent.category || "Technology",
            date: activeEvent.date || "",
            month: activeEvent.month || "",
            year: activeEvent.year || "",
            time: activeEvent.time || "",
            location: activeEvent.location || "",
            type: activeEvent.type || "Event",
            description: activeEvent.description || "",
            image: activeEvent.image || "",
            registerLink: activeEvent.registerLink || "/join",
          });
        }
      } catch (err) {
        console.error("Featured Event Error:", err);

        if (!cancelled) {
          setError(true);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchFeaturedEvent();

    return () => {
      cancelled = true;
    };
  }, []);

  // ==========================================
  // LOADING STATE
  // ==========================================

  if (loading) {
    return (
      <section className="px-5 py-16 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-[1400px] animate-pulse">
          <div className="mb-10 h-9 w-64 bg-black/10" />

          <div className="grid min-h-[400px] bg-[#F0EDE7] lg:grid-cols-2">
            <div className="bg-black/10" />

            <div className="p-12">
              <div className="h-5 w-24 bg-black/10" />
              <div className="mt-8 h-12 w-3/4 bg-black/10" />
              <div className="mt-5 h-20 bg-black/10" />
            </div>
          </div>
        </div>
      </section>
    );
  }

  // ==========================================
  // ERROR STATE
  // ==========================================

  if (error) {
    return (
      <section className="px-5 py-16 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-[1400px] border border-red-200 bg-red-50 p-8">
          <p className="text-sm text-red-600">
            Unable to load featured event. Please try again later.
          </p>
        </div>
      </section>
    );
  }

  // ==========================================
  // NO ACTIVE EVENT
  // ==========================================

  if (!event) {
    return null;
  }

  // ==========================================
  // REGISTRATION LINK
  // ==========================================

  const isExternalLink = event.registerLink.startsWith("http");

  // ==========================================
  // MAIN UI
  // ==========================================

  return (
    <section className="px-5 py-16 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-[1400px]">

        {/* Section Header */}

        <div className="mb-10 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#F0440A]">
              Don't miss out
            </span>

            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Featured event
              <span className="text-[#F0440A]">.</span>
            </h2>
          </div>

          <span className="hidden text-xs font-medium text-black/40 sm:block">
            01 / FEATURED
          </span>
        </div>

        {/* Featured Event */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid overflow-hidden bg-[#F0EDE7] lg:grid-cols-2"
        >

          {/* Image */}

          <div className="relative min-h-[300px] bg-[#DDD8CE] lg:min-h-[470px]">

            {event.image && (
              <img
                src={event.image}
                alt={event.title}
                className="absolute inset-0 h-full w-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
            )}

            {/* Date Badge */}

            <div className="absolute left-6 top-6 bg-[#F0440A] px-5 py-4 text-white">
              <span className="block text-3xl font-bold">
                {event.date}
              </span>

              <span className="text-[10px] font-bold tracking-widest">
                {event.month}
              </span>
            </div>

            {/* Event Type */}

            <span className="absolute bottom-6 right-6 bg-white px-4 py-2 text-[10px] font-bold uppercase tracking-widest">
              {event.type}
            </span>

          </div>

          {/* Content */}

          <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-16">

            {/* Category */}

            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#F0440A]">
              {event.category}
            </span>

            {/* Title */}

            <h3 className="mt-5 text-4xl font-semibold leading-tight tracking-[-0.04em] sm:text-5xl">
              {event.title}
            </h3>

            {/* Description */}

            <p className="mt-6 max-w-md text-sm leading-7 text-black/55">
              {event.description}
            </p>

            {/* Event Details */}

            <div className="mt-9 space-y-4 border-t border-black/10 pt-7">

              <div className="flex items-center gap-3 text-sm text-black/60">
                <CalendarDays
                  size={17}
                  className="shrink-0 text-[#F0440A]"
                />

                {event.date} {event.month} {event.year}
              </div>

              <div className="flex items-center gap-3 text-sm text-black/60">
                <Clock3
                  size={17}
                  className="shrink-0 text-[#F0440A]"
                />

                {event.time}
              </div>

              <div className="flex items-center gap-3 text-sm text-black/60">
                <MapPin
                  size={17}
                  className="shrink-0 text-[#F0440A]"
                />

                {event.location}
              </div>

            </div>

            {/* Registration Button */}

            {isExternalLink ? (
              <a
                href={event.registerLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-10 inline-flex w-fit items-center gap-8 bg-[#191919] px-6 py-4 text-[11px] font-bold uppercase tracking-widest text-white transition-colors hover:bg-[#F0440A]"
              >
                Register now
                <ArrowUpRight size={17} />
              </a>
            ) : (
              <Link
                to={event.registerLink}
                className="mt-10 inline-flex w-fit items-center gap-8 bg-[#191919] px-6 py-4 text-[11px] font-bold uppercase tracking-widest text-white transition-colors hover:bg-[#F0440A]"
              >
                Register now
                <ArrowUpRight size={17} />
              </Link>
            )}

          </div>
        </motion.div>
      </div>
    </section>
  );
}