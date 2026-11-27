import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

export default function EventsHero() {
  return (
    <section className="overflow-hidden px-5 pb-14 pt-10 sm:px-10 sm:pb-20 sm:pt-16 lg:px-16 lg:pb-28 lg:pt-24">
      <div className="mx-auto max-w-[1400px]">

        {/* Explore Events */}
        <div className="flex justify-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <a
              href="#upcoming"
              className="inline-flex items-center gap-3 border-b border-[#F0440A] pb-2 text-[10px] font-bold uppercase tracking-[0.15em] transition-all hover:gap-5 sm:text-xs"
            >
              Explore events
              <ArrowRight size={16} />
            </a>
          </motion.div>
        </div>

        {/* Hero Image */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mt-10 h-[360px] overflow-hidden bg-[#242424] sm:mt-16 sm:h-[440px] lg:h-[520px]"
        >
          <img
            src="/images/events-hero.jpg"
            alt="Inviants community event"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-70"
          />

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent sm:bg-gradient-to-r sm:from-black/75 sm:via-black/20 sm:to-transparent" />

          {/* Image Content */}
          <div className="absolute bottom-7 left-5 right-5 text-white sm:bottom-14 sm:left-14 sm:right-14">
            <span className="mb-4 inline-flex items-center gap-2 border border-white/30 px-3 py-2 text-[9px] font-bold uppercase tracking-[0.15em] sm:mb-5 sm:text-[10px] sm:tracking-[0.18em]">
              <Sparkles size={13} />
              Experiences that matter
            </span>

            <h2 className="max-w-2xl text-3xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Learn together.
              <br />
              Grow together.
            </h2>
          </div>
        </motion.div>

      </div>
    </section>
  );
}