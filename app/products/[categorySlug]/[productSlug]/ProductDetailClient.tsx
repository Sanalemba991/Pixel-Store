// @ts-nocheck
"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Product } from "../../../data/products";

interface ProductDetailClientProps {
  product: Product;
  relatedProducts: Product[];
}

export default function ProductDetailClient({
  product,
  relatedProducts,
}: ProductDetailClientProps) {
  const [selectedImage, setSelectedImage] = useState(
    product.gallery && product.gallery.length > 0 ? product.gallery[0] : product.image
  );
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);
  const [enquiryForm, setEnquiryForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: `Hello, I would like to enquire about the ${product.name}.`,
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const handleEnquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError("");

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId: product.id,
          productName: product.name,
          productSlug: product.slug,
          categorySlug: product.categorySlug,
          categoryName: product.categoryName,
          productImage: product.image,
          ...enquiryForm,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || "Failed to send product enquiry.");
      }

      setSubmitted(true);
      setEnquiryForm({
        name: "",
        email: "",
        phone: "",
        message: `Hello, I would like to enquire about the ${product.name}.`,
      });
      setTimeout(() => {
        setSubmitted(false);
        setIsEnquiryOpen(false);
      }, 2500);
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full bg-[#f8f9fa] text-[#111111] selection:bg-black selection:text-white">
      {/* Top Breadcrumb Nav */}
      <section className="pt-32 pb-8 px-6 sm:px-10 lg:px-16 border-b border-neutral-200 bg-white">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-[11px] font-mono tracking-widest uppercase text-neutral-500">
          <Link href="/" className="hover:text-black transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/products" className="hover:text-black transition-colors">
            Categories
          </Link>
          <span>/</span>
          <Link
            href={`/products/${product.categorySlug}`}
            className="hover:text-black transition-colors"
          >
            {product.categoryName}
          </Link>
          <span>/</span>
          <span className="text-black font-semibold truncate max-w-[200px] sm:max-w-none">
            {product.name}
          </span>
        </div>
      </section>

      {/* Main Product Showcase Section */}
      <section className="py-12 sm:py-20 px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* LEFT: Image Gallery (Enters from Left) */}
          <motion.div
            initial={{ opacity: 0, x: -70 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Primary Display Frame */}
            <div className="relative aspect-square sm:aspect-[4/3] w-full bg-white border border-neutral-200 overflow-hidden shadow-xl">
              <Image
                src={selectedImage}
                alt={product.name}
                fill
                priority
                className={`${selectedImage.startsWith("/products/") ? "object-contain p-6" : "object-cover"} filter contrast-105 transition-all duration-500`}
                sizes="(max-width: 1024px) 100vw, 55vw"
              />

              {product.badge && (
                <div className="absolute top-5 left-5 z-10">
                  <span className="px-3 py-1 bg-black text-white text-[10px] font-mono font-bold tracking-widest uppercase shadow-md">
                    {product.badge}
                  </span>
                </div>
              )}

              <div className="absolute bottom-4 right-4 z-10">
                <span className="px-3 py-1 bg-black/80 backdrop-blur-md border border-white/20 text-[10px] font-mono text-white uppercase tracking-widest">
                  MONO SPEC // 100% STUDIO VERIFIED
                </span>
              </div>
            </div>

            {/* Gallery Thumbnails */}
            {product.gallery && product.gallery.length > 1 && (
              <div className="flex gap-4 overflow-x-auto pb-2">
                {product.gallery.map((img, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setSelectedImage(img)}
                    className={`relative w-24 h-24 shrink-0 border-2 overflow-hidden bg-white transition-all cursor-pointer ${selectedImage === img
                      ? "border-black scale-105 shadow-md"
                      : "border-neutral-300 hover:border-neutral-600 opacity-75 hover:opacity-100"
                      }`}
                  >
                    <Image
                      src={img}
                      alt={`${product.name} view ${i + 1}`}
                      fill
                      className="object-cover filter contrast-105"
                      sizes="96px"
                    />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* RIGHT: Product Specs & Ordering (Enters from Right) */}
          <motion.div
            initial={{ opacity: 0, x: 70 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="lg:col-span-5 flex flex-col justify-between space-y-8 bg-white p-8 sm:p-10 border border-neutral-200 shadow-sm"
          >
            <div>
              {/* Category label */}
              <div className="flex items-center gap-3 mb-3">
                <Link
                  href={`/products/${product.categorySlug}`}
                  className="text-[10px] font-mono tracking-[0.25em] text-neutral-500 hover:text-black uppercase transition-colors font-semibold"
                >
                  {product.categoryName}
                </Link>
                <span className="text-neutral-400">•</span>
                <span className="text-[10px] font-mono tracking-widest text-emerald-700 uppercase font-bold">
                  {product.inStock ? "Ready to Dispatch" : "Backorder Available"}
                </span>
              </div>

              {/* Title */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-sans font-black tracking-tight text-[#111111] uppercase leading-tight mb-6">
                {product.name}
              </h1>

              <p className="text-sm font-light text-neutral-600 leading-relaxed pb-6 border-b border-neutral-200">
                {product.description}
              </p>

              {/* Quick Specs List */}
              <div className="py-6 border-b border-neutral-200 space-y-3">
                <span className="text-[10px] font-mono tracking-widest text-neutral-500 uppercase block mb-2 font-semibold">
                  HARDWARE SPECIFICATIONS:
                </span>
                {product.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex items-baseline justify-between text-xs font-mono"
                  >
                    <span className="text-neutral-500">{spec.label}</span>
                    <span className="text-neutral-900 font-bold text-right ml-4">
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Product Enquiry Action */}
              <div className="pt-6 space-y-4">
                <button
                  type="button"
                  onClick={() => setIsEnquiryOpen(true)}
                  className="w-full py-4 px-8 bg-black text-white text-xs font-mono font-bold uppercase tracking-widest hover:bg-neutral-800 transition-all duration-300 shadow-lg cursor-pointer text-center flex items-center justify-center gap-2 group"
                >
                  <span>Product Enquiry</span>
                  <svg
                    className="w-4 h-4 transform group-hover:translate-x-1 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Related Products within this Category */}
      {relatedProducts && relatedProducts.length > 0 && (
        <section className="py-20 bg-[#f8f9fa] border-t border-neutral-200 px-6 sm:px-10 lg:px-16">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-10">
              <div>
                <span className="text-[10px] font-mono tracking-widest uppercase text-neutral-500 block mb-1 font-semibold">
                  MORE FROM {product.categoryName.toUpperCase()}
                </span>
                <h2 className="text-2xl sm:text-3xl font-sans font-bold text-[#111111] uppercase">
                  Similar Products
                </h2>
              </div>
              <Link
                href={`/products/${product.categorySlug}`}
                className="text-xs font-mono text-neutral-600 hover:text-black uppercase flex items-center gap-1 font-bold"
              >
                View Category (All) →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {relatedProducts.map((rel) => (
                <div key={rel.id} className="group">
                  <Link
                    href={`/products/${rel.categorySlug}/${rel.slug}`}
                    className="block"
                  >
                    {/* 100% Pure clean image container - NO overlay, NO text inside */}
                    <div className={`relative w-full aspect-[3/4] overflow-hidden flex items-center justify-center ${rel.image.startsWith("/products/") ? "bg-white" : "bg-[#f5f5f5]"}`}>
                      <Image
                        src={rel.image}
                        alt={rel.name}
                        fill
                        className={`${rel.image.startsWith("/products/") ? "object-contain p-4" : "object-cover"} group-hover:scale-105 transition-transform duration-500 ease-out`}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      />
                    </div>

                    {/* All data strictly OUTSIDE & BELOW the image */}
                    <div className="pt-3 pb-1">
                      <span className="block text-[9px] sm:text-[10px] font-sans font-bold tracking-wider uppercase text-neutral-500">
                        {rel.badge || rel.categorySlug.replace("-", " ")}
                      </span>
                      <h3 className="text-xs sm:text-sm font-sans font-bold tracking-wide uppercase text-neutral-900 mt-0.5 group-hover:text-neutral-600 transition-colors">
                        {rel.name}
                      </h3>
                      <p className="text-[10px] font-sans uppercase tracking-wider text-neutral-400 mt-0.5 line-clamp-1">
                        {rel.tagline || (rel.specs?.length ? `${rel.specs.length} COLORES` : "3 COLORES")}
                      </p>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Product Enquiry Modal / Drawer */}
      <AnimatePresence>
        {isEnquiryOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsEnquiryOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />

            {/* Modal Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-lg bg-white border border-neutral-300 shadow-2xl p-6 sm:p-8 z-10 max-h-[90vh] overflow-y-auto"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setIsEnquiryOpen(false)}
                className="absolute top-5 right-5 text-neutral-400 hover:text-black transition-colors"
                aria-label="Close Enquiry Modal"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              <div className="mb-6">
                <span className="text-[10px] font-mono tracking-widest uppercase text-neutral-500 block mb-1 font-bold">
                  CONCIERGE & HARDWARE DESK
                </span>
                <h3 className="text-xl sm:text-2xl font-sans font-black uppercase text-[#111111] tracking-tight">
                  Product Enquiry
                </h3>
                <p className="text-xs font-mono text-neutral-500 mt-1">
                  Enquiring about: <span className="font-bold text-neutral-800">{product.name}</span>
                </p>
              </div>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 text-center"
                >
                  <div className="w-12 h-12 rounded-full bg-emerald-500 text-white flex items-center justify-center mx-auto mb-4">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h4 className="text-base font-sans font-bold uppercase tracking-tight text-neutral-900 mb-2">
                    Enquiry Submitted Successfully
                  </h4>
                  <p className="text-xs font-mono text-neutral-600">
                    Our technical concierge will contact you within 2 hours.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleEnquirySubmit} className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-widest text-neutral-600 mb-1 font-semibold">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={enquiryForm.name}
                      onChange={(e) => setEnquiryForm({ ...enquiryForm, name: e.target.value })}
                      placeholder="e.g. John Doe"
                      className="w-full px-3.5 py-2.5 text-xs font-mono bg-[#f8f9fa] border border-neutral-300 focus:border-black focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-mono uppercase tracking-widest text-neutral-600 mb-1 font-semibold">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={enquiryForm.email}
                        onChange={(e) => setEnquiryForm({ ...enquiryForm, email: e.target.value })}
                        placeholder="john@example.com"
                        className="w-full px-3.5 py-2.5 text-xs font-mono bg-[#f8f9fa] border border-neutral-300 focus:border-black focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono uppercase tracking-widest text-neutral-600 mb-1 font-semibold">
                        Phone / WhatsApp
                      </label>
                      <input
                        type="tel"
                        value={enquiryForm.phone}
                        onChange={(e) => setEnquiryForm({ ...enquiryForm, phone: e.target.value })}
                        placeholder="+971 50 123 4567"
                        className="w-full px-3.5 py-2.5 text-xs font-mono bg-[#f8f9fa] border border-neutral-300 focus:border-black focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-widest text-neutral-600 mb-1 font-semibold">
                      Message / Special Requirements
                    </label>
                    <textarea
                      rows={3}
                      value={enquiryForm.message}
                      onChange={(e) => setEnquiryForm({ ...enquiryForm, message: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-xs font-mono bg-[#f8f9fa] border border-neutral-300 focus:border-black focus:outline-none transition-colors resize-none"
                    />
                  </div>

                  {submitError && (
                    <p className="text-xs font-mono text-red-600 bg-red-50 border border-red-200 px-3 py-2">
                      {submitError}
                    </p>
                  )}

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full py-3.5 bg-black text-white text-xs font-mono font-bold uppercase tracking-widest hover:bg-neutral-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 cursor-pointer"
                    >
                      {submitting ? "Sending Enquiry..." : "Send Product Enquiry"}
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
