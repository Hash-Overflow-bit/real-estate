"use client";

import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

interface CinematicSectionProps {
  id: string;
  image: string;
  imageAlt: string;
  badge: string;
  headline: string;
  headlineAccent?: string;
  subcopy: string;
  stats?: { value: string; label: string }[];
  features?: string[];
  reverse?: boolean;
  overlayGradient?: string;
  accentColor?: string;
}

export default function CinematicSection({
  id,
  image,
  imageAlt,
  badge,
  headline,
  headlineAccent,
  subcopy,
  stats,
  features,
  reverse = false,
  overlayGradient,
  accentColor = "#c8a55c",
}: CinematicSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(contentRef, { once: true, margin: "-100px" });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.15, 1, 1.05]);
  const contentY = useTransform(scrollYProgress, [0, 0.5], [60, 0]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0.3]);

  return (
    <section
      ref={sectionRef}
      id={id}
      className="relative min-h-screen py-[15vh] overflow-hidden"
    >
      {/* Ambient Background Glow */}
      <div
        className="absolute w-[600px] h-[600px] ambient-glow"
        style={{
          background: accentColor,
          top: "20%",
          left: reverse ? "auto" : "-10%",
          right: reverse ? "-10%" : "auto",
          opacity: 0.06,
        }}
      />

      <div
        className={`max-w-[1400px] mx-auto px-6 md:px-10 flex flex-col ${
          reverse ? "lg:flex-row-reverse" : "lg:flex-row"
        } items-center gap-12 lg:gap-20`}
      >
        {/* Image Side */}
        <motion.div
          className="w-full lg:w-[55%] relative"
          style={{ y: imageY }}
        >
          <div className="relative aspect-[4/3] lg:aspect-[16/10] overflow-hidden rounded-sm">
            <motion.div
              className="absolute inset-0"
              style={{ scale: imageScale }}
            >
              <Image
                src={image}
                alt={imageAlt}
                fill
                quality={90}
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 55vw"
              />
            </motion.div>

            {/* Image Overlay */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  overlayGradient ||
                  `linear-gradient(135deg, rgba(5,5,5,0.3) 0%, transparent 50%, rgba(5,5,5,0.2) 100%)`,
              }}
            />

            {/* Corner Accents */}
            <div
              className="absolute top-4 left-4 w-8 h-8 border-l border-t"
              style={{ borderColor: `${accentColor}33` }}
            />
            <div
              className="absolute bottom-4 right-4 w-8 h-8 border-r border-b"
              style={{ borderColor: `${accentColor}33` }}
            />
          </div>

          {/* Image Caption Line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 1.2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="h-[1px] mt-4 origin-left"
            style={{
              background: `linear-gradient(90deg, ${accentColor}50, transparent)`,
            }}
          />
        </motion.div>

        {/* Content Side */}
        <motion.div
          ref={contentRef}
          className="w-full lg:w-[45%]"
          style={{ y: contentY, opacity: contentOpacity }}
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex items-center gap-3 mb-8"
          >
            <div
              className="w-6 h-[1px]"
              style={{ background: accentColor }}
            />
            <span
              className="text-editorial-sub"
              style={{ color: `${accentColor}cc` }}
            >
              {badge}
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="text-editorial text-[clamp(2rem,5vw,4rem)] font-extralight mb-6"
          >
            {headline}
            {headlineAccent && (
              <>
                <br />
                <span style={{ color: accentColor }}>{headlineAccent}</span>
              </>
            )}
          </motion.h2>

          {/* Subcopy */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-[#f5f0eb]/50 font-extralight text-[clamp(0.85rem,1.2vw,1.05rem)] leading-relaxed max-w-lg mb-10"
          >
            {subcopy}
          </motion.p>

          {/* Stats */}
          {stats && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="grid grid-cols-2 sm:grid-cols-3 gap-6 mb-10"
            >
              {stats.map((stat, i) => (
                <div key={stat.label} className="stat-card p-5 rounded-sm">
                  <div
                    className="text-2xl font-extralight mb-1"
                    style={{ color: accentColor }}
                  >
                    {stat.value}
                  </div>
                  <div className="text-[10px] font-light tracking-[0.15em] uppercase text-[#f5f0eb]/35">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {/* Features */}
          {features && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="space-y-3"
            >
              {features.map((feature, i) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, x: -15 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -15 }}
                  transition={{ duration: 0.5, delay: 0.9 + i * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div
                    className="w-1.5 h-1.5 rotate-45 flex-shrink-0"
                    style={{ background: accentColor }}
                  />
                  <span className="text-[#f5f0eb]/45 font-extralight text-sm">
                    {feature}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
