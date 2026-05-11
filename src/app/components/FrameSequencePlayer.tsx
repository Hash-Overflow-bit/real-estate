"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const TOTAL_FRAMES = 240;
const FRAME_PATH = "/frames/ezgif-frame-";
// More scroll height = more scroll per frame = smoother feel
const SCROLL_HEIGHT_PER_FRAME = 40;

// Text overlays that appear at different scroll ranges
const overlays = [
  {
    startFrame: 0,
    endFrame: 35,
    badge: "Private Residence · Beverly Hills",
    headline: "Beyond",
    headlineAccent: "Luxury.",
    subcopy: "A private architectural masterpiece designed for modern living.",
    subline: "Crafted for elegance, engineered for timeless sophistication.",
    position: "bottom-left" as const,
  },
  {
    startFrame: 36,
    endFrame: 75,
    badge: "Grand Entry · Chapter II",
    headline: "Architecture that",
    headlineAccent: "commands presence.",
    subcopy: "Every detail is sculpted with precision, balance, and timeless modern elegance.",
    position: "bottom-left" as const,
  },
  {
    startFrame: 76,
    endFrame: 130,
    badge: "Interior Design · Chapter III",
    headline: "Designed around",
    headlineAccent: "experience.",
    subcopy: "Open spaces, natural flow, and refined materials create a home that feels both intimate and grand.",
    position: "bottom-right" as const,
  },
  {
    startFrame: 131,
    endFrame: 170,
    badge: "Private Quarters · Chapter IV",
    headline: "Private spaces,",
    headlineAccent: "elevated comfort.",
    subcopy: "Every room is curated to deliver warmth, serenity, and uncompromising sophistication.",
    position: "bottom-left" as const,
  },
  {
    startFrame: 171,
    endFrame: 210,
    badge: "Outdoor Living · Chapter V",
    headline: "Resort living,",
    headlineAccent: "reimagined.",
    subcopy: "From sunrise reflections to midnight gatherings, every outdoor space is built to inspire.",
    position: "bottom-right" as const,
  },
  {
    startFrame: 211,
    endFrame: 240,
    badge: "The Final Reveal · Chapter VI",
    headline: "Luxury",
    headlineAccent: "without limits.",
    subcopy: "A residence designed for those who expect more.",
    position: "center" as const,
  },
];

function getFrameSrc(index: number): string {
  const num = String(Math.min(Math.max(index + 1, 1), TOTAL_FRAMES)).padStart(3, "0");
  return `${FRAME_PATH}${num}.jpg`;
}

