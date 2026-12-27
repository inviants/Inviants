import { motion } from "framer-motion";
import DonateAmount from "./DonateAmount";

export default function MakeImpact() {
  const handleDonate = (amount) => {
    // Payment gateway integration will go here.
    console.log("Selected contribution amount:", amount);
  };

  return (
    <main className="h-[calc(100svh-64px)] overflow-hidden bg-[#F0EEE3] text-[#191919]">

      <div className="relative flex h-full flex-col justify-between px-5 py-5 sm:px-10 sm:py-6 lg:px-16">

        {/* Background Grid */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(#191919 1px, transparent 1px), linear-gradient(90deg, #191919 1px, transparent 1px)",
            backgroundSize: "65px 65px",
          }}
        />

        {/* Header */}
        <header className="relative flex items-center justify-between border-b border-black/20 pb-4">

          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em]">
              INVIANTS / MAKE AN IMPACT
            </p>

            <p className="mt-1 text-xs text-black/45">
              Driven by Students, For Students.
            </p>
          </div>

          <span className="hidden font-mono text-xs text-black/40 sm:block">
            YOUR CONTRIBUTION MATTERS.
          </span>

        </header>

        {/* Main Content */}
        <section className="relative grid min-h-0 flex-1 items-center gap-8 py-5 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">

          {/* Left Section */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="min-w-0"
          >

            <p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em]">
              <span className="h-2 w-2 bg-[#F0440A]" />
              BE PART OF SOMETHING BIGGER
            </p>

            <h1 className="text-[clamp(3rem,7vw,7.5rem)] font-semibold leading-[0.88] tracking-[-0.075em]">
              MAKE AN
              <br />
              IMPACT<span className="text-[#F0440A]">.</span>
            </h1>

            <p className="mt-7 max-w-xl text-sm leading-relaxed text-black/60 sm:text-base lg:text-lg">
              Great things happen when people come together.
              Your contribution can help us empower students,
              encourage innovation and create opportunities
              that make a difference.
            </p>

            {/* Voluntary Disclaimer */}
            <div className="mt-5 max-w-xl border-l-2 border-[#F0440A] pl-4">

              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#F0440A]">
                A VOLUNTARY INITIATIVE
              </p>

              <p className="mt-2 text-xs leading-relaxed text-black/55 sm:text-sm">
                Supporting INVIANTS is completely voluntary.
                Every contribution is your personal choice.
                There is no obligation or expectation to contribute.
              </p>

            </div>

            {/* Our Belief */}
            <div className="mt-7 border-t border-black/20 pt-5">

              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-black/40">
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

          {/* Right Section - Donation Component */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="flex min-w-0 justify-center lg:justify-end"
          >
            <div className="w-full max-w-md">

              <DonateAmount onDonate={handleDonate} />

              {/* Voluntary Notice */}
              <p className="mt-4 text-center text-[10px] font-semibold uppercase tracking-[0.13em] text-black/40">
                100% VOLUNTARY SUPPORT · NO OBLIGATION
              </p>

            </div>
          </motion.div>

        </section>

        {/* Bottom Strip */}
        <footer className="relative flex items-center justify-between border-t border-black/20 pt-4">

          <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-black/45 sm:text-[10px]">
            THINK · LEARN · BUILD · CONNECT
          </span>

          <span className="text-[10px] font-bold uppercase tracking-wider">
            INVIANTS © 2026
          </span>

        </footer>

      </div>

    </main>
  );
}