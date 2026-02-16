"use client";

import { useEffect, useState } from "react";

const images = [
  "/images/hero/hero1.png",
  "/images/hero/hero2.png",
  "/images/hero/hero3.png",
];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full h-[70vh] lg:h-screen overflow-hidden">

  {/* Background Image */}
  {images.map((img, index) => (
    <img
      key={img}
      src={img}
      alt="Snack"
      className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
        index === current ? "opacity-100" : "opacity-0"
      }`}
    />
  ))}

  {/* Overlay */}
  <div className="absolute inset-0 bg-black/40"></div>

  {/* Content */}
  <div className="relative z-10 flex items-start lg:items-center justify-center lg:justify-start min-h-screen px-6 pt-28 lg:pt-0">


    <div className="text-white text-center lg:text-center max-w-lg">

      <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-8xl font-serif leading-tight">
        Snack Smart, <br /> Live Better
      </h1>

      <p className="mt-4 sm:mt-6 text-lg sm:text-xl font-semibold">
        BETTER SNACKS
      </p>

      <button className="mt-6 sm:mt-8 bg-[#556b2f] text-white px-8 sm:px-10 py-3 sm:py-4 rounded-full text-base sm:text-lg font-medium hover:opacity-90 transition">
        SHOP NOW
      </button>

    </div>

  </div>

</section>

  );
}
