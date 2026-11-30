import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowDown } from "lucide-react";

const words = [
  { text: "Built.", color: "#FF4B12" },
  { text: "Created.", color: "#8B5CF6" },
  { text: "Imagined.", color: "#2563EB" },
  { text: "Engineered.", color: "#0D9488" },
  { text: "Designed.", color: "#DB2777" },
  { text: "Discovered.", color: "#D97706" },
  { text: "Innovated.", color: "#0891B2" },
  { text: "Reimagined.", color: "#7C3AED" },
];

export default function CareersHero() {
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % words.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="overflow-hidden bg-[#F0EFE5] px-4 pb-16 pt-8 sm:px-6 sm:pb-20 md:px-10 md:pt-12">

      <div className="mx-auto max-w-[1400px]">

        {/* HERO CONTENT */}
        <div className="mx-auto max-w-5xl text-center">

          {/* Label */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 flex items-center justify-center gap-3 md:mb-7"
          >
            <span className="h-[7px] w-[7px] shrink-0 bg-[#FF4B12]" />

            <span className="text-[9px] font-bold uppercase tracking-[0.22em] text-black/45 sm:text-[10px] sm:tracking-[0.25em]">
              Careers at Inviants
            </span>
          </motion.div>

          {/* MAIN HEADING */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mx-auto max-w-full text-[clamp(2rem,6vw,76px)] font-semibold leading-[1.12] tracking-[-0.065em] text-[#171717] xl:whitespace-nowrap"
          >
            <span className="block sm:inline">
              The Future Isn't Found.
            </span>{" "}

            <span className="inline-block sm:ml-1">
              It's{" "}
              <span className="relative inline-grid min-w-[10ch] align-bottom text-left sm:min-w-[11ch]">

                <AnimatePresence mode="wait">

                  <motion.span
                    key={words[wordIndex].text}
                    initial={{
                      opacity: 0,
                      y: 20,
                      filter: "blur(6px)",
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      color: words[wordIndex].color,
                      filter: "blur(0px)",
                    }}
                    exit={{
                      opacity: 0,
                      y: -20,
                      filter: "blur(6px)",
                    }}
                    transition={{
                      duration: 0.45,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="col-start-1 row-start-1 inline-block font-semibold"
                  >
                    {words[wordIndex].text}
                  </motion.span>

                </AnimatePresence>

              </span>
            </span>
          </motion.h1>

          {/* DESCRIPTION */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="mx-auto mt-5 max-w-xl px-2 text-[13px] leading-6 text-black/50 sm:mt-7 sm:text-sm sm:leading-7 md:text-base"
          >
            Your next opportunity starts here. Join a community
            of curious minds, passionate builders and creative
            thinkers working together to shape the future.
          </motion.p>

          {/* BUTTONS */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:mt-9"
          >

            {/* Explore Careers */}
            <a
              href="#open-positions"
              className="group flex items-center justify-center gap-3 rounded-lg bg-[#171717] px-5 py-3.5 text-[11px] font-semibold text-white transition-all hover:bg-[#FF4B12] sm:gap-5 sm:px-6 sm:py-4 sm:text-xs"
            >
              Explore Careers

              <ArrowRight
                size={15}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>

            {/* Our Culture */}
            <a
              href="#our-culture"
              className="group flex items-center justify-center gap-3 rounded-lg border border-black/10 bg-white px-5 py-3.5 text-[11px] font-semibold text-black transition-all hover:border-[#FF4B12] hover:text-[#FF4B12] sm:gap-5 sm:px-6 sm:py-4 sm:text-xs"
            >
              Our Culture

              <ArrowDown
                size={15}
                className="transition-transform group-hover:translate-y-1"
              />
            </a>

          </motion.div>

        </div>

        {/* HERO IMAGE */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.35 }}
          className="relative mx-auto mt-12 max-w-[1050px] sm:mt-16 md:mt-20"
        >

          <div className="group relative h-[300px] overflow-hidden rounded-xl bg-[#D8D5C9] shadow-[0_20px_60px_rgba(0,0,0,0.08)] sm:h-[400px] sm:rounded-2xl md:h-[500px] lg:h-[620px]">

            <img
              src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=2000&q=90"
              alt="Creative team collaborating at Inviants"
              loading="eager"
              className="h-full w-full object-cover object-center transition-transform duration-1000 group-hover:scale-[1.03]"
            />

            {/* Image Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/10" />

            

            
          </div>

          

        </motion.div>

      </div>

    </section>
  );
}