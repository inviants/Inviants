import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Papa from "papaparse";

import {
  Clock3,
  MapPin,
  ArrowUpRight,
} from "lucide-react";

// ==========================================
// GOOGLE SPREADSHEET CONFIGURATION
// ==========================================

const SHEET_URL =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vQtQFSBXnYU24gvO3GmlQoawuDgQTr9tl3zgh7C6Sht9xIuvps-_Sp7_XLCQWlrYIMYLbOzV-MdRz7e/pub?output=csv";

const SHEET_NAME = "UpcomingEvents";

// ==========================================
// CATEGORIES
// ==========================================

const categories = [
  "All Events",
  "Workshops",
  "Tech Talks",
  "Hackathons",
  "Meetups",
];

// ==========================================
// COMPONENT
// ==========================================

export default function UpcomingEvents() {
  const [activeCategory, setActiveCategory] = useState("All Events");
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // ==========================================
  // FETCH EVENTS FROM GOOGLE SHEETS
  // ==========================================

  useEffect(() => {
    let cancelled = false;

    const fetchUpcomingEvents = async () => {
      try {
        setLoading(true);
        setError(false);

        const url = `${SHEET_URL}&sheet=${encodeURIComponent(SHEET_NAME)}`;

        const response = await fetch(url);

        if (!response.ok) {
          throw new Error("Unable to fetch upcoming events");
        }

        const csvText = await response.text();

        const result = Papa.parse(csvText, {
          header: true,
          skipEmptyLines: true,
          transformHeader: (header) =>
            header.replace(/^\uFEFF/, "").trim(),
          transform: (value) => value.trim(),
        });

        console.log("Upcoming Events Data:", result.data);

        if (result.errors.length > 0) {
          console.warn("CSV Parsing Errors:", result.errors);
        }

        const events = result.data
          .filter(
            (item) =>
              String(item.active || "")
                .trim()
                .toUpperCase() === "TRUE"
          )
          .map((item, index) => ({
            id: item.id || index + 1,
            title: item.title || "Untitled Event",
            category: item.category || "Other",
            date: item.date || "",
            month: item.month || "",
            year: item.year || "",
            time: item.time || "",
            location: item.location || "",
            type: item.type || "Offline",
            description: item.description || "",
            image: item.image || "",
            registerLink: item.registerLink || "/join",
          }));

        if (!cancelled) {
          setUpcomingEvents(events);
        }
      } catch (err) {
        console.error("Upcoming Events Error:", err);

        if (!cancelled) {
          setError(true);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchUpcomingEvents();

    return () => {
      cancelled = true;
    };
  }, []);

  // ==========================================
  // FILTER EVENTS
  // ==========================================

  const filteredEvents =
    activeCategory === "All Events"
      ? upcomingEvents
      : upcomingEvents.filter(
          (event) => event.category === activeCategory
        );

  // ==========================================
  // LOADING STATE
  // ==========================================

  if (loading) {
    return (
      <section
        id="upcoming"
        className="px-5 py-14 sm:px-10 sm:py-20 lg:px-16 lg:py-28"
      >
        <div className="mx-auto max-w-[1400px]">
          <div className="mb-10 h-10 w-56 animate-pulse bg-black/10 sm:h-12 sm:w-72" />

          <div className="grid gap-5 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="animate-pulse border border-black/10"
              >
                <div className="h-[210px] bg-black/10 sm:h-[230px]" />

                <div className="space-y-4 p-5 sm:p-7">
                  <div className="h-4 w-24 bg-black/10" />
                  <div className="h-8 w-full bg-black/10" />
                  <div className="h-16 w-full bg-black/10" />
                </div>
              </div>
            ))}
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
      <section
        id="upcoming"
        className="px-5 py-14 sm:px-10 sm:py-20 lg:px-16"
      >
        <div className="mx-auto max-w-[1400px] border border-red-200 bg-red-50 p-5 sm:p-8">
          <p className="text-sm text-red-600">
            Unable to load upcoming events. Please try again later.
          </p>
        </div>
      </section>
    );
  }

  // ==========================================
  // MAIN UI
  // ==========================================

  return (
    <section
      id="upcoming"
      className="px-5 py-14 sm:px-10 sm:py-20 lg:px-16 lg:py-28"
    >
      <div className="mx-auto max-w-[1400px]">

        {/* Header */}

        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between lg:gap-8">

          {/* Heading */}

          <div>
            <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#F0440A] sm:text-[10px]">
              What's happening
            </span>

            <h2 className="mt-3 text-[clamp(2.2rem,8vw,3.75rem)] font-semibold leading-[1.05] tracking-[-0.05em]">
              Upcoming events
              <span className="text-[#F0440A]">.</span>
            </h2>

            <p className="mt-4 max-w-lg text-sm leading-6 text-black/50 sm:text-base sm:leading-7">
              Find your next opportunity to learn something new,
              meet interesting people and create something meaningful.
            </p>
          </div>

          {/* Categories */}

          <div className="-mx-5 overflow-x-auto px-5 pb-2 sm:mx-0 sm:overflow-visible sm:px-0">
            <div className="flex w-max gap-2 sm:w-auto sm:flex-wrap lg:justify-end">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`shrink-0 whitespace-nowrap border px-4 py-2.5 text-[9px] font-bold uppercase tracking-wider transition-all sm:px-4 sm:text-[10px] ${
                    activeCategory === category
                      ? "border-[#191919] bg-[#191919] text-white"
                      : "border-black/10 text-black/50 hover:border-[#F0440A] hover:text-[#F0440A]"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Events Grid */}

        <div className="mt-9 grid grid-cols-1 gap-5 sm:mt-14 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3">

          <AnimatePresence mode="popLayout">
            {filteredEvents.map((event, index) => (
              <motion.article
                layout
                key={event.id}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{
                  duration: 0.35,
                  delay: index * 0.05,
                }}
                className="group min-w-0 border border-black/10 bg-white transition-all duration-300 hover:shadow-xl sm:hover:-translate-y-2"
              >

                {/* Image */}

                <div className="relative h-[210px] overflow-hidden bg-[#EAE7E1] sm:h-[230px]">

                  {event.image && (
                    <img
                      src={event.image}
                      alt={event.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                  )}

                  {/* Date */}

                  <div className="absolute left-4 top-4 bg-white px-3 py-2.5 text-center sm:left-5 sm:top-5 sm:px-4 sm:py-3">
                    <span className="block text-xl font-bold sm:text-2xl">
                      {event.date}
                    </span>

                    <span className="text-[9px] font-bold tracking-widest text-[#F0440A]">
                      {event.month}
                    </span>
                  </div>

                  {/* Event Type */}

                  <span className="absolute bottom-3 right-3 bg-[#191919] px-3 py-2 text-[8px] font-bold uppercase tracking-widest text-white sm:bottom-4 sm:right-4 sm:text-[9px]">
                    {event.type}
                  </span>

                </div>

                {/* Content */}

                <div className="p-5 sm:p-7">

                  <span className="text-[9px] font-bold uppercase tracking-[0.15em] text-[#F0440A] sm:text-[10px]">
                    {event.category}
                  </span>

                  <h3 className="mt-3 min-h-0 break-words text-xl font-semibold leading-tight tracking-tight transition-colors group-hover:text-[#F0440A] sm:mt-4 sm:min-h-[65px] sm:text-2xl">
                    {event.title}
                  </h3>

                  <p className="mt-3 break-words text-sm leading-6 text-black/50">
                    {event.description}
                  </p>

                  {/* Event Details */}

                  <div className="mt-6 space-y-3 border-t border-black/10 pt-5 sm:mt-7">

                    <div className="flex min-w-0 items-start gap-3 text-xs text-black/50">
                      <Clock3
                        size={15}
                        className="mt-0.5 shrink-0"
                      />
                      <span className="break-words">
                        {event.time}
                      </span>
                    </div>

                    <div className="flex min-w-0 items-start gap-3 text-xs text-black/50">
                      <MapPin
                        size={15}
                        className="mt-0.5 shrink-0"
                      />
                      <span className="break-words">
                        {event.location}
                      </span>
                    </div>

                  </div>

                  {/* Registration */}

                  {event.registerLink.startsWith("http") ? (
                    <a
                      href={event.registerLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 flex items-center justify-between gap-3 border-t border-black/10 pt-5 text-[9px] font-bold uppercase tracking-widest transition-colors hover:text-[#F0440A] sm:mt-7 sm:text-[10px]"
                    >
                      Reserve your spot
                      <ArrowUpRight size={17} className="shrink-0" />
                    </a>
                  ) : (
                    <Link
                      to={event.registerLink}
                      className="mt-6 flex items-center justify-between gap-3 border-t border-black/10 pt-5 text-[9px] font-bold uppercase tracking-widest transition-colors hover:text-[#F0440A] sm:mt-7 sm:text-[10px]"
                    >
                      Reserve your spot
                      <ArrowUpRight size={17} className="shrink-0" />
                    </Link>
                  )}

                </div>

              </motion.article>
            ))}
          </AnimatePresence>

        </div>

        {/* Empty State */}

        {filteredEvents.length === 0 && (
          <div className="py-14 text-center text-sm text-black/40 sm:py-16">
            {upcomingEvents.length === 0
              ? "No upcoming events available right now."
              : "No events found in this category."}
          </div>
        )}

      </div>
    </section>
  );
}