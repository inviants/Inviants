import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { label: "About", to: "/#about" },
  { label: "What We Do", to: "/#what-we-do" },
  { label: "Events", to: "/events" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const location = useLocation();

  const closeMenu = () => setMenuOpen(false);

  // Smooth scroll handler
  const scrollToSection = (id) => {
    const element = document.getElementById(id);

    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  // Handle navigation and hash scrolling
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.substring(1);

      const timer = setTimeout(() => {
        scrollToSection(id);
      }, 200);

      return () => clearTimeout(timer);
    }

    // Scroll to top when navigating to homepage
    if (location.pathname === "/" && !location.hash) {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  }, [location.pathname, location.hash]);

  // Handle clicking the same section link again
  const handleSectionClick = (to) => {
    closeMenu();

    const id = to.split("#")[1];

    if (
      id &&
      location.pathname === "/" &&
      location.hash === `#${id}`
    ) {
      setTimeout(() => {
        scrollToSection(id);
      }, 50);
    }
  };

  return (
    <header
      id="top"
      className="relative z-50 text-[#191919] bg-[#FAF9F6]/75 backdrop-blur-xl backdrop-saturate-150 border-b border-white/40 shadow-[0_4px_30px_rgba(0,0,0,0.04)]"
    >
      <nav
        aria-label="Main navigation"
        className="w-full px-1 sm:px-3 lg:px-8"
      >
        <div className="flex min-h-[64px] items-center justify-between gap-5">

          {/* Brand Logo */}
          <Link
            to="/"
            onClick={closeMenu}
            aria-label="Inviants home"
            className="group ml-3 flex shrink-0 items-center gap-3 sm:ml-5 lg:ml-8"
          >
            <img
              src="/inviants.svg"
              alt="Inviants Logo"
              className="h-12 w-50 shrink-0 object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-8 lg:flex xl:gap-10">
            {links.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                onClick={() => handleSectionClick(link.to)}
                className="group relative py-3 text-[13px] font-medium text-black/60 transition-colors duration-200 hover:text-[#191919]"
              >
                {link.label}

                <span className="absolute bottom-1 left-0 h-[2px] w-0 bg-[#F0440A] transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </div>

          {/* Desktop CTA Buttons */}
          <div className="mr-14 hidden items-center gap-3 lg:flex">

            {/* Make an Impact */}
            <Link
  to="/make_an_impact"
  className="inline-flex items-center rounded-sm bg-[#F0440A]/10 px-4 py-2.5 text-[14px] font-medium tracking-wide text-[#F0440A] transition-all duration-300 hover:bg-[#F0440A] hover:text-white"
>
  Make an Impact
</Link>
            {/* Join INVIANTS */}
            <Link
              to="/join"
              className="group inline-flex items-center gap-4 bg-[#191919] px-5 py-3.5 text-[11px] font-bold uppercase tracking-[0.1em] text-white transition-colors duration-300 hover:bg-[#F0440A]"
            >
              Join INVIANTS

              <span className="text-base transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                ↗
              </span>
            </Link>

          </div>

          {/* Tablet CTA */}
          <div className="ml-auto hidden items-center gap-2 sm:flex lg:hidden">

            <Link
              to="/make_an_impact"
              className="inline-flex items-center gap-2 border border-[#F0440A] px-3 py-3 text-[10px] font-bold uppercase tracking-wider text-[#F0440A] transition-colors hover:bg-[#F0440A] hover:text-white"
            >
              Impact
              <span>↗</span>
            </Link>

            <Link
              to="/join"
              className="inline-flex items-center gap-2 bg-[#191919] px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#F0440A]"
            >
              Join
              <span>↗</span>
            </Link>

          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="flex h-10 w-10 shrink-0 flex-col items-center justify-center gap-[6px] border border-black/15 transition-colors hover:border-[#F0440A] lg:hidden"
          >
            <motion.span
              animate={
                menuOpen
                  ? { rotate: 45, y: 4, width: 20 }
                  : { rotate: 0, y: 0, width: 20 }
              }
              className="block h-[2px] bg-[#191919]"
            />

            <motion.span
              animate={
                menuOpen
                  ? { rotate: -45, y: -4, width: 20 }
                  : { rotate: 0, y: 0, width: 20 }
              }
              className="block h-[2px] bg-[#191919]"
            />
          </button>

        </div>

        {/* Mobile Navigation */}
        <AnimatePresence initial={false}>
          {menuOpen && (
            <motion.div
              id="mobile-navigation"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{
                duration: 0.25,
                ease: "easeInOut",
              }}
              className="overflow-hidden lg:hidden"
            >
              <div className="border-t border-black/10 pb-6 pt-3">

                {/* Mobile Menu Header */}
                <div className="mb-2 flex items-center justify-between py-3">
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-black/40">
                    Navigation
                  </span>

                  <span className="font-mono text-[10px] text-black/30">
                    MENU / 04
                  </span>
                </div>

                {/* Mobile Links */}
                {links.map((link, index) => (
                  <motion.div
                    key={link.label}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.2,
                      delay: index * 0.04,
                    }}
                  >
                    <Link
                      to={link.to}
                      onClick={() => handleSectionClick(link.to)}
                      className="group flex items-center justify-between border-b border-black/10 py-4 transition-colors hover:text-[#F0440A]"
                    >
                      <span className="flex items-center gap-4">
                        <span className="font-mono text-[10px] text-black/30">
                          0{index + 1}
                        </span>

                        <span className="text-sm font-medium">
                          {link.label}
                        </span>
                      </span>

                      <span className="text-base text-black/30 transition-all group-hover:translate-x-1 group-hover:text-[#F0440A]">
                        ↗
                      </span>
                    </Link>
                  </motion.div>
                ))}

                {/* Mobile Make an Impact Button */}
                <Link
                  to="/make_an_impact"
                  onClick={closeMenu}
                  className="mt-5 flex w-full items-center justify-between border border-[#F0440A] px-5 py-4 text-xs font-bold uppercase tracking-[0.12em] text-[#F0440A] transition-colors hover:bg-[#F0440A] hover:text-white"
                >
                  Make an Impact

                  <span className="text-lg">↗</span>
                </Link>

                {/* Mobile Join Button */}
                <Link
                  to="/join"
                  onClick={closeMenu}
                  className="mt-3 flex w-full items-center justify-between bg-[#191919] px-5 py-4 text-xs font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#F0440A]"
                >
                  Join the Community

                  <span className="text-lg">↗</span>
                </Link>

                {/* Footer Text */}
                <p className="mt-5 text-[10px] uppercase tracking-[0.16em] text-black/35">
                  Think · Learn · Build · Connect
                </p>

              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </nav>

      {/* Bottom Accent */}
      <div className="h-px bg-black/10">
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.8,
            ease: "easeOut",
          }}
          className="h-full w-full origin-left bg-[#F0440A]/70"
        />
      </div>

    </header>
  );
}