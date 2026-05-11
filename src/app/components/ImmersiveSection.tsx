"use client";

import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

interface ImmersiveSectionProps {
  id: string;
  image: string;
  imageAlt: string;
  badge: string;
  headline: string;
  headlineAccent?: string;
  subcopy: string;
  scrollHeight?: string;
  alignment?: "left" | "center" | "right";
}

export default function ImmersiveSection({
  id,
  image,
  imageAlt,
  badge,
  headline,
  headlineAccent,
  subcopy,
  scrollHeight = "250vh",
  alignment = "left",
}: ImmersiveSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(contentRef, { once: true, margin: "-20%" });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.2, 1, 1.1]);
  const imageY = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.3, 0.6, 1], [0.6, 0.4, 0.5, 0.9]);
  const textY = useTransform(scrollYProgress, [0.1, 0.4], [100, 0]);
  const textOpacity = useTransform(scrollYProgress, [0.1, 0.3, 0.7, 0.9], [0, 1, 1, 0]);

  const alignClasses = {
    left: "items-start text-left pl-6 md:pl-16 lg:pl-24 pr-6",
    center: "items-center text-center px-6",
    right: "items-end text-right pr-6 md:pr-16 lg:pr-24 pl-6",
  };

  return (
    <section
      ref={sectionRef}
      id={id}
      className="relative"
      style={{ height: scrollHeight }}
    >
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* Full-Screen Image */}
        <motion.div
          className="absolute inset-0"
          style={{ scale: imageScale, y: imageY }}
        >
          <Image
            src={image}
            alt={imageAlt}
            fill
            quality={90}
            className="object-cover"
            sizes="100vw"
          />
        </motion.div>

        {/* Cinematic Overlay */}
        <motion.div
          className="absolute inset-0"
          style={{
            opacity: overlayOpacity,
            background:
              alignment === "left"
                ? "linear-gradient(90deg, rgba(5,5,5,0.85) 0%, rgba(5,5,5,0.4) 50%, transparent 100%)"
                : alignment === "right"
                ? "linear-gradient(270deg, rgba(5,5,5,0.85) 0%, rgba(5,5,5,0.4) 50%, transparent 100%)"
                : "radial-gradient(ellipse at center, rgba(5,5,5,0.3) 0%, rgba(5,5,5,0.7) 100%)",
          }}
        />

        {/* Top/Bottom Vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/40 via-transparent to-[#050505]/60" />

        {/* Content */}
        <motion.div
          ref={contentRef}
          className={`relative z-10 h-full flex flex-col justify-center ${alignClasses[alignment]} max-w-[1400px] mx-auto`}
          style={{ y: textY, opacity: textOpacity }}
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex items-center gap-3 mb-8"
          >
            <div className="w-8 h-[1px] bg-[#c8a55c]/50" />
            <span className="text-editorial-sub text-[#c8a55c]/80">{badge}</span>
            <div className="w-8 h-[1px] bg-[#c8a55c]/50" />
          </motion.div>

          {/* Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="text-editorial text-[clamp(2.5rem,7vw,5.5rem)] font-extralight leading-[0.95] mb-6 max-w-3xl"
          >
            {headline}
            {headlineAccent && (
              <>
                <br />
                <span className="text-[#c8a55c]">{headlineAccent}</span>
              </>
            )}
          </motion.h2>

          {/* Subcopy */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-[#f5f0eb]/50 font-extralight text-[clamp(0.9rem,1.3vw,1.1rem)] leading-relaxed max-w-xl"
          >
            {subcopy}
          </motion.p>

          {/* Decorative Line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 1.5, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="w-24 h-[1px] mt-10 origin-left bg-gradient-to-r from-[#c8a55c]/40 to-transparent"
          />
        </motion.div>
      </div>
    </section>
  );
}
