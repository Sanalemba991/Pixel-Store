// @ts-nocheck
"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { CATEGORIES, PRODUCTS } from "../data/products";

export default function ProductsDirectory() {
  return (
    <div className="w-full bg-[#f8f9fa] text-[#111111] selection:bg-black selection:text-white">
      {/* Hero Header */}
      <section className="relative w-full pt-36 pb-20 sm:pb-28 px-6 sm:px-10 lg:px-16 border-b border-neutral-200 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          {/* Breadcrumb */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 text-[11px] font-mono tracking-widest uppercase text-neutral-500 mb-6"
          >
            <Link href="/" className="hover:text-black transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-black font-semibold">Products Catalog</span>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-8"
            >
              <span className="text-[10px] sm:text-xs font-mono tracking-[0.3em] uppercase text-neutral-500 block mb-3 font-semibold">
                PIXEL ARCHIVE // MONOCHROME HARDWARE
              </span>
              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-sans font-black tracking-tight text-[#111111] uppercase leading-none">
                Select <br />
                <span className="text-neutral-400 font-light">
                  Category.
                </span>
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
              className="lg:col-span-4"
            >
              <p className="text-neutral-600 text-xs sm:text-sm font-light leading-relaxed border-l-2 border-neutral-300 pl-4">
                Explore our curated categories. Choose a category to discover dedicated gear, optics, accessories, and individual product specifications.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Categories Grid Section */}
      <section className="py-16 sm:py-24 px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8 border-b border-neutral-300 pb-3">
          <span className="text-xs font-mono tracking-widest uppercase text-neutral-500 font-semibold">
            [ 01 // EXPLORE BY CATEGORY ]
          </span>
          <span className="text-xs font-mono text-neutral-500 font-medium">
            {CATEGORIES.length} Categories Available
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {CATEGORIES.map((category) => (
            <div key={category.slug} className="group">
              <Link href={`/products/${category.slug}`} className="block">
                {/* 100% Pure clean image container - NO overlay, NO text inside */}
                <div className={`relative w-full aspect-[3/4] overflow-hidden flex items-center justify-center ${category.image.startsWith("/products/") ? "bg-white" : "bg-[#f5f5f5]"}`}>
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    className={`${category.image.startsWith("/products/") ? "object-contain p-4" : "object-cover"} group-hover:scale-105 transition-transform duration-500 ease-out`}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </div>

                {/* All data strictly OUTSIDE & BELOW the image */}
                <div className="pt-3 pb-1">
                  <span className="block text-[9px] sm:text-[10px] font-sans font-bold tracking-wider uppercase text-neutral-500">
                    {category.slug.replace("-", " ")}
                  </span>
                  <h3 className="text-xs sm:text-sm font-sans font-bold tracking-wide uppercase text-neutral-900 mt-0.5 group-hover:text-neutral-600 transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-[11px] sm:text-xs font-sans text-neutral-700 mt-1">
                    {category.itemCount} ITEMS
                  </p>
                  <p className="text-[10px] font-sans uppercase tracking-wider text-neutral-400 mt-0.5 line-clamp-1">
                    {category.subtitle}
                  </p>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
