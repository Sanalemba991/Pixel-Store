'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer className="relative w-full bg-black text-neutral-300 pt-20 pb-10 overflow-hidden font-sans border-t border-white/10">
      {/* Background Camera Lens Artistic Ambient Photo Overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-15 mix-blend-screen flex items-end justify-center">
        <div className="relative w-full h-[340px]">
          <Image
            src="/lens-footer-bg.jpg"
            alt="Camera Lens background"
            fill
            className="object-cover object-bottom filter grayscale contrast-150"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/85 to-black" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        {/* Main 4-Column Grid - ANIMATED */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-16">
          {/* Column 1: Logo & About Paragraph - ENTERS FROM LEFT */}
          <motion.div
            initial={{ x: -60, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 pr-0 lg:pr-6"
          >
            {/* Brand Logo matching Navbar */}
            <Link href="/" className="inline-flex items-center gap-3 group mb-6">
              <div className="relative w-14 h-12 sm:w-16 sm:h-14 flex items-center justify-center group-hover:scale-105 transition-all duration-200 overflow-hidden shrink-0">
                <Image
                  src="/logo.png"
                  alt="Pixel Store Logo"
                  fill
                  sizes="64px"
                  className="object-contain p-0.5"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-lg md:text-xl font-sans tracking-[0.2em] font-extrabold text-white group-hover:text-neutral-300 transition-colors uppercase">
                  PIXEL
                  <span className="text-neutral-400 font-light ml-1 transition-colors">
                    STORE
                  </span>
                </span>
                <span className="text-[9px] tracking-[0.25em] uppercase text-neutral-400 font-mono -mt-0.5">
                  Monochrome Studio
                </span>
              </div>
            </Link>

            <p className="text-neutral-400 text-xs sm:text-[13px] leading-relaxed font-light">
              Pixel Store Dubai by <span className="text-white font-normal">Lovosis Technology LLC</span> – your trusted destination in the UAE for flagship cameras, precision optics, gimbals, studio lighting &amp; pro audio gear.
            </p>
          </motion.div>

          {/* Column 2: Quick Links */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-2"
          >
            <h4 className="text-sm font-mono tracking-widest uppercase text-white mb-5 font-bold">
              Navigation
            </h4>
            <ul className="space-y-3.5 text-xs sm:text-[13px] text-neutral-400 font-light">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-white transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </motion.div>

          {/* Column 3: Products */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <h4 className="text-sm font-mono tracking-widest uppercase text-white mb-5 font-bold">
              Categories
            </h4>
            <ul className="space-y-3.5 text-xs sm:text-[13px] text-neutral-400 font-light">
              <li>
                <Link href="/products/cameras" className="hover:text-white transition-colors">
                  Cameras
                </Link>
              </li>
              <li>
                <Link href="/products/lenses" className="hover:text-white transition-colors">
                  Lenses & Optics
                </Link>
              </li>
              <li>
                <Link href="/products/action-gimbals" className="hover:text-white transition-colors">
                  Action & Gimbals
                </Link>
              </li>
              <li>
                <Link href="/products/studio-lighting" className="hover:text-white transition-colors">
                  Studio Lighting
                </Link>
              </li>
              <li>
                <Link href="/products/audio-microphones" className="hover:text-white transition-colors">
                  Audio & Microphones
                </Link>
              </li>
            </ul>
          </motion.div>

          {/* Column 4: Get In Touch - ENTERS FROM RIGHT */}
          <motion.div
            initial={{ x: 60, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4"
          >
            <h4 className="text-sm font-mono tracking-widest uppercase text-white mb-5 font-bold">
              Contact Studio
            </h4>

            <div className="space-y-4 text-xs sm:text-[13px] text-neutral-400 font-light leading-relaxed">
              {/* Address */}
              <div className="flex items-start gap-3">
                <svg className="w-4 h-4 text-white mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
                <a
                  href="https://www.google.com/maps/place/78CQ%2BJ4+Lovosis+Technology+-+Head+Office+-+Al+Khabaisi+-+Deira+-+Dubai+-+United+Arab+Emirates/data=!4m2!3m1!1s0x8ce10a8bcb0ef457:0x98d487dd76e5ec5?utm_source=mstt_1&entry=gps&coh=192189&g_ep=CAESBjI1LjMuMRgAINeCAypALDEwMDgyNjQ3NSw5NDIwNzM5NCw5NDIwNzUwNiw5NDIwODUwNiw5NDIxODY1Myw5NDIyOTgzOSw5NDI3NTE2OEICSU4%3D&skid=e4540b66-98be-474e-a239-40644dcc1871"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Baghlaf Building Showroom<br />
                  No.5 Satellite Market Naif Deira - Dubai, UAE
                </a>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-3">
                <svg className="w-4 h-4 text-white flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1 1 0 011.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 011 1V20a1 1 0 01-1 1C10.61 21 3 13.39 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1.02l-2.2 2.2z" />
                </svg>
                <a href="tel:+971569165676" className="hover:text-white transition-colors">
                  +971 56 916 5676
                </a>
              </div>

              {/* WhatsApp */}
              <div className="flex items-center gap-3">
                <svg className="w-4 h-4 text-white flex-shrink-0 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm0 18.14c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.37c0-4.54 3.7-8.24 8.24-8.24 4.54 0 8.24 3.7 8.24 8.24 0 4.54-3.7 8.23-8.23 8.23Zm4.52-6.17c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.15.17-.25.25-.41.08-.17.04-.31-.02-.44-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.24 3.75.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.08.15-1.18-.07-.1-.23-.17-.48-.29Z"
                  />
                </svg>
                <a
                  href="https://wa.me/971569165676"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  +971 56 916 5676
                </a>
              </div>

              {/* Email */}
              <div className="flex items-center gap-3">
                <svg className="w-4 h-4 text-white flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <a href="mailto:sales1@pixelstoredubai.com" className="hover:text-white transition-colors">
                  sales1@pixelstoredubai.com
                </a>
              </div>

              {/* Social Round Circle Buttons */}
              <div className="flex items-center gap-3 pt-2">
                <a
                  href="https://www.facebook.com/share/1Bjj5aNvMp/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="w-9 h-9 rounded-full bg-neutral-900/90 hover:bg-white hover:text-black border border-white/15 hover:border-white flex items-center justify-center transition-all duration-300  cursor-pointer text-neutral-200 shadow-sm"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M15.12 5.32H17V2.14A26.11 26.11 0 0 0 14.26 2c-2.72 0-4.58 1.66-4.58 4.7v2.62H6.61v3.56h3.07V22h3.68v-9.12h3.06l.46-3.56h-3.52V7.05c0-1.05.28-1.73 1.76-1.73Z" />
                  </svg>
                </a>

                <a
                  href="https://www.instagram.com/pixelstore_dubai"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-9 h-9 rounded-full bg-neutral-900/90 hover:bg-white hover:text-black border border-white/15 hover:border-white flex items-center justify-center transition-all duration-300 cursor-pointer text-neutral-200 shadow-sm"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2ZM7.6 4A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6Zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z"
                    />
                  </svg>
                </a>

                <a
                  href="https://wa.me/971569165676"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="w-9 h-9 rounded-full bg-neutral-900/90 hover:bg-white hover:text-black border border-white/15 hover:border-white flex items-center justify-center transition-all duration-300  cursor-pointer text-neutral-200 shadow-sm"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm0 18.14c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.37c0-4.54 3.7-8.24 8.24-8.24 4.54 0 8.24 3.7 8.24 8.24 0 4.54-3.7 8.23-8.23 8.23Zm4.52-6.17c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.15.17-.25.25-.41.08-.17.04-.31-.02-.44-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.24 3.75.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.08.15-1.18-.07-.1-.23-.17-.48-.29Z"
                    />
                  </svg>
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar: Developed by Lovosis Technology LLC & Copyright */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500 font-mono">
          <p>
            Developed by <span className="text-white font-semibold">Lovosis Technology LLC</span>
          </p>
          <p>
            Copyright © 2026 Pixel Store by Lovosis Technology LLC. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
