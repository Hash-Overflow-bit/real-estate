"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

export default function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.3]);
  const imageY = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.4, 0.5, 0.8]);
  const textY = useTransform(scrollYProgress, [0, 0.5], [0, -80]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.4, 0.7], [1, 1, 0]);
  const subtitleY = useTransform(scrollYProgress, [0, 0.5], [0, -40]);

  return (
    <section
      ref={sectionRef}
      id="overview"
      className="relative h-[200vh]"
    >
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* Background Image */}
        <motion.div
          className="absolute inset-0"
          style={{ scale: imageScale, y: imageY }}
        >
          <Image
            src="/villa/hero-exterior.png"
            alt="MAISON NOIR luxury villa exterior at night"
            fill
            priority
            quality={95}
            className="object-cover"
            sizes="100vw"
          />
        </motion.div>

        {/* Cinematic Overlay */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-b from-[#050505]/60 via-transparent to-[#050505]"
          style={{ opacity: overlayOpacity }}
        />

        {/* Ambient Glow */}
        <div className="absolute top-[30%] left-[20%] w-[500px] h-[500px] ambient-glow bg-[#c8a55c]/10" />
        <div className="absolute bottom-[10%] right-[10%] w-[400px] h-[400px] ambient-glow bg-[#1a2332]/20" />

        {/* Vignette */}
        <div className="absolute inset-0 shadow-[inset_0_0_200px_rgba(0,0,0,0.5)]" />

        {/* Content */}
        <div className="relative z-10 h-full flex flex-col justify-end pb-[12vh] px-6 md:px-16 lg:px-24">
          {/* Top Badge */}
          <motion.div
            className="absolute top-[15vh] left-6 md:left-16 lg:left-24"
            style={{ y: textY, opacity: textOpacity }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.5 }}
              className="flex items-center gap-3"
            >
              <div className="w-8 h-[1px] bg-[#c8a55c]/50" />
              <span className="text-editorial-sub text-[#c8a55c]/80">
                Private Residence · Beverly Hills
              </span>
            </motion.div>
          </motion.div>

          {/* Main Headline */}
          <motion.div style={{ y: textY, opacity: textOpacity }}>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="mb-3"
            >
              <div className="w-12 luxury-divider mb-8" />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.4, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="text-editorial text-[clamp(3rem,10vw,8rem)] font-extralight leading-[0.9] mb-6"
            >
              <span className="text-shimmer">Beyond</span>
              <br />
              <span className="text-[#f5f0eb]">Luxury.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-[clamp(0.9rem,1.5vw,1.15rem)] font-extralight text-[#f5f0eb]/60 max-w-xl leading-relaxed mb-3"
            >
              A private architectural masterpiece designed for modern living.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-[clamp(0.75rem,1.1vw,0.9rem)] font-extralight text-[#f5f0eb]/35 max-w-lg leading-relaxed"
            >
              Crafted for elegance, engineered for timeless sophistication.
            </motion.p>
          </motion.div>

          {/* Bottom Stats */}
          <motion.div
            style={{ y: subtitleY, opacity: textOpacity }}
            className="mt-12 flex flex-wrap gap-8 md:gap-16"
          >
            {[
              { value: "32,000", label: "Sq Ft Living" },
              { value: "7", label: "Bedrooms" },
              { value: "360°", label: "Panoramic Views" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.4 + i * 0.15 }}
              >
                <div className="text-[clamp(1.5rem,3vw,2.5rem)] font-extralight text-[#c8a55c] mb-1">
                  {stat.value}
                </div>
                <div className="text-[10px] font-light tracking-[0.2em] uppercase text-[#f5f0eb]/40">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
          style={{ opacity: textOpacity }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2 }}
        >
          <span className="text-[9px] font-light tracking-[0.3em] uppercase text-[#f5f0eb]/30">
            Scroll to explore
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-[1px] h-8 bg-gradient-to-b from-[#c8a55c]/50 to-transparent"
          />
        </motion.div>
      </div>
    </section>
  );
}
