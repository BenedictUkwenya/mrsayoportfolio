'use client'; // This directive makes this component a Client Component

import useEmblaCarousel from "embla-carousel-react";
import { useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Assuming these section components will also be Client Components if they use hooks/browser APIs.
// The paths below assume they will be in a shared 'components' folder,
// relative to the 'app' directory, or configured as aliases in tsconfig.json (e.g., @/components).
// For simplicity here, let's assume they'll be at the project root level, accessible from 'app'.
// If your Next.js project has a 'src' directory, you might put them in 'src/components/sections'.
// Let's assume a common structure for now like: root/components/sections.
// We'll refine this path as we go.
import HeroSection from "../../components/realport-contents/Headersection"
import AboutSection from "../../components/realport-contents/Aboutsection";
import PortfolioOverviewSection from "../../components/realport-contents/Portfoliooverviewsection";
import DaoitCarouselSection from "../../components/realport-contents/Daiotesection";
import CPIWhitePaperSection from "../../components/realport-contents/CPIWhitePaperSection";

export default function PortfolioPage() { // Named it PortfolioPage to avoid conflict if you have a Portfolio component
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  return (
    <div className="min-h-screen bg-white">
      <HeroSection />
      <AboutSection />
      <PortfolioOverviewSection />
      <DaoitCarouselSection />
      <CPIWhitePaperSection />

      {/* Footer Section */}
      <footer className="bg-white py-12 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-portfolio-primary text-lg" style={{ fontFamily: "Georgia, serif" }}>
              Learning Design & EdTech Portfolio — 2025 Edition
            </p>
            <p className="mt-4 text-gray-600" style={{ fontFamily: "Georgia, serif" }}>
              © 2025 Ayomide Arowolo-Ayodeji. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
