import Navbar from "./components/Navbar";
import FrameSequencePlayer from "./components/FrameSequencePlayer";
import CinematicSection from "./components/CinematicSection";
import AmenitiesSection from "./components/AmenitiesSection";
import GallerySection from "./components/GallerySection";
import FinalReveal from "./components/FinalReveal";
import TransitionDivider from "./components/TransitionDivider";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="relative">
      {/* ═══ Navigation ═══ */}
      <Navbar />

      {/* ═══ CORE EXPERIENCE: Scroll-Linked Cinematic Frame Sequence ═══ */}
      {/* The user scrolls through 240 frames — a full villa tour from     */}
      {/* entrance to pool/exterior. The canvas stays pinned (sticky) and  */}
      {/* frames advance with scroll. Once all frames are done, user can   */}
      {/* scroll into the remaining content sections below.                */}
      <FrameSequencePlayer />

      {/* ─── Transition: Frame sequence complete → Content sections ─── */}
      <TransitionDivider
        quote="Architecture is the learned game, correct and magnificent, of forms assembled in the light."
        author="Le Corbusier"
      />

      {/* ═══ Interior Detail Section ═══ */}
      <CinematicSection
        id="interiors"
        image="/villa/interior-living.png"
        imageAlt="Ultra-luxury open plan living space with floor-to-ceiling glass"
        badge="Interior Design"
        headline="Designed around"
        headlineAccent="experience."
        subcopy="Open spaces, natural flow, and refined materials create a home that feels both intimate and grand. Floor-to-ceiling glass walls dissolve the boundary between architecture and landscape."
        stats={[
          { value: "12ft", label: "Ceiling Height" },
          { value: "8", label: "Living Zones" },
          { value: "Italian", label: "Marble Sourced" },
        ]}
        features={[
          "Open-concept living with designer Italian furnishings",
          "Chef's kitchen with black marble island & Gaggenau appliances",
          "Dedicated home theater with 4K laser projection",
          "Full Crestron smart home automation system",
        ]}
      />

      {/* ═══ Spa / Bathroom Detail ═══ */}
      <CinematicSection
        id="architecture"
        image="/villa/luxury-bathroom.png"
        imageAlt="Luxury spa bathroom with floating bathtub and rain shower"
        badge="Spa Experience"
        headline="Your private"
        headlineAccent="sanctuary."
        subcopy="Spa-inspired luxury bathrooms with rain showers, floating bathtubs, dark stone textures, and panoramic views redefine the art of relaxation."
        reverse={true}
        stats={[
          { value: "7", label: "En-Suite Baths" },
          { value: "Heated", label: "Stone Floors" },
          { value: "Rainfall", label: "Shower System" },
        ]}
      />

      {/* ─── Transition ─── */}
      <TransitionDivider
        quote="The details are not the details. They make the design."
        author="Charles Eames"
      />

      {/* ═══ Amenities Section ═══ */}
      <AmenitiesSection />

      {/* ═══ Gallery Section ═══ */}
      <GallerySection />

      {/* ─── Transition ─── */}
      <TransitionDivider
        quote="Home is not a place. It is a feeling."
        author="Cecelia Ahern"
      />

      {/* ═══ Final CTA / Contact ═══ */}
      <FinalReveal />

      {/* ═══ Footer ═══ */}
      <Footer />
    </main>
  );
}
