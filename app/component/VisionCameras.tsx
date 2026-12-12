'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

export default function VisionCameras() {
  const photos = [
    {
      src: '/home/Photographer 1.png',
      alt: 'Photographer on boat in Paris',
      caption: 'CANAL PERSPECTIVE',
      direction: -1, // From left
    },
    {
      src: '/home/Photographer 2.png',
      alt: 'Sunset landscape photographer silhouette',
      caption: 'HORIZON CAPTURE',
      direction: 0, // From center / scale
    },
    {
      src: '/home/Photographer 3.png',
      alt: 'Urban city street photographer with camera',
      caption: 'STREET MONOCHROME',
      direction: 1, // From right
    },
  ];

  return (
    <section className="relative w-full bg-black text-white border-b border-white/10 overflow-hidden">
      {/* Photographic Hero Panes */}
      <div className="relative w-full overflow-hidden flex flex-col md:block">
        <div className="order-2 grid grid-cols-1 md:grid-cols-3 h-auto md:h-[500px] lg:h-[540px] w-full divide-y md:divide-y-0 md:divide-x divide-white/10">
          {photos.map((photo, index) => {
            const initialX = photo.direction === -1 ? -80 : photo.direction === 1 ? 80 : 0;
            const initialY = photo.direction === 0 ? 50 : 0;

            return (
              <motion.div
                key={index}
                initial={{ x: initialX, y: initialY, opacity: 0 }}
                whileInView={{ x: 0, y: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: index * 0.15 }}
                className="relative w-full h-[240px] sm:h-[300px] md:h-full overflow-hidden group bg-neutral-950"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  className="object-cover filter contrast-125 transition-transform duration-700 ease-out group-hover:scale-105 group-hover:contrast-150"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/20 group-hover:via-black/20 transition-all duration-300" />

                {/* Subtle bottom caption */}
                <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 z-20">
                  <span className="text-[10px] font-mono tracking-widest text-neutral-300 md:text-neutral-400 uppercase bg-black/70 md:bg-black/60 backdrop-blur-xs px-2.5 py-1 border border-white/10">
                    {photo.caption}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Centered Large Headline Overlay & Description - Stacked cleanly on mobile, overlaid on desktop */}
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="order-1 relative md:absolute md:inset-0 z-20 flex flex-col items-center justify-center md:pointer-events-none px-5 py-12 sm:py-14 md:py-0 md:px-6 text-center border-b border-white/10 md:border-b-0"
        >
          <span className="text-[10px] sm:text-xs font-mono tracking-[0.25em] sm:tracking-[0.35em] uppercase text-neutral-300 mb-3 sm:mb-4 bg-white/5 md:bg-black/70 backdrop-blur-md px-4 sm:px-5 py-1.5 rounded-full border border-white/20 shadow-2xl">
            CRAFTED FOR STORYTELLERS
          </span>
          <h2 className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-sans font-black tracking-[0.12em] sm:tracking-[0.18em] uppercase text-white drop-shadow-[0_10px_30px_rgba(0,0,0,1)] mb-3 sm:mb-4">
            VISION CAMERAS
          </h2>
          <p className="max-w-xl text-xs sm:text-sm text-neutral-300 font-light leading-relaxed drop-shadow-md tracking-wide sm:tracking-wider">
            Engineered with timeless analog heritage and precision optics. Built for creators who see poetry in pure light and shadow.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
