import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Papa from "papaparse";

// ==========================================
// GOOGLE SPREADSHEET CONFIGURATION
// ==========================================

const SHEET_URL =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vRak0AivLwfBZmg9PnzuEqDYLzYb4dn7kMYJ4RLyPH0XzHTYAINHft8dmC-QDuUwh8evW7Nque5bxwp/pub?output=csv";

// ==========================================
// PAST EVENTS COMPONENT
// ==========================================

export default function PastEvents() {
  const [pastEvents, setPastEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // ==========================================
  // FETCH PAST EVENTS
  // ==========================================

  useEffect(() => {
    let cancelled = false;

    const fetchPastEvents = async () => {
      try {
        setLoading(true);
        setError(false);

        const response = await fetch(SHEET_URL);

        if (!response.ok) {
          throw new Error("Unable to fetch past events");
        }

        const csvText = await response.text();

        const result = Papa.parse(csvText, {
          header: true,
          skipEmptyLines: true,

          transformHeader: (header) =>
            header.replace(/^\uFEFF/, "").trim(),

          transform: (value) => value.trim(),
        });

        console.log("Past Events Data:", result.data);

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
            date: item.date || "",
            category: item.category || "",
            image: item.image || "",
          }));

        if (!cancelled) {
          setPastEvents(events);
        }
      } catch (err) {
        console.error("Past Events Error:", err);

        if (!cancelled) {
          setError(true);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchPastEvents();

    return () => {
      cancelled = true;
    };
  }, []);

  // ==========================================
  // LOADING STATE
  // ==========================================

  if (loading) {
    return (
      <section className="bg-[#F0EDE7] px-5 py-20 sm:px-10 lg:px-16 lg:py-28">
        <div className="mx-auto max-w-[1400px]">

          <div className="mb-12 h-12 w-72 animate-pulse bg-black/10" />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div key={item} className="animate-pulse">
                <div className="h-[260px] bg-black/10" />
                <div className="mt-5 h-4 w-32 bg-black/10" />
                <div className="mt-4 h-8 w-3/4 bg-black/10" />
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
      <section className="bg-[#F0EDE7] px-5 py-20 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-[1400px] border border-red-200 bg-red-50 p-8">
          <p className="text-sm text-red-600">
            Unable to load past events. Please try again later.
          </p>
        </div>
      </section>
    );
  }

  // ==========================================
  // MAIN UI
  // ==========================================

  return (
    <section className="bg-[#F0EDE7] px-5 py-20 sm:px-10 lg:px-16 lg:py-28">

      <div className="mx-auto max-w-[1400px]">

        {/* Header */}

        <div className="mb-12 flex items-end justify-between">

          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#F0440A]">
              Looking back
            </span>

            <h2 className="mt-3 text-4xl font-semibold tracking-[-0.05em] sm:text-6xl">
              Moments that matter
              <span className="text-[#F0440A]">.</span>
            </h2>
          </div>

          <span className="hidden text-xs text-black/40 sm:block">
            OUR JOURNEY / 2026
          </span>

        </div>

        {/* Gallery */}

        {pastEvents.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {pastEvents.map((event, index) => (

              <motion.article
                key={event.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                className="group"
              >

                {/* Image */}

                <div className="h-[260px] overflow-hidden bg-[#DDD8CE]">

                  {event.image && (
                    <img
                      src={event.image}
                      alt={event.title}
                      loading="lazy"
                      className="h-full w-full object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                  )}

                </div>

                {/* Details */}

                <div className="mt-5 flex items-center justify-between">

                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#F0440A]">
                    {event.category}
                  </span>

                  <span className="text-[10px] text-black/40">
                    {event.date}
                  </span>

                </div>

                {/* Title */}

                <h3 className="mt-3 text-2xl font-semibold tracking-tight transition-colors group-hover:text-[#F0440A]">
                  {event.title}
                </h3>

              </motion.article>

            ))}

          </div>
        ) : (
          <div className="py-16 text-center text-sm text-black/40">
            No past events available right now.
          </div>
        )}

      </div>

    </section>
  );
}