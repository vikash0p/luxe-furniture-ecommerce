'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Image from 'next/image';
import { Link } from 'next-view-transitions';
import { motion, AnimatePresence } from 'framer-motion';

const carouselItems = [
	{
		image: '/carousel/slider1.jpeg',
		title: 'Discover Timeless Interiors',
		subtitle: 'Curated Furniture Collection',
		description:
			'Thoughtfully designed furniture for spaces that feel distinctly yours.',
		buttonText: 'Shop Now',
		link: '/products',
	},
	{
		image: '/carousel/slider2.jpeg',
		title: 'Comfort, Reimagined',
		subtitle: 'Crafted with Perfection',
		description:
			'Premium materials, refined proportions, and everyday comfort in one collection.',
		buttonText: 'Shop Now',
		link: '/products',
	},
	{
		image: '/carousel/slider3.jpeg',
		title: 'Make Every Room Yours',
		subtitle: 'Modern Living Essentials',
		description:
			'Elevate your home with statement pieces built for modern living.',
		buttonText: 'Shop Now',
		link: '/products',
	},
];

export default function CustomCarousel() {
	const [currentSlide, setCurrentSlide] = useState(0);
	const [isPaused, setIsPaused] = useState(false);
	const [isDocumentHidden, setIsDocumentHidden] = useState(false);

	const nextSlide = useCallback(() => {
		setCurrentSlide((prev) => (prev + 1) % carouselItems.length);
	}, []);

	const prevSlide = useCallback(() => {
		setCurrentSlide(
			(prev) => (prev - 1 + carouselItems.length) % carouselItems.length
		);
	}, []);

	const goToSlide = useCallback((index: number) => {
		setCurrentSlide(index);
	}, []);

	useEffect(() => {
		const updateDocumentVisibility = () => setIsDocumentHidden(document.hidden);
		updateDocumentVisibility();
		document.addEventListener('visibilitychange', updateDocumentVisibility);
		return () => document.removeEventListener('visibilitychange', updateDocumentVisibility);
	}, []);

	useEffect(() => {
		if (isPaused || isDocumentHidden || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			return;
		}
		const timer = window.setInterval(nextSlide, 7000);
		return () => window.clearInterval(timer);
	}, [isPaused, isDocumentHidden, nextSlide]);

	const currentItem = useMemo(
		() => carouselItems[currentSlide],
		[currentSlide]
	);

	return (
    <div
      className="relative h-[520px] w-full overflow-hidden sm:h-[560px] lg:h-[650px]"
      role="region"
      aria-label="Furniture collection carousel"
      aria-live="off"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      {/* Slide Transition */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0 w-full"
        >
          <Image
            src={currentItem.image}
            alt={currentItem.title}
            fill
            className="-z-30 object-cover object-center"
            priority
            sizes="100vw"
            quality={78}
            loading="eager"
          />

          {/* Overlay Content */}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-950/45 to-transparent" />
          <div className="relative z-10 mx-auto flex h-full w-full max-w-7xl items-center px-6 sm:px-10 lg:px-8">
            <div className="max-w-xl space-y-5 text-white">
              <p className="text-sm font-bold uppercase tracking-[0.24em] text-white/75">
                {currentItem.subtitle}
              </p>
              <h1 className="text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-7xl">{currentItem.title}</h1>
              <p className="max-w-lg text-base leading-7 text-white/80 sm:text-lg">{currentItem.description}</p>

              <div className="pt-2">
                <Link
                  className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-7 text-sm font-bold text-white shadow-xl shadow-primary/20 transition hover:-translate-y-0.5 hover:bg-custom-1"
                  href={currentItem.link}
                >
                  {currentItem.buttonText}
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Dots */}
      <div className="absolute inset-x-0 bottom-3 z-20 flex justify-center gap-2">
        {carouselItems.map((_, i) => (
          <button
            type="button"
            key={i}
            onClick={() => goToSlide(i)}
            aria-label={`Go to slide ${i + 1}`}
            role="button"
            tabIndex={0}
            className={`h-2.5 w-2.5 rounded-full border border-white/70 transition-all duration-300 ${
              i === currentSlide ? 'w-8 bg-white' : 'bg-white/40'
            }`}
          />
        ))}
      </div>

      {/* Prev / Next Buttons */}
      <button
        type="button"
        onClick={prevSlide}
        className="absolute left-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-custom-1 p-2 transition hover:bg-custom-3"
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-5 w-5 text-white lg:h-8 lg:w-8" />
      </button>
      <button
        type="button"
        onClick={nextSlide}
        className="absolute right-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-custom-1 p-2 transition hover:bg-custom-3"
        aria-label="Next slide"
      >
        <ChevronRight className="h-5 w-5 text-white lg:h-8 lg:w-8" />
      </button>
    </div>
  );
}