export default function FrameSequencePlayer() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const displayedFrameRef = useRef(0);
  const targetFrameRef = useRef(0);
  const rafRef = useRef<number>(0);
  const dprRef = useRef(1);
  const [loadProgress, setLoadProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [currentFrame, setCurrentFrame] = useState(0);

  // ── Draw a single frame with HiDPI-quality cover-fit ──
  const drawFrame = (frameIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const images = imagesRef.current;
    const img = images[frameIndex];
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const dpr = dprRef.current;
    const displayW = canvas.width / dpr;
    const displayH = canvas.height / dpr;

    // High-quality image smoothing
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    // Cover-fit calculation (like CSS object-fit: cover)
    const canvasRatio = displayW / displayH;
    const imgRatio = img.naturalWidth / img.naturalHeight;

    let drawWidth: number, drawHeight: number, offsetX: number, offsetY: number;

    if (imgRatio > canvasRatio) {
      drawHeight = displayH;
      drawWidth = displayH * imgRatio;
      offsetX = (displayW - drawWidth) / 2;
      offsetY = 0;
    } else {
      drawWidth = displayW;
      drawHeight = displayW / imgRatio;
      offsetX = 0;
      offsetY = (displayH - drawHeight) / 2;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    // Scale context for HiDPI, then draw at logical coords
    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    ctx.restore();
  };

  // ── Set canvas size with devicePixelRatio for sharp rendering ──
  const setupCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2); // Cap at 2x for perf
    dprRef.current = dpr;

    const w = window.innerWidth;
    const h = window.innerHeight;

    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
  };

  // ── Preload all frames ──
  useEffect(() => {
    const images: HTMLImageElement[] = [];
    let loaded = 0;

    // Batch progress updates — avoid 240 setState calls
    let lastReportedProgress = 0;

    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image();
      img.decoding = "async";
      img.src = getFrameSrc(i);
      img.onload = () => {
        loaded++;
        const pct = Math.round((loaded / TOTAL_FRAMES) * 100);
        // Only update state every 2%
        if (pct - lastReportedProgress >= 2 || loaded === TOTAL_FRAMES) {
          lastReportedProgress = pct;
          setLoadProgress(pct);
        }
        if (loaded === TOTAL_FRAMES) {
          setIsLoaded(true);
        }
      };
      img.onerror = () => {
        loaded++;
        if (loaded === TOTAL_FRAMES) {
          setIsLoaded(true);
        }
      };
      images.push(img);
    }

    imagesRef.current = images;
  }, []);

  // ── Setup canvas + resize handler ──
  useEffect(() => {
    setupCanvas();

    const handleResize = () => {
      setupCanvas();
      drawFrame(displayedFrameRef.current);
    };

    window.addEventListener("resize", handleResize, { passive: true });
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // ── Draw first frame once loaded ──
  useEffect(() => {
    if (isLoaded) {
      setupCanvas();
      drawFrame(0);
    }
  }, [isLoaded]);

  // ── Continuous animation loop with lerp for buttery smoothness ──
  useEffect(() => {
    if (!isLoaded) return;

    let running = true;

    const animate = () => {
      if (!running) return;

      const target = targetFrameRef.current;
      const current = displayedFrameRef.current;

      // Lerp toward target: smoothing factor 0.15 gives cinematic easing
      // Higher = snappier, lower = smoother but laggier
      const lerped = current + (target - current) * 0.2;
      const newFrame = Math.round(lerped);

      if (newFrame !== Math.round(current) || Math.abs(target - current) > 0.5) {
        displayedFrameRef.current = lerped;
        const clampedFrame = Math.max(0, Math.min(newFrame, TOTAL_FRAMES - 1));
        drawFrame(clampedFrame);
        setCurrentFrame(clampedFrame);
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      running = false;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [isLoaded]);

  // ── Scroll listener: direct, no Framer Motion overhead ──
  useEffect(() => {
    if (!isLoaded) return;

    const handleScroll = () => {
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const sectionTop = -rect.top;
      const sectionHeight = section.offsetHeight - window.innerHeight;

      if (sectionHeight <= 0) return;

      const progress = Math.max(0, Math.min(1, sectionTop / sectionHeight));
      const frameIndex = Math.min(
        Math.floor(progress * TOTAL_FRAMES),
        TOTAL_FRAMES - 1
      );

      targetFrameRef.current = frameIndex;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // initial

    return () => window.removeEventListener("scroll", handleScroll);
  }, [isLoaded]);

  // ── Overlay helpers ──
  const activeOverlay = overlays.find(
    (o) => currentFrame >= o.startFrame && currentFrame <= o.endFrame
  );

  const getOverlayOpacity = (overlay: (typeof overlays)[0]) => {
    const range = overlay.endFrame - overlay.startFrame;
    const fadeIn = overlay.startFrame + range * 0.15;
    const fadeOut = overlay.endFrame - range * 0.15;

    if (currentFrame < overlay.startFrame) return 0;
    if (currentFrame > overlay.endFrame) return 0;
    if (currentFrame < fadeIn) {
      return (currentFrame - overlay.startFrame) / (fadeIn - overlay.startFrame);
    }
    if (currentFrame > fadeOut) {
      return (overlay.endFrame - currentFrame) / (overlay.endFrame - fadeOut);
    }
    return 1;
  };

  const positionClasses = {
    "bottom-left": "items-start justify-end text-left pb-[12vh] pl-6 md:pl-16 lg:pl-24 pr-6",
    "bottom-right": "items-end justify-end text-right pb-[12vh] pr-6 md:pr-16 lg:pr-24 pl-6",
    center: "items-center justify-center text-center px-6",
  };

  return (
    <section
      ref={sectionRef}
      id="overview"
      className="relative"
      style={{ height: `${TOTAL_FRAMES * SCROLL_HEIGHT_PER_FRAME}px` }}
    >
      {/* Sticky Container — GPU-accelerated */}
      <div
        className="sticky top-0 h-screen w-full overflow-hidden"
        style={{ willChange: "transform", contain: "layout style paint" }}
      >
        {/* Canvas — positioned with CSS, sized via JS for HiDPI */}
        <canvas
          ref={canvasRef}
          className="absolute top-0 left-0"
          style={{
            display: "block",
            willChange: "contents",
          }}
        />

        {/* Cinematic Overlays — thin vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/20 via-transparent to-[#050505]/40 pointer-events-none" />
        <div className="absolute inset-0 shadow-[inset_0_0_120px_rgba(0,0,0,0.25)] pointer-events-none" />

        {/* Loading Screen */}
        {!isLoaded && (
          <div className="absolute inset-0 z-30 bg-[#050505] flex flex-col items-center justify-center">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-8 h-8 border border-[#c8a55c]/40 flex items-center justify-center rotate-45">
                <div className="w-2 h-2 bg-[#c8a55c] rotate-[-45deg]" />
              </div>
              <span className="text-[13px] font-light tracking-[0.3em] uppercase text-[#f5f0eb]/90">
                Maison Noir
              </span>
            </div>

            <div className="w-48 h-[1px] bg-[#f5f0eb]/10 mb-4 overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-[#c8a55c] to-[#dfc992]"
                initial={{ width: "0%" }}
                animate={{ width: `${loadProgress}%` }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              />
            </div>

            <span className="text-[10px] font-light tracking-[0.25em] uppercase text-[#f5f0eb]/30">
              Loading Experience · {loadProgress}%
            </span>
          </div>
        )}

        {/* Text Overlays */}
        {isLoaded && activeOverlay && (
          <div
            className={`absolute inset-0 z-10 flex flex-col ${positionClasses[activeOverlay.position]} pointer-events-none`}
            style={{
              opacity: getOverlayOpacity(activeOverlay),
              transition: "opacity 0.3s ease-out",
            }}
          >
            {/* Ambient glow behind text for readability */}
            <div
              className="absolute"
              style={{
                width: "700px",
                height: "500px",
                bottom: activeOverlay.position === "center" ? "25%" : "0",
                left: activeOverlay.position === "bottom-left" ? "-10%" : activeOverlay.position === "center" ? "25%" : "auto",
                right: activeOverlay.position === "bottom-right" ? "-10%" : "auto",
                background: "radial-gradient(ellipse, rgba(5,5,5,0.7) 0%, transparent 70%)",
                pointerEvents: "none",
              }}
            />

            <div className="relative z-10 max-w-2xl">
              {/* Badge */}
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-[1px] bg-[#c8a55c]/50" />
                <span className="text-[10px] font-light tracking-[0.2em] uppercase text-[#c8a55c]/80">
                  {activeOverlay.badge}
                </span>
              </div>

              {/* Headline */}
              <h2 className="text-[clamp(2.5rem,7vw,5.5rem)] font-extralight leading-[0.95] mb-4 tracking-[-0.02em]">
                <span className="text-shimmer">{activeOverlay.headline}</span>
                <br />
                <span className="text-[#f5f0eb]">{activeOverlay.headlineAccent}</span>
              </h2>

              {/* Subcopy */}
              <p className="text-[clamp(0.85rem,1.3vw,1.05rem)] font-extralight text-[#f5f0eb]/55 leading-relaxed max-w-lg mb-2">
                {activeOverlay.subcopy}
              </p>

              {/* Subline */}
              {activeOverlay.subline && (
                <p className="text-[clamp(0.75rem,1vw,0.9rem)] font-extralight text-[#f5f0eb]/30 max-w-md">
                  {activeOverlay.subline}
                </p>
              )}
            </div>
          </div>
        )}

        {/* Frame counter (subtle) */}
        {isLoaded && (
          <div className="absolute bottom-6 right-6 z-10 flex items-center gap-3 pointer-events-none">
            <div className="w-16 h-[1px] bg-[#f5f0eb]/10 overflow-hidden">
              <div
                className="h-full bg-[#c8a55c]/40"
                style={{
                  width: `${(currentFrame / (TOTAL_FRAMES - 1)) * 100}%`,
                  transition: "width 0.1s linear",
                }}
              />
            </div>
            <span className="text-[9px] font-light tracking-[0.15em] text-[#f5f0eb]/20 tabular-nums">
              {String(currentFrame + 1).padStart(3, "0")} / {TOTAL_FRAMES}
            </span>
          </div>
        )}

        {/* Scroll indicator — only at start */}
        {isLoaded && currentFrame < 5 && (
          <motion.div
            className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3 pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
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
        )}
      </div>
    </section>
  );
}
