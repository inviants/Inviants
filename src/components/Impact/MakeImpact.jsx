import { motion } from "framer-motion";
import DonateAmount from "./DonateAmount";

export default function MakeImpact() {
  const handleDonate = (amount) => {
    console.log("Verified contribution amount:", amount);
  };

  return (
    <main className="relative min-h-[calc(100svh-64px)] overflow-x-hidden bg-[#F0EEE3] text-[#191919]">

      {/* Background Grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(#191919 1px, transparent 1px), linear-gradient(90deg, #191919 1px, transparent 1px)",
          backgroundSize: "65px 65px",
        }}
      />

      <div className="relative mx-auto flex min-h-[calc(100svh-64px)] w-full max-w-[1600px] flex-col px-4 py-5 sm:px-7 sm:py-6 md:px-10 lg:px-16">

        {/* Header */}
        <header className="relative flex items-center justify-between gap-3 border-b border-black/20 pb-4">

          <div className="min-w-0">
            <p className="text-[9px] font-bold uppercase tracking-[0.16em] sm:text-[11px] sm:tracking-[0.2em]">
              INVIANTS / MAKE AN IMPACT
            </p>

            <p className="mt-1 text-[10px] text-black/45 sm:text-xs">
              Driven by Students, For Students.
            </p>
          </div>

          <span className="hidden shrink-0 font-mono text-[10px] text-black/40 sm:block sm:text-xs">
            YOUR CONTRIBUTION MATTERS.
          </span>

        </header>

        {/* Main Content */}
        <section className="relative grid flex-1 items-center gap-10 py-8 sm:py-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12 lg:py-10 xl:gap-16">

          {/* LEFT - CONTRIBUTION CARD */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="order-1 flex min-w-0 justify-center lg:justify-start"
          >

            <div className="w-full max-w-md">

              <DonateAmount onDonate={handleDonate} />

              {/* Voluntary Notice */}
              <p className="mt-4 text-center text-[9px] font-semibold uppercase tracking-[0.1em] text-black/40 sm:text-[10px] sm:tracking-[0.13em]">
                100% VOLUNTARY SUPPORT · NO OBLIGATION
              </p>

            </div>

          </motion.div>

          {/* RIGHT - MAKE AN IMPACT CONTENT */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="order-2 min-w-0"
          >

            <p className="mb-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.16em] sm:text-xs sm:tracking-[0.2em]">
              <span className="h-2 w-2 shrink-0 bg-[#F0440A]" />
              BE PART OF SOMETHING BIGGER
            </p>

            <h1 className="text-[clamp(3.2rem,10vw,7.5rem)] font-semibold leading-[0.88] tracking-[-0.075em]">
              MAKE AN
              <br />
              IMPACT<span className="text-[#F0440A]">.</span>
            </h1>

            <p className="mt-6 max-w-xl text-sm leading-relaxed text-black/60 sm:mt-7 sm:text-base lg:text-lg">
              Great things happen when people come together.
              Your contribution can help us empower students,
              encourage innovation and create opportunities
              that make a difference.
            </p>

            {/* Voluntary Disclaimer */}
            <div className="mt-6 max-w-xl border-l-2 border-[#F0440A] pl-4">

              <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#F0440A] sm:text-[10px] sm:tracking-[0.18em]">
                A VOLUNTARY INITIATIVE
              </p>

              <p className="mt-2 text-xs leading-relaxed text-black/55 sm:text-sm">
                Supporting INVIANTS is completely voluntary.
                Every contribution is your personal choice.
                There is no obligation or expectation to contribute.
              </p>

            </div>

            {/* Our Belief */}
            <div className="mt-7 border-t border-black/20 pt-5 sm:mt-8">

              <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-black/40 sm:text-[10px] sm:tracking-[0.2em]">
                OUR BELIEF
              </p>

              <p className="mt-2 text-xl font-medium tracking-tight sm:text-2xl lg:text-3xl">
                Driven by Students,
                <br />
                <span className="text-[#F0440A]">
                  For Students.
                </span>
              </p>

            </div>

          </motion.div>

        </section>

        {/* Footer */}
        <footer className="relative mt-5 flex flex-col items-center justify-between gap-3 border-t border-black/20 pt-4 sm:flex-row sm:gap-4">

          <span className="text-center text-[8px] font-bold uppercase tracking-[0.13em] text-black/45 sm:text-left sm:text-[10px] sm:tracking-[0.16em]">
            THINK · LEARN · BUILD · CONNECT
          </span>

          <span className="text-[9px] font-bold uppercase tracking-wider sm:text-[10px]">
            INVIANTS © 2026
          </span>

        </footer>

      </div>

    </main>
  );
}