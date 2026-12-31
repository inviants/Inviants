import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import BenefitCards from "./BenefitCards";

const tiers = [
  {
    no: "01",
    name: "Community Partner",
    desc: "Be a part of the community building tomorrow.",
    benefits: [
      "Logo on website",
      "Social media recognition",
      "Event acknowledgment",
      "Community association",
    ],
  },
  {
    no: "02",
    name: "Growth Partner",
    desc: "Build meaningful connections with emerging talent.",
    featured: true,
    benefits: [
      "Everything in Community",
      "Featured brand placement",
      "Dedicated social media post",
      "Event branding opportunities",
      "Direct student engagement",
    ],
  },
  {
    no: "03",
    name: "Title Partner",
    desc: "Become a driving force behind our vision.",
    benefits: [
      "Everything in Growth",
      "Premium brand visibility",
      "Exclusive event association",
      "Dedicated brand promotion",
      "Talent networking opportunities",
      "Strategic collaboration",
    ],
  },
];

const SectionLabel = ({ number, children }) => (
  <div className="flex items-center gap-3 text-[9px] font-medium tracking-[2px] text-gray-400 sm:gap-4 sm:text-[10px] sm:tracking-[3px]">
    <span className="text-[#F0440A]">{number}</span>
    {children}
  </div>
);

