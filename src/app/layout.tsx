import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "MAISON NOIR — Ultra-Luxury Private Residence",
  description:
    "A private architectural masterpiece designed for modern living. Experience luxury beyond imagination in this ultra-premium villa featuring cinematic architecture, world-class amenities, and breathtaking panoramic views.",
  keywords: [
    "luxury villa",
    "premium real estate",
    "architectural masterpiece",
    "modern mansion",
    "ultra-luxury",
    "private residence",
  ],
  openGraph: {
    title: "MAISON NOIR — Ultra-Luxury Private Residence",
    description:
      "A private architectural masterpiece designed for modern living.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <body className="bg-[#050505] text-[#f5f0eb] overflow-x-hidden film-grain">
        {children}
      </body>
    </html>
  );
}
