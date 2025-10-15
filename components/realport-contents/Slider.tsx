'use client'; // This directive is ESSENTIAL for this component to work.

import React, { useCallback, ReactNode } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { EmblaOptionsType } from 'embla-carousel';
import { ChevronLeft, ChevronRight } from 'lucide-react';

// Define the props for our Slider component
type SliderProps = {
  children: ReactNode;
  options?: EmblaOptionsType; // Optional embla-carousel options
  navClassName?: string; // Optional class for nav buttons
};

export default function Slider({ children, options, navClassName }: SliderProps) {
  // Initialize embla-carousel with a ref and API access
  const [emblaRef, emblaApi] = useEmblaCarousel({ 
    loop: true, // A good default, can be overridden by props
    align: 'start', 
    ...options 
  });

  // Create memoized callback functions for scrolling
  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  return (
    // Main container needs to be relative for the absolute-positioned buttons
    <div className="relative">
      {/* This is the main viewport for the carousel */}
      <div className="overflow-hidden" ref={emblaRef}>
        {/* The slides are rendered inside this container */}
        <div className="flex">
          {/* Map through children to wrap each one in a flex-shrink-0 container */}
          {React.Children.map(children, (child) => (
            <div className="flex-[0_0_100%] min-w-0 pl-4 pr-4"> 
              {child}
            </div>
          ))}
        </div>
      </div>

      {/* Your navigation buttons JSX, integrated into the component */}
      <button
        type="button"
        onClick={scrollPrev}
        className={`absolute left-4 top-1/2 -translate-y-1/2 bg-portfolio-primary text-white p-3 md:p-4 rounded-full shadow-lg hover:bg-opacity-90 transition-all z-10 ${
          navClassName ?? ""
        }`}
        aria-label="Previous slide"
      >
        <ChevronLeft size={28} className="md:hidden" />
        <ChevronLeft size={32} className="hidden md:block" />
      </button>
      <button
        type="button"
        onClick={scrollNext}
        className={`absolute right-4 top-1/2 -translate-y-1/2 bg-portfolio-primary text-white p-3 md:p-4 rounded-full shadow-lg hover:bg-opacity-90 transition-all z-10 ${
          navClassName ?? ""
        }`}
        aria-label="Next slide"
      >
        <ChevronRight size={28} className="md:hidden" />
        <ChevronRight size={32} className="hidden md:block" />
      </button>
    </div>
  );
}