"use client";

import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

const navLinks = [
  { label: "Overview", href: "#overview" },
  { label: "Architecture", href: "#architecture" },
  { label: "Interiors", href: "#interiors" },
  { label: "Amenities", href: "#amenities" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  const navBg = useTransform(
    scrollY,
    [0, 100],
    ["rgba(5, 5, 5, 0)", "rgba(10, 10, 12, 0.75)"]
  );

  const navBorder = useTransform(
    scrollY,
    [0, 100],
    ["rgba(200, 165, 92, 0)", "rgba(200, 165, 92, 0.08)"]
  );

  const navBlur = useTransform(scrollY, [0, 100], [0, 20]);
  const backdropFilterValue = useTransform(navBlur, (v) => `blur(${v}px) saturate(180%)`);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
    setMobileMenuOpen(false);
  };

  return (
    <>
      <motion.nav
        id="main-navigation"
        style={{
          backgroundColor: navBg,
          borderBottomColor: navBorder,
          backdropFilter: backdropFilterValue,
          WebkitBackdropFilter: backdropFilterValue,
        }}
        className="fixed top-0 left-0 right-0 z-50 border-b border-transparent"
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 flex items-center justify-between h-[72px]">
          {/* Logo */}
          <motion.a
            href="#"
            id="nav-logo"
            className="flex items-center gap-3 group"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="w-8 h-8 border border-[#c8a55c]/40 flex items-center justify-center rotate-45 group-hover:border-[#c8a55c]/80 transition-colors duration-500">
              <div className="w-2 h-2 bg-[#c8a55c] rotate-[-45deg]" />
            </div>
            <span className="text-[13px] font-light tracking-[0.3em] uppercase text-[#f5f0eb]/90">
              Maison Noir
            </span>
          </motion.a>

          {/* Center Links */}
          <motion.div
            className="hidden lg:flex items-center gap-8"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            {navLinks.map((link, i) => (
              <a
                key={link.label}
                href={link.href}
                id={`nav-link-${link.label.toLowerCase()}`}
                onClick={(e) => handleNavClick(e, link.href)}
                className="nav-link text-[11px] font-light tracking-[0.2em] uppercase py-2"
                style={{ transitionDelay: `${i * 50}ms` }}
              >
                {link.label}
              </a>
            ))}
          </motion.div>

          {/* CTA + Mobile Menu */}
          <motion.div
            className="flex items-center gap-4"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <a
              href="#contact"
              id="nav-cta-schedule"
              onClick={(e) => handleNavClick(e, "#contact")}
              className="hidden sm:block cta-button px-5 py-2.5 border border-[#c8a55c]/30 text-[10px] font-light tracking-[0.25em] uppercase text-[#c8a55c] hover:bg-[#c8a55c]/10 transition-all duration-500 rounded-none"
            >
              Schedule a Visit
            </a>

            {/* Mobile Menu Button */}
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden flex flex-col gap-1.5 p-2 group"
              aria-label="Toggle menu"
            >
              <motion.span
                animate={mobileMenuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                className="block w-5 h-[1px] bg-[#f5f0eb]/60 group-hover:bg-[#c8a55c] transition-colors"
              />
              <motion.span
                animate={mobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                className="block w-5 h-[1px] bg-[#f5f0eb]/60 group-hover:bg-[#c8a55c] transition-colors"
              />
              <motion.span
                animate={mobileMenuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                className="block w-5 h-[1px] bg-[#f5f0eb]/60 group-hover:bg-[#c8a55c] transition-colors"
              />
            </button>
          </motion.div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-menu-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-40 glass-strong flex flex-col items-center justify-center gap-8 lg:hidden"
          >
            {navLinks.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="text-[14px] font-light tracking-[0.3em] uppercase text-[#f5f0eb]/70 hover:text-[#c8a55c] transition-colors"
              >
                {link.label}
              </motion.a>
            ))}
            <motion.a
              href="#contact"
              onClick={(e) => handleNavClick(e, "#contact")}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, delay: 0.5 }}
              className="mt-4 cta-button px-8 py-3 border border-[#c8a55c]/40 text-[11px] font-light tracking-[0.25em] uppercase text-[#c8a55c]"
            >
              Schedule a Visit
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
