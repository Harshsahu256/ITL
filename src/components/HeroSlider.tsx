import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HeroSlide, MachineModel } from '../types';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface HeroSliderProps {
  slides: HeroSlide[];
  products: MachineModel[];
  onNavigateProduct: (productId: string) => void;
  onEnquireProduct: (productName: string) => void;
  onOpenVideoModal: () => void;
}

const SLIDE_DURATION_MS = 2200;

export const HeroSlider: React.FC<HeroSliderProps> = ({
  slides,
  products,
  onNavigateProduct
}) => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [direction, setDirection] = useState<number>(1);

  useEffect(() => {
    if (slides.length <= 1) return;

    const timer = setInterval(() => {
      setDirection(1);
      setCurrentIndex((idx) => (idx + 1) % slides.length);
    }, SLIDE_DURATION_MS);

    return () => clearInterval(timer);
  }, [slides.length]);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  };

  const currentSlide = slides[currentIndex] || slides[0];
  const matchedProduct =
    products.find((p) => p.id === currentSlide.productId) || products[0];

  return (
    <section
      className="relative w-full bg-[#040B16] overflow-hidden select-none"
      aria-label="Homepage Top Banner Slider"
    >
      <div
        onClick={() =>
          onNavigateProduct(matchedProduct?.id || currentSlide.productId)
        }
        className="relative w-full pb-[25px] cursor-pointer group"
      >
        {/* Invisible spacer keeps native aspect ratio + 25px extra height while AnimatePresence transitions smoothly */}
        <img
          src={slides[0]?.bannerImage}
          alt=""
          aria-hidden="true"
          className="w-full h-auto block opacity-0 pointer-events-none"
        />

        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={currentSlide.id}
            custom={direction}
            initial={{ x: direction > 0 ? '100%' : '-100%', scale: 1.04, opacity: 0.7 }}
            animate={{ x: '0%', scale: 1, opacity: 1 }}
            exit={{ x: direction > 0 ? '-35%' : '35%', scale: 0.98, opacity: 0.4 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 w-full h-full"
          >
            <img
              src={currentSlide.bannerImage}
              alt={currentSlide.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover block"
            />
          </motion.div>
        </AnimatePresence>

        {/* Glass Obsidian Navigation Arrows */}
        <motion.button
          type="button"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          onClick={handlePrev}
          aria-label="Previous slide"
          className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-[6px] bg-[#040B16]/75 hover:bg-[#008DC9] text-white border border-white/20 hover:border-[#38BDF8] shadow-xl flex items-center justify-center transition-colors cursor-pointer z-10 backdrop-blur-md"
        >
          <ChevronLeft className="w-5 h-5" />
        </motion.button>

        <motion.button
          type="button"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          onClick={handleNext}
          aria-label="Next slide"
          className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-[6px] bg-[#040B16]/75 hover:bg-[#008DC9] text-white border border-white/20 hover:border-[#38BDF8] shadow-xl flex items-center justify-center transition-colors cursor-pointer z-10 backdrop-blur-md"
        >
          <ChevronRight className="w-5 h-5" />
        </motion.button>

        {/* Bottom Indicator Dots */}
        <div
          onClick={(e) => e.stopPropagation()}
          className="absolute bottom-4 sm:bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-[#040B16]/75 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15 z-10"
        >
          {slides.map((s, idx) => {
            const active = idx === currentIndex;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  setDirection(idx > currentIndex ? 1 : -1);
                  setCurrentIndex(idx);
                }}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                  active
                    ? 'w-8 bg-[#FB940F]'
                    : 'w-2 bg-white/55 hover:bg-[#38BDF8]'
                }`}
              />
            );
          })}
        </div>

        {/* Live Animated Bottom Progress Bar */}
        <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-white/15 z-10">
          <div
            key={currentSlide.id}
            className="h-full w-full bg-gradient-to-r from-[#38BDF8] via-[#008DC9] to-[#FB940F] animate-slide-progress"
          />
        </div>
      </div>
    </section>
  );
};
