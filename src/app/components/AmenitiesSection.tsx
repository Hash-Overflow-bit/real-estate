"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const amenities = [
  {
    icon: "◇",
    title: "Infinity Pool & Spa",
    description: "Heated infinity-edge pool with panoramic skyline views and integrated spa.",
  },
  {
    icon: "◆",
    title: "Private Cinema",
    description: "16-seat Dolby Atmos home theater with acoustic isolation and 4K laser projection.",
  },
  {
    icon: "◇",
    title: "Wine Cellar",
    description: "Temperature-controlled wine vault with capacity for 2,000 bottles and tasting room.",
  },
  {
    icon: "◆",
    title: "Smart Home AI",
    description: "Full Crestron automation — lighting, climate, security, and entertainment unified.",
  },
  {
    icon: "◇",
    title: "Fitness Center",
    description: "Professional-grade gym, yoga studio, and recovery room with sauna and cold plunge.",
  },
  {
    icon: "◆",
    title: "Concierge Garage",
    description: "Climate-controlled 8-car gallery with turntable and EV charging stations.",
  },
  {
    icon: "◇",
    title: "Rooftop Terrace",
    description: "360° panoramic viewing deck with fire pit, outdoor kitchen, and lounge seating.",
  },
  {
    icon: "◆",
    title: "Security Suite",
    description: "Biometric access, 24/7 surveillance, panic rooms, and perimeter detection systems.",
  },
];

export default function AmenitiesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section ref={sectionRef} id="amenities" className="relative py-[15vh]">
      {/* Ambient Glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] ambient-glow bg-[#1a2332]/10" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] ambient-glow bg-[#c8a55c]/5" />

      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-20"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-12 h-[1px] bg-gradient-to-r from-transparent to-[#c8a55c]/40" />
            <span className="text-editorial-sub text-[#c8a55c]/80">
              World-Class Amenities
            </span>
            <div className="w-12 h-[1px] bg-gradient-to-l from-transparent to-[#c8a55c]/40" />
          </div>
          <h2 className="text-editorial text-[clamp(2rem,5vw,4rem)] font-extralight mb-4">
            Everything You Desire
          </h2>
          <p className="text-[#f5f0eb]/40 font-extralight max-w-lg mx-auto text-sm leading-relaxed">
            A curated collection of amenities that redefine the meaning of luxury living.
          </p>
        </motion.div>

        {/* Amenities Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#c8a55c]/[0.06] rounded-sm overflow-hidden">
          {amenities.map((amenity, i) => (
            <motion.div
              key={amenity.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.7,
                delay: 0.1 * i,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group relative bg-[#050505] p-8 hover:bg-[#0a0a0c] transition-all duration-700 cursor-default"
            >
              {/* Hover Border Glow */}
              <div className="absolute inset-0 border border-transparent group-hover:border-[#c8a55c]/10 transition-colors duration-500" />

              {/* Icon */}
              <div className="text-[#c8a55c]/40 text-lg mb-5 group-hover:text-[#c8a55c]/70 transition-colors duration-500">
                {amenity.icon}
              </div>

              {/* Title */}
              <h3 className="text-sm font-light tracking-wide text-[#f5f0eb]/80 mb-3 group-hover:text-[#f5f0eb] transition-colors duration-500">
                {amenity.title}
              </h3>

              {/* Description */}
              <p className="text-[11px] font-extralight leading-relaxed text-[#f5f0eb]/30 group-hover:text-[#f5f0eb]/50 transition-colors duration-500">
                {amenity.description}
              </p>

              {/* Bottom Accent Line */}
              <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-[#c8a55c]/0 group-hover:bg-[#c8a55c]/20 transition-colors duration-700" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
