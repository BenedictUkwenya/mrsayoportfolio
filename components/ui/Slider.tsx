'use client';

import React, { useCallback, ReactNode } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { EmblaOptionsType } from 'embla-carousel';
import { ChevronLeft, ChevronRight } from 'lucide-react';

type SliderProps = {
  children: ReactNode;
  options?: EmblaOptionsType;
  navClassName?: string;
};

export default function Slider({ children, options, navClassName }: SliderProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ 
    loop: true,
    align: 'start', 
    ...options 
  });

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  return (
    <div className="relative">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {React.Children.map(children, (child) => (
            <div className="flex-[0_0_100%] min-w-0 pl-4 pr-4"> 
              {child}
            </div>
          ))}
        </div>
      </div>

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