const desktopCardVariants = {
  hidden: {
    opacity: 0,
    x: 70,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function Sponsor() {
  return (
    <main className="min-h-screen w-full bg-[#101111] font-sans text-[#F1EFE5] selection:bg-[#F0440A] selection:text-white">

      {/* HERO / TITLE */}
      <div className="relative overflow-hidden border-y border-white/10 py-10 sm:py-12 md:py-14">

        {/* Background Grid */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.045]"
          style={{
            backgroundImage:
              "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
            backgroundSize: "45px 45px",
          }}
        />

        {/* Decorative Square */}
        <div className="absolute left-5 top-6 h-2 w-2 bg-[#F0440A] sm:left-8 sm:top-10 sm:h-3 sm:w-3" />

        <div className="relative flex flex-col gap-7 px-5 sm:px-8 md:flex-row md:items-center md:justify-between md:px-10">

          <h1 className="ml-2 whitespace-nowrap text-[clamp(2.2rem,8vw,5.625rem)] font-medium leading-none tracking-[-1.5px] sm:ml-5 md:ml-0 md:tracking-[0.02em]">
            Our Sponsors<span className="text-[#F0440A]">.</span>
          </h1>

          <Link
            to="/contact"
            className="group flex w-fit items-center gap-3 border border-white/20 px-5 py-3 text-[10px] font-medium uppercase tracking-[1.5px] text-[#F1EFE5] transition-all duration-300 hover:border-[#F0440A] hover:text-[#F0440A] sm:px-6 sm:py-3 sm:text-xs"
          >
            Sponsor Us
            <span className="text-base transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
              ↗
            </span>
          </Link>

        </div>
      </div>

      {/* INTRO / BENEFITS */}
      <section
        id="benefits"
        className="border-t border-white/10 px-5 py-16 sm:px-8 sm:py-20 md:px-16 md:py-24 lg:px-24"
      >
        <div className="mx-auto max-w-7xl">

          <SectionLabel number="01">
            WHY PARTNER WITH US
          </SectionLabel>

          <div className="mt-8 flex flex-col justify-between gap-6 sm:mt-12 sm:gap-8 lg:flex-row lg:items-end">

            <h2 className="text-4xl font-bold leading-[1.12] tracking-[-1.8px] sm:text-5xl sm:tracking-[-2px] md:text-6xl md:tracking-[-3px]">
              More than visibility.
              <br />
              <span className="text-[#F0440A]">
                It's an opportunity.
              </span>
            </h2>

            <p className="max-w-md text-xs leading-7 text-gray-400 sm:text-sm sm:leading-8">
              INVIANTS is not just a technology club. It's a growing
              ecosystem of curious minds, creative thinkers and future
              professionals. Your support helps us create opportunities
              beyond the classroom.
            </p>
          </div>

          <div className="mt-10 sm:mt-16">
            <BenefitCards />
          </div>

        </div>
      </section>

      {/* PARTNERSHIP LEVELS */}
      <section
        id="partners"
        className="relative border-t border-white/10 bg-[#151616] px-5 py-16 sm:px-8 sm:py-20 md:px-16 md:py-24 lg:px-24"
      >
        <div className="mx-auto max-w-7xl">

          <SectionLabel number="02">
            PARTNERSHIP LEVELS
          </SectionLabel>

          <div className="mt-8 flex flex-col justify-between gap-6 sm:mt-12 sm:gap-8 lg:flex-row lg:items-end">

            <h2 className="text-4xl font-bold leading-[1.12] tracking-[-1.8px] sm:text-5xl sm:tracking-[-2px] md:text-6xl md:tracking-[-3px]">
              Choose your
              <br />
              <span className="text-[#F0440A]">impact.</span>
            </h2>

            <p className="max-w-sm text-xs leading-7 text-gray-400 sm:text-sm sm:leading-8">
              Different ways to support innovation and connect
              with the next generation of technology leaders.
            </p>
          </div>

          {/* MOBILE: STICKY SCROLL CARDS */}
          <div className="mt-10 md:hidden">

            {tiers.map((tier, index) => (
              <div
                key={tier.no}
                className="sticky"
                style={{
                  top: `${85 + index * 12}px`,
                  zIndex: index + 1,
                  height: "min(620px, calc(100svh - 110px))",
                  marginBottom: index === tiers.length - 1 ? "0" : "35px",
                }}
              >

                <motion.article
                  initial={{
                    opacity: 0,
                    x: 100,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                  }}
                  viewport={{
                    once: true,
                    amount: 0.2,
                  }}
                  transition={{
                    duration: 0.7,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`flex h-full flex-col overflow-y-auto border p-5 shadow-2xl sm:p-7 ${
                    tier.featured
                      ? "border-[#F0440A] bg-[#1D1A18]"
                      : "border-white/15 bg-[#191A1A]"
                  }`}
                >

                  {/* Header */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[9px] font-medium tracking-[2px] text-gray-500">
                      PARTNERSHIP / {tier.no}
                    </span>

                    {tier.featured && (
                      <span className="shrink-0 bg-[#F0440A] px-2.5 py-1.5 text-[8px] font-medium tracking-widest text-white">
                        FEATURED
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className="mt-9 break-words text-2xl font-medium tracking-tight">
                    {tier.name}
                  </h3>

                  <p className="mt-3 text-xs leading-6 text-gray-400">
                    {tier.desc}
                  </p>

                  <div className="my-6 h-px shrink-0 bg-white/15" />

                  <span className="text-[9px] font-medium tracking-[2px] text-gray-500">
                    WHAT'S INCLUDED
                  </span>

                  {/* Benefits */}
                  <ul className="mt-6 space-y-4">
                    {tier.benefits.map((benefit) => (
                      <li
                        key={benefit}
                        className="flex items-start gap-3 text-xs leading-5 text-gray-300"
                      >
                        <span className="mt-0.5 shrink-0 text-[#F0440A]">
                          ↗
                        </span>
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <Link
                    to="/contact"
                    className={`mt-auto flex shrink-0 items-center justify-between gap-3 border px-4 py-4 text-[9px] font-medium tracking-[1.5px] ${
                      tier.featured
                        ? "border-[#F0440A] bg-[#F0440A] text-white"
                        : "border-white/20 text-white"
                    }`}
                  >
                    <span>DISCUSS PARTNERSHIP</span>
                    <span className="text-base">↗</span>
                  </Link>

                </motion.article>
              </div>
            ))}

          </div>

          {/* DESKTOP: THREE COLUMN GRID */}
          <motion.div
            className="mt-10 hidden grid-cols-2 gap-5 sm:mt-16 md:grid lg:grid-cols-3"
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.15,
            }}
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.18,
                },
              },
            }}
          >

            {tiers.map((tier) => (
              <motion.article
                key={tier.no}
                variants={desktopCardVariants}
                className={`group flex min-w-0 flex-col border p-7 transition duration-300 lg:min-h-[510px] lg:hover:-translate-y-2 ${
                  tier.featured
                    ? "border-[#F0440A] bg-[#1D1A18]"
                    : "border-white/15 bg-[#191A1A] hover:border-[#F0440A]"
                }`}
              >

                {/* Header */}
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[9px] font-medium tracking-[2px] text-gray-500">
                    PARTNERSHIP / {tier.no}
                  </span>

                  {tier.featured && (
                    <span className="shrink-0 bg-[#F0440A] px-2.5 py-1.5 text-[8px] font-medium tracking-widest text-white">
                      FEATURED
                    </span>
                  )}
                </div>

                {/* Title */}
                <h3 className="mt-12 break-words text-2xl font-medium tracking-tight">
                  {tier.name}
                </h3>

                <p className="mt-3 min-h-12 text-xs leading-6 text-gray-400">
                  {tier.desc}
                </p>

                <div className="my-7 h-px bg-white/15" />

                <span className="text-[9px] font-medium tracking-[2px] text-gray-500">
                  WHAT'S INCLUDED
                </span>

                {/* Benefits */}
                <ul className="mt-7 space-y-5">
                  {tier.benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-3 text-xs leading-5 text-gray-300"
                    >
                      <span className="mt-0.5 shrink-0 text-[#F0440A]">
                        ↗
                      </span>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Link
                  to="/contact"
                  className={`mt-9 flex items-center justify-between gap-3 border px-4 py-4 text-[9px] font-medium tracking-[1.5px] transition sm:mt-auto ${
                    tier.featured
                      ? "border-[#F0440A] bg-[#F0440A] text-white hover:bg-orange-600"
                      : "border-white/20 hover:border-[#F0440A] hover:bg-[#F0440A]"
                  }`}
                >
                  <span>DISCUSS PARTNERSHIP</span>
                  <span className="shrink-0 text-base">↗</span>
                </Link>

              </motion.article>
            ))}

          </motion.div>

        </div>
      </section>

    </main>
  );
}