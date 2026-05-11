"use client";

import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

export default function FinalReveal() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(contentRef, { once: true, margin: "-15%" });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [1.15, 1]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.5], [0.3, 0.65]);

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative h-[250vh]"
    >
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* Background Image */}
        <motion.div className="absolute inset-0" style={{ scale: imageScale }}>
          <Image
            src="/villa/penthouse-reveal.png"
            alt="Penthouse panoramic view at night"
            fill
            quality={90}
            className="object-cover"
            sizes="100vw"
          />
        </motion.div>

        {/* Overlay */}
        <motion.div
          className="absolute inset-0"
          style={{ opacity: overlayOpacity }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/70 to-[#050505]/30" />
        </motion.div>

        {/* Vignette */}
        <div className="absolute inset-0 shadow-[inset_0_0_200px_rgba(0,0,0,0.4)]" />

        {/* Content */}
        <div
          ref={contentRef}
          className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex items-center gap-4 mb-8"
          >
            <div className="w-10 h-[1px] bg-[#c8a55c]/40" />
            <span className="text-editorial-sub text-[#c8a55c]/80">
              The Final Reveal
            </span>
            <div className="w-10 h-[1px] bg-[#c8a55c]/40" />
          </motion.div>

          {/* Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 60 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="text-editorial text-[clamp(2.5rem,8vw,6.5rem)] font-extralight leading-[0.95] mb-4"
          >
            <span className="text-shimmer">Luxury</span>
            <br />
            <span className="text-[#f5f0eb]">without limits.</span>
          </motion.h2>

          {/* Subcopy */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-[#f5f0eb]/50 font-extralight text-[clamp(0.85rem,1.2vw,1.05rem)] max-w-lg mb-12 leading-relaxed"
          >
            A residence designed for those who expect more.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row items-center gap-4"
          >
            <a
              href="#"
              id="cta-schedule-tour"
              className="cta-button group px-10 py-4 bg-[#c8a55c] text-[#050505] text-[11px] font-medium tracking-[0.25em] uppercase transition-all duration-500 hover:bg-[#dfc992]"
            >
              Schedule a Private Tour
            </a>
            <a
              href="#gallery"
              id="cta-view-gallery"
              className="cta-button px-10 py-4 border border-[#f5f0eb]/20 text-[11px] font-light tracking-[0.25em] uppercase text-[#f5f0eb]/70 hover:border-[#c8a55c]/40 hover:text-[#c8a55c] transition-all duration-500"
            >
              View Full Gallery
            </a>
          </motion.div>

          {/* Bottom Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 1, delay: 1.2 }}
            className="absolute bottom-12 flex items-center gap-12"
          >
            {[
              { value: "$48M", label: "Listing Price" },
              { value: "2024", label: "Year Built" },
              { value: "3.2 Acres", label: "Estate Size" },
            ].map((stat, i) => (
              <div key={stat.label} className="text-center">
                <div className="text-lg font-extralight text-[#c8a55c]/80 mb-1">
                  {stat.value}
                </div>
                <div className="text-[9px] font-light tracking-[0.15em] uppercase text-[#f5f0eb]/30">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
