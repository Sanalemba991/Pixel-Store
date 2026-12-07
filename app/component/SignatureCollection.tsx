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
      </div>
    </section>
  );
}
