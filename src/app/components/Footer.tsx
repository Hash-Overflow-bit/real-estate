"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const footerLinks = [
  {
    title: "Property",
    links: ["Overview", "Architecture", "Interiors", "Amenities", "Floor Plans"],
  },
  {
    title: "Experience",
    links: ["Virtual Tour", "Gallery", "Neighborhood", "Lifestyle"],
  },
  {
    title: "Contact",
    links: ["Schedule Visit", "Inquire", "Agent Info", "Directions"],
  },
];

export default function Footer() {
  const footerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(footerRef, { once: true, margin: "-50px" });

  return (
    <footer ref={footerRef} className="relative bg-[#050505] border-t border-[#c8a55c]/[0.06]">
      {/* Main Footer */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
          {/* Brand Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="lg:col-span-2"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-7 h-7 border border-[#c8a55c]/30 flex items-center justify-center rotate-45">
                <div className="w-1.5 h-1.5 bg-[#c8a55c] rotate-[-45deg]" />
              </div>
              <span className="text-[12px] font-light tracking-[0.3em] uppercase text-[#f5f0eb]/80">
                Maison Noir
              </span>
            </div>
            <p className="text-[#f5f0eb]/30 font-extralight text-[13px] leading-relaxed max-w-xs mb-8">
              An ultra-luxury private residence redefining modern architectural living.
              Beverly Hills, California.
            </p>
            <div className="flex items-center gap-4">
              {["IG", "LI", "TW", "FB"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-8 h-8 border border-[#f5f0eb]/10 flex items-center justify-center text-[9px] font-light tracking-wider text-[#f5f0eb]/30 hover:border-[#c8a55c]/30 hover:text-[#c8a55c] transition-all duration-500"
                >
                  {social}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Link Columns */}
          {footerLinks.map((column, i) => (
            <motion.div
              key={column.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 * (i + 1) }}
            >
              <h4 className="text-[10px] font-light tracking-[0.25em] uppercase text-[#c8a55c]/60 mb-6">
                {column.title}
              </h4>
              <ul className="space-y-3">
                {column.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-[12px] font-extralight text-[#f5f0eb]/30 hover:text-[#f5f0eb]/70 transition-colors duration-300"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#c8a55c]/[0.04]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-[10px] font-extralight text-[#f5f0eb]/20 tracking-wider">
            © 2024 MAISON NOIR. All rights reserved.
          </span>
          <div className="flex items-center gap-6">
            <a href="#" className="text-[10px] font-extralight text-[#f5f0eb]/20 hover:text-[#f5f0eb]/40 transition-colors">
              Privacy
            </a>
            <a href="#" className="text-[10px] font-extralight text-[#f5f0eb]/20 hover:text-[#f5f0eb]/40 transition-colors">
              Terms
            </a>
            <a href="#" className="text-[10px] font-extralight text-[#f5f0eb]/20 hover:text-[#f5f0eb]/40 transition-colors">
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
