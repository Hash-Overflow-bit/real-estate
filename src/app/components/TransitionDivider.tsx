"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface TransitionDividerProps {
  quote?: string;
  author?: string;
}

export default function TransitionDivider({
  quote,
  author,
}: TransitionDividerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div ref={ref} className="relative py-[10vh] overflow-hidden">
      {/* Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] ambient-glow bg-[#c8a55c]/5" />

      <div className="max-w-[1000px] mx-auto px-6 text-center">
        {/* Diamond Accent */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="flex items-center justify-center gap-4 mb-8"
        >
          <div className="w-16 h-[1px] bg-gradient-to-r from-transparent to-[#c8a55c]/30" />
          <div className="w-2 h-2 rotate-45 border border-[#c8a55c]/30" />
          <div className="w-16 h-[1px] bg-gradient-to-l from-transparent to-[#c8a55c]/30" />
        </motion.div>

        {/* Quote */}
        {quote && (
          <motion.blockquote
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-[clamp(1rem,2.5vw,1.6rem)] font-extralight italic text-[#f5f0eb]/40 leading-relaxed mb-4"
          >
            &ldquo;{quote}&rdquo;
          </motion.blockquote>
        )}

        {/* Author */}
        {author && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-[10px] font-light tracking-[0.25em] uppercase text-[#c8a55c]/50"
          >
            — {author}
          </motion.span>
        )}
      </div>
    </div>
  );
}
