"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    image: "/images/homepage/Carousel/Pick - Laptop.jpg",
    heading: "Say Goodbye to",
    highlight: "Technical Interviews!",
    sub: "Hire smarter with verified skill assessments — no interviews needed.",
  },
  {
    image: "/images/homepage/Carousel/Secure Center.jpg",
    heading: "Assessments in",
    highlight: "Secure Centers",
    sub: "Proctored skill tests in certified centers for authentic results.",
  },
  {
    image: "/images/homepage/Carousel/Drivers License.jpg",
    heading: "Candidate Authentication",
    highlight: "Eliminating Fraud",
    sub: "Multi-layer biometric verification ensures only real candidates are assessed.",
  },
  {
    image: "/images/homepage/Carousel/Skill Library.jpg",
    heading: "The World's Largest",
    highlight: "Skill Assessment Library",
    sub: "Thousands of tests across tech, professional, and soft skills.",
  },
];

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [transitioning, setTransitioning] = useState(false);

  const goTo = useCallback(
    (index: number) => {
      if (transitioning) return;
      setTransitioning(true);
      setCurrent(index);
      setTimeout(() => setTransitioning(false), 600);
    },
    [transitioning]
  );

  const next = useCallback(() => {
    goTo((current + 1) % slides.length);
  }, [current, goTo]);

  const prev = useCallback(() => {
    goTo((current - 1 + slides.length) % slides.length);
  }, [current, goTo]);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section className="relative w-full overflow-hidden bg-gray-900" style={{ height: "calc(100vh - 104px)", minHeight: "500px", maxHeight: "700px" }}>
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-700 ${
            index === current ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          {/* Background Image */}
          <Image
            src={slide.image}
            alt={slide.heading + " " + slide.highlight}
            fill
            className="object-cover"
            priority={index === 0}
          />
          {/* Gradient overlay — darker at bottom for text legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/10" />

          {/* Text Content — offset by header height */}
          <div className="absolute inset-0 flex flex-col justify-center px-8 md:px-20" style={{ paddingTop: "80px" }}>
            <div className="max-w-2xl">
              <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight drop-shadow-lg">
                {slide.heading}{" "}
                <span className="text-[#f6c648]">{slide.highlight}</span>
              </h1>
              <p className="mt-4 text-base md:text-lg text-white/90 drop-shadow max-w-lg">
                {slide.sub}
              </p>
              <div className="mt-8 flex gap-4">
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center bg-[#f73e5d] text-white px-8 py-3 rounded-full font-semibold hover:bg-opacity-90 transition-all shadow-lg text-sm md:text-base"
                >
                  Get Started
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center justify-center border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-gray-900 transition-all text-sm md:text-base"
                >
                  Learn More
                </Link>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Prev / Next arrows */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/40 backdrop-blur-sm text-white rounded-full p-2 transition-all"
        aria-label="Previous slide"
        style={{ marginTop: "40px" }}
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/40 backdrop-blur-sm text-white rounded-full p-2 transition-all"
        aria-label="Next slide"
        style={{ marginTop: "40px" }}
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Dot indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`rounded-full transition-all duration-300 ${
              i === current ? "w-8 h-3 bg-[#f73e5d]" : "w-3 h-3 bg-white/50 hover:bg-white/80"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Slide counter */}
      <div className="absolute bottom-6 right-6 z-20 text-white/70 text-sm font-medium">
        {current + 1} / {slides.length}
      </div>
    </section>
  );
}
