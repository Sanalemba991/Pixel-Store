'use client';

import React, { useState, useSyncExternalStore } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { PRODUCTS, Product } from '../data/products';

const subscribeResize = (cb: () => void) => {
  window.addEventListener('resize', cb);
  return () => window.removeEventListener('resize', cb);
};

const getVisibleCount = () => {
  if (typeof window === 'undefined') return 3;
  if (window.innerWidth < 640) return 1;
  if (window.innerWidth < 768) return 2;
  return 3;
};

export default function SignatureCollection() {
  const [startIndex, setStartIndex] = useState(0);
  const visibleCount = useSyncExternalStore(subscribeResize, getVisibleCount, () => 3);
  const totalProducts = PRODUCTS.length;
  // Maximum index so we don't slide into empty space past the visible cards
  const maxIndex = Math.max(0, totalProducts - visibleCount);
  const activeIndex = Math.min(startIndex, maxIndex);

  const nextSlide = () => {
    setStartIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setStartIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  return (
    <section className="w-full bg-[#ffffff] text-black py-16 sm:py-24 lg:py-32 px-5 sm:px-10 lg:px-16 overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-16 sm:space-y-24 lg:space-y-32">
        {/* =========================================================================
            SECTION 1: SIGNATURE BLEND HEADER (FROM LEFT) + 3 DARK CARDS (FROM RIGHT)
        ========================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-start">
          {/* Left Text Block - SLIDES FROM LEFT */}
          <motion.div
            initial={{ x: -80, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-3 pr-0"
          >
            <span className="text-[10px] font-mono tracking-widest text-neutral-500 uppercase block mb-3 font-semibold">
              COLLECTION 2026 // SERIE NOIRE
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-sans font-bold tracking-tight text-black mb-6">
              Signature Blend.
            </h2>
            <p className="text-neutral-600 text-xs sm:text-sm leading-relaxed mb-8 max-w-xs font-light">
              Distinctive profiles roasted in small batches to preserve singular notes and aromatic purity. Engineered for demanding palates and repeatable perfection.
            </p>

            {/* Slider arrows indicator */}
            <div className="flex items-center gap-4 pt-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label="Previous slide"
                  className="w-10 h-10 rounded-full border border-neutral-300 hover:border-black hover:bg-black hover:text-white flex items-center justify-center text-neutral-800 transition-all cursor-pointer shadow-sm hover:shadow"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Next slide"
                  className="w-10 h-10 rounded-full border border-neutral-300 hover:border-black hover:bg-black hover:text-white flex items-center justify-center text-neutral-800 transition-all cursor-pointer shadow-sm hover:shadow"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>

              <span className="text-[11px] font-mono font-bold tracking-widest text-neutral-500">
                {(activeIndex + 1).toString().padStart(2, '0')} / {totalProducts.toString().padStart(2, '0')}
              </span>
            </div>
          </motion.div>

          {/* Right Cards: Track of Curated Product Cards */}
          <motion.div
            initial={{ x: 80, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-9 overflow-hidden w-full pl-0"
          >
            {/* Sliding Track: moves by 1 card slot smoothly per click */}
            <motion.div
              className="flex gap-5 w-full"
              animate={{
                x: `calc(-${activeIndex} * (100% / ${visibleCount} + 1.25rem / ${visibleCount}))`,
              }}
              transition={{
                duration: 0.5,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {PRODUCTS.map((product) => (
                <div
                  key={product.id}
                  className="w-full sm:w-[calc(50%-0.625rem)] md:w-[calc(33.333333%-0.833rem)] shrink-0"
                >
                  <Link
                    href={`/products/${product.categorySlug}/${product.slug}`}
                    className="block group transition-all duration-300 p-2 sm:p-5 h-full flex flex-col justify-between"
                  >
                    <div>
                      {/* Top Category & Badge Row */}
                      <div className="flex items-center justify-between mb-3 text-[10px] font-mono">
                        <span className="uppercase tracking-widest text-neutral-500 font-medium">
                          {product.categoryName}
                        </span>
                        {product.badge ? (
                          <span className="uppercase tracking-wider text-[9px] font-bold px-2 py-0.5 bg-black text-white">
                            {product.badge}
                          </span>
                        ) : (
                          <span className="uppercase tracking-wider text-[9px] text-neutral-400 font-medium">
                            ARCHIVE
                          </span>
                        )}
                      </div>

                      {/* Clean Image Container with smooth hover zoom */}
                      <div className="relative w-full aspect-[4/5] bg-white  overflow-hidden mb-4 flex items-center justify-center">
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          className="object-contain group-hover:scale-105 transition-transform duration-500 ease-out"
                          sizes="(max-width: 768px) 100vw, 30vw"
                        />
                      </div>
                    </div>

                    {/* Typography & Metadata */}
                    <div className="pt-3 border-t border-neutral-200/60 mt-auto">
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <h4 className="text-xs sm:text-sm font-sans font-bold uppercase tracking-tight text-neutral-900 group-hover:text-neutral-600 transition-colors line-clamp-1" title={product.name}>
                          {product.name}
                        </h4>
                        <span className="text-neutral-400 text-xs font-mono group-hover:translate-x-1 group-hover:text-black transition-all shrink-0">
                          →
                        </span>
                      </div>
                      <p className="text-[10px] font-sans text-neutral-500 uppercase tracking-wider line-clamp-1" title={product.tagline}>
                        {product.tagline}
                      </p>
                      {product.specs?.[0] && (
                        <p className="text-[9px] font-mono text-neutral-400 uppercase tracking-widest mt-2 truncate">
                          {product.specs[0].label}: <span className="text-neutral-700 font-semibold">{product.specs[0].value}</span>
                        </p>
                      )}
                    </div>
                  </Link>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* =========================================================================
            SECTION 2: FLAGSHIP CAMERA (PIXEL MONO-X)
        ========================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center">
          {/* Left Text Column - COMES FROM LEFT */}
          <motion.div
            initial={{ x: -80, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 pr-0 lg:pr-8"
          >
            <span className="text-[10px] font-mono tracking-widest text-neutral-500 uppercase block mb-2 font-semibold">
              FLAGSHIP OPTICAL BODY // MONOCHROME
            </span>
            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-sans font-bold tracking-tight text-black mb-6">
              Pixel Mono-X Flagship
            </h3>
            <p className="text-neutral-700 text-xs sm:text-sm leading-relaxed mb-4 font-light">
              Stripped of color filter arrays, the Pixel Mono-X captures pure luminous photon data directly onto its customized sensor. Uncompromised micro-contrast, zero interpolation, and legendary shadow gradation.
            </p>
            <p className="text-neutral-500 text-xs sm:text-sm leading-relaxed mb-8 font-light">
              Featuring a precision mechanical leaf shutter up to 1/4000s and milled magnesium chassis with matte ceramic finishing.
            </p>

            <Link
              href="/products/cameras/pixel-mono-x"
              className="inline-block text-xs font-semibold tracking-widest uppercase text-black hover:text-neutral-600 border-b border-black pb-1 transition-colors cursor-pointer"
            >
              VIEW CAMERA DETAILS →
            </Link>
          </motion.div>

          {/* Right Product Graphic Card - COMES FROM RIGHT */}
          <motion.div
            initial={{ x: 80, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative flex items-center justify-center"
          >
            <Link
              href="/products/cameras/pixel-mono-x"
              className="flex flex-col sm:block group w-full max-w-md sm:aspect-[1.2/1] rounded-none p-5 sm:p-10 relative bg-[#fdfdfd] shadow-xl transition-all"
            >
              {/* Camera Square Photo Card (stacked cleanly on mobile, overlapping on sm+) */}
              <div className="relative sm:absolute sm:-left-12 sm:top-1/2 sm:-translate-y-1/2 w-full aspect-[4/3] sm:w-[220px] sm:aspect-square mb-5 sm:mb-0 shadow-2xl overflow-hidden bg-neutral-200">
                <Image
                  src="/camera-mono-x-gold.jpg"
                  alt="Pixel Mono-X Flagship"
                  fill
                  className="object-cover contrast-105 group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 100vw, 220px"
                />
              </div>

              {/* Data Specifications inside card */}
              <div className="w-full sm:w-[55%] space-y-3 sm:space-y-4 text-left sm:pl-4 sm:ml-auto sm:h-full flex flex-col justify-center">
                <div>
                  <div className="w-5 h-5 rounded-full border border-black flex items-center justify-center mb-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-black" />
                  </div>
                  <h4 className="text-base sm:text-lg font-sans font-bold text-black tracking-wide uppercase">
                    Pixel Mono-X
                  </h4>
                  <span className="text-[9px] font-mono uppercase text-neutral-500 tracking-wider">M-Mount Monochromatic</span>
                </div>

                <div>
                  <span className="text-[10px] tracking-widest uppercase text-neutral-500 font-semibold block mb-0.5 font-mono">
                    Sensor
                  </span>
                  <p className="text-xs sm:text-sm font-bold text-black">
                    48.2MP BSI CMOS
                  </p>
                </div>

                <div>
                  <span className="text-[10px] tracking-widest uppercase text-neutral-500 font-semibold block mb-1 font-mono">
                    Dynamic Range
                  </span>
                  <div className="flex gap-1.5">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="w-2 h-2 rounded-full bg-black" />
                    ))}
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        </div>

        {/* =========================================================================
            SECTION 3: MOBILE POWER & IPHONE ACCESSORY
        ========================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center">
          {/* Left Graphic: Dark Monolith Card with Overlapping iPhone - COMES FROM LEFT */}
          <motion.div
            initial={{ x: -80, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative flex items-center justify-center order-2 lg:order-1"
          >
            <Link
              href="/products/phones/iphone-pro-titanium"
              className="flex flex-col sm:block group w-full max-w-md sm:aspect-[1.2/1] bg-black text-white rounded-none p-5 sm:p-10 relative shadow-2xl border border-neutral-900 hover:border-neutral-700 transition-all"
            >
              {/* iPhone square image (stacked cleanly on mobile, overlapping on sm+) */}
              <div className="relative sm:absolute sm:-right-12 sm:top-1/2 sm:-translate-y-1/2 w-full aspect-[4/3] sm:w-[220px] sm:aspect-square mb-5 sm:mb-0 drop-shadow-2xl">
                <Image
                  src="/iphone.png"
                  alt="iPhone Pro Titanium Flagship"
                  fill
                  className="object-contain filter contrast-125 group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 100vw, 220px"
                />
              </div>

              {/* Data Specifications inside dark card */}
              <div className="w-full sm:w-[55%] space-y-3 sm:space-y-4 text-left sm:pr-4 sm:h-full flex flex-col justify-center">
                <div>
                  <h4 className="text-base sm:text-lg font-sans font-bold text-white tracking-wide uppercase">
                    iPhone Pro Flagship
                  </h4>
                  <span className="text-[9px] font-mono uppercase text-neutral-400">Titanium // Super Retina</span>
                </div>

                <div>
                  <span className="text-[10px] tracking-widest uppercase text-neutral-400 font-semibold block mb-1 font-mono">
                    Optical System
                  </span>
                  <p className="text-xs sm:text-sm font-medium text-white">
                    48MP Fusion & 5x Telephoto
                  </p>
                </div>

                <div>
                  <span className="text-[10px] tracking-widest uppercase text-neutral-400 font-semibold block mb-1.5 font-mono">
                    Charging & Dock
                  </span>
                  <p className="text-xs sm:text-sm font-medium text-white">
                    Qi2 & MagSafe Certified
                  </p>
                </div>

                <div className="pt-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold tracking-wider uppercase text-neutral-300">
                      Chassis
                    </span>
                    <span className="text-[10px] text-neutral-400 font-mono">Aerospace Grade 5 Titanium</span>
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>

          {/* Right Text Column - COMES FROM RIGHT */}
          <motion.div
            initial={{ x: 80, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 pl-0 lg:pl-8 order-1 lg:order-2"
          >
            <span className="text-[10px] font-mono tracking-widest text-neutral-500 uppercase block mb-2 font-semibold">
              MOBILE COMPUTATIONAL OPTICS // IPHONE
            </span>
            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-sans font-bold tracking-tight text-black mb-6">
              iPhone Pro Series
            </h3>
            <p className="text-neutral-700 text-xs sm:text-sm leading-relaxed mb-4 font-light">
              Precision milled titanium enclosure housing a triple-lens computational optical array. Engineered for professional mobile cinematography, Log video capture, and high dynamic range workflow.
            </p>
            <p className="text-neutral-500 text-xs sm:text-sm leading-relaxed mb-8 font-light">
              Fully compatible with our studio MagSafe powerbanks, rapid dual battery hubs, and field rigs with official brand agency warranty.
            </p>

            <Link
              href="/products/phones/iphone-pro-titanium"
              className="inline-block text-xs font-semibold tracking-widest uppercase text-black hover:text-neutral-600 border-b border-black pb-1 transition-colors cursor-pointer"
            >
              VIEW PRODUCT DETAILS →
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
