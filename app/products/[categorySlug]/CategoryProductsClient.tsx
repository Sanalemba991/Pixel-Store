// @ts-nocheck
"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Category, Product, CATEGORIES } from "../../data/products";

interface CategoryProductsClientProps {
  category: Category;
  products: Product[];
}

export default function CategoryProductsClient({
  category,
  products,
}: CategoryProductsClientProps) {
  return (
    <div className="w-full bg-[#f8f9fa] text-[#111111] selection:bg-black selection:text-white">
      {/* Category Hero Header */}
      <section className="relative w-full pt-36 pb-20 px-6 sm:px-10 lg:px-16 border-b border-neutral-200 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          {/* Breadcrumbs */}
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
            <Link href="/products" className="hover:text-black transition-colors">
              Categories
            </Link>
            <span>/</span>
            <span className="text-black font-semibold">{category.name}</span>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-8"
            >
              <div className="inline-flex items-center gap-2 mb-3">
                <span className="px-3 py-1 bg-black text-white text-[10px] font-mono font-bold tracking-widest uppercase">
                  CATEGORY // {category.slug.toUpperCase()}
                </span>
                <span className="text-[10px] font-mono text-neutral-500 font-semibold">
                  {products.length} PRODUCTS
                </span>
              </div>
              <h1 className="text-5xl sm:text-6xl md:text-7xl font-sans font-black tracking-tight text-[#111111] uppercase leading-none">
                {category.name}
              </h1>
              <p className="text-neutral-600 text-sm sm:text-base font-light mt-3 max-w-2xl">
                {category.subtitle}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
              className="lg:col-span-4"
            >
              <p className="text-neutral-600 text-xs sm:text-sm leading-relaxed border-l-2 border-neutral-300 pl-4 font-light">
                {category.description}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Category Filter Pills Bar */}
      <div className="w-full bg-white border-b border-neutral-200 sticky top-[72px] z-30 shadow-xs">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-3 flex items-center justify-between overflow-x-auto">
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-[10px] font-mono tracking-widest uppercase text-neutral-500 mr-2 font-semibold">
              Switch Category:
            </span>
            {CATEGORIES.map((cat) => {
              const isActive = cat.slug === category.slug;
              return (
                <Link
                  key={cat.slug}
                  href={`/products/${cat.slug}`}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider transition-all duration-200 ${isActive
                    ? "bg-black text-white font-bold shadow-md"
                    : "bg-neutral-100 text-neutral-600 hover:text-black hover:bg-neutral-200"
                    }`}
                >
                  {cat.name}
                </Link>
              );
            })}
          </div>

          <Link
            href="/products"
            className="text-[11px] font-mono text-neutral-600 hover:text-black flex items-center gap-1 shrink-0 ml-4 uppercase font-bold"
          >
            ← View All Categories
          </Link>
        </div>
      </div>

      {/* Products Grid Section - Matching Categories Grid Layout */}
      <section className="py-16 sm:py-24 px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8 border-b border-neutral-300 pb-3">
          <span className="text-xs font-mono tracking-widest uppercase text-neutral-500 font-semibold">
            [ 01 // PRODUCTS CATALOGUE ]
          </span>
          <span className="text-xs font-mono text-neutral-500 font-medium">
            {products.length} {products.length === 1 ? "Product" : "Products"} Available
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {products.map((product) => (
            <div key={product.id} className="group">
              <Link
                href={`/products/${category.slug}/${product.slug}`}
                className="block"
              >
                {/* 100% Pure clean image container - NO overlay, NO text inside */}
                <div className={`relative w-full aspect-[3/4] overflow-hidden flex items-center justify-center ${product.image.startsWith("/products/") ? "bg-white" : "bg-[#f5f5f5]"}`}>
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className={`${product.image.startsWith("/products/") ? "object-contain p-4" : "object-cover"} group-hover:scale-105 transition-transform duration-500 ease-out`}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </div>

                {/* All data strictly OUTSIDE & BELOW the image */}
                <div className="pt-3 pb-1">
                  <span className="block text-[9px] sm:text-[10px] font-sans font-bold tracking-wider uppercase text-neutral-500">
                    {product.badge || category.slug.replace("-", " ")}
                  </span>
                  <h3 className="text-xs sm:text-sm font-sans font-bold tracking-wide uppercase text-neutral-900 mt-0.5 group-hover:text-neutral-600 transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-[10px] font-sans uppercase tracking-wider text-neutral-400 mt-0.5 line-clamp-1">
                    {product.tagline || (product.specs?.length ? `${product.specs.length} COLORES` : "3 COLORES")}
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
