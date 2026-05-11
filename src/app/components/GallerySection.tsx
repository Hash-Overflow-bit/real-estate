"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import Image from "next/image";

const galleryImages = [
  { src: "/villa/hero-exterior.png", alt: "Villa Exterior", label: "Grand Exterior" },
  { src: "/villa/grand-entry.png", alt: "Grand Entry", label: "Entry Lobby" },
  { src: "/villa/interior-living.png", alt: "Living Space", label: "Living Space" },
  { src: "/villa/master-bedroom.png", alt: "Master Suite", label: "Master Suite" },
  { src: "/villa/luxury-bathroom.png", alt: "Luxury Spa", label: "Private Spa" },
  { src: "/villa/pool-outdoor.png", alt: "Infinity Pool", label: "Infinity Pool" },
];

export default function GallerySection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [activeImage, setActiveImage] = useState<number | null>(null);

  return (
    <section ref={sectionRef} id="gallery" className="relative py-[15vh] overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] ambient-glow bg-[#c8a55c]/5" />

      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-12 h-[1px] bg-gradient-to-r from-transparent to-[#c8a55c]/40" />
            <span className="text-editorial-sub text-[#c8a55c]/80">Gallery</span>
            <div className="w-12 h-[1px] bg-gradient-to-l from-transparent to-[#c8a55c]/40" />
          </div>
          <h2 className="text-editorial text-[clamp(2rem,5vw,4rem)] font-extralight mb-4">
            A Visual Journey
          </h2>
          <p className="text-[#f5f0eb]/40 font-extralight max-w-lg mx-auto text-sm leading-relaxed">
            Every frame tells a story of meticulous craftsmanship and architectural brilliance.
          </p>
        </motion.div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {galleryImages.map((img, i) => (
            <motion.div
              key={img.src}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.15 * i, ease: [0.16, 1, 0.3, 1] }}
              className={`relative group cursor-pointer overflow-hidden rounded-sm ${
                i === 0 || i === 5 ? "md:col-span-2 lg:col-span-1" : ""
              } ${i === 0 ? "lg:row-span-2" : ""}`}
              style={{
                aspectRatio: i === 0 ? "3/4" : "16/10",
              }}
              onMouseEnter={() => setActiveImage(i)}
              onMouseLeave={() => setActiveImage(null)}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                quality={85}
                className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/80 via-[#050505]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Corner Accents on Hover */}
              <div className="absolute top-3 left-3 w-6 h-6 border-l border-t border-[#c8a55c]/0 group-hover:border-[#c8a55c]/40 transition-all duration-500" />
              <div className="absolute bottom-3 right-3 w-6 h-6 border-r border-b border-[#c8a55c]/0 group-hover:border-[#c8a55c]/40 transition-all duration-500" />

              {/* Label */}
              <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-4 h-[1px] bg-[#c8a55c]/60" />
                  <span className="text-[9px] font-light tracking-[0.2em] uppercase text-[#c8a55c]/80">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <span className="text-sm font-light text-[#f5f0eb]/90">
                  {img.label}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
