// @ts-nocheck
'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

const bagVariants = [
    {
        id: 1,
        name: 'Monochrome Matte Messenger',
        image: '/products/Sony Alpha 7 Mirrorless Camera Front View.png',
        thumb: '/das.png',
        tag: 'SPECIAL EDITION',
        desc: 'Precision-engineered shock absorbing partitions protect your vintage lenses and camera body. Built with weather-resistant heavy duck canvas and genuine full-grain leather.',
    },
    {
        id: 2,
        name: 'Obsidian Canvas SLR Holster',
        image: '/duo.png',
        thumb: '/bagg.png',
        tag: 'LIMITED RUN',
        desc: 'Full grain leather accents with dual side quick-access camera compartments. Rugged brass hardware designed for field shoots.',
    },
    {
        id: 3,
        name: 'Pure Onyx Vintage Bag',
        image: '/duo.png',
        thumb: '/das.png',
        tag: 'STUDIO CRAFT',
        desc: 'Custom ballistic weatherproofing layered with soft microfiber lining to keep high-end mirrorless sensors and optics scratch-free.',
    },
];

export default function Banner() {
    const [selectedBag, setSelectedBag] = useState(bagVariants[0]);
    const [, setCartCount] = useState(0);

    return (
        <section className="relative w-full min-h-[620px] sm:min-h-[680px] md:h-screen md:min-h-[580px] md:max-h-[880px] flex flex-col justify-between overflow-hidden select-none bg-neutral-950 font-sans selection:bg-amber-500 selection:text-black pt-22 sm:pt-24 md:pt-0">
            {/* 1. Base Landscape Background */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/banner/Premium camera showroom with cameras and lenses.png"
                    alt="SUPA. FAST. Landscape Banner"
                    fill
                    priority
                    className="object-cover object-center filter contrast-[1.04] brightness-[0.98]"
                    sizes="100vw"
                />
                {/* Soft atmospheric gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-transparent to-black/20 pointer-events-none" />
            </div>

            {/* 2. Center Layer: Giant Typographic Elements & Centered Floating Device */}
            <div className="relative z-20 flex-1 flex flex-col justify-center items-center pointer-events-none md:translate-y-14 lg:translate-y-16">
                <div className="relative w-full max-w-7xl px-5 sm:px-8 flex flex-col md:flex-row justify-between md:items-center h-full">
                    {/* LEFT: "PIXEL" Big Bold Outlined Headline */}
                    <motion.div
                        initial={{ opacity: 0, x: -80 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                        className="relative md:absolute md:left-8 lg:left-14 md:top-6 lg:top-8 z-20 self-start md:self-auto"
                    >
                        <h1
                            className="text-[clamp(3.6rem,18vw,6.25rem)] md:text-[16vw] lg:text-[14vw] font-black leading-none tracking-tight select-none uppercase font-sans scale-y-[1.1] origin-top-left"
                            style={{
                                WebkitTextStroke: '2.5px rgba(255, 255, 255, 0.95)',
                                color: 'transparent',
                                textShadow: '0 8px 30px rgba(0,0,0,0.35)',
                            }}
                        >
                            PIXEL
                        </h1>
                    </motion.div>

                    {/* CENTER: Floating Device - Centered and Big */}
                    <motion.div
                        key={selectedBag.id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                        className="relative z-10 mx-auto flex items-center justify-center -my-3 sm:-my-4 md:my-0 md:-translate-y-2"
                    >
                        <motion.div
                            animate={{ y: [0, -10, 0] }}
                            transition={{ repeat: Infinity, duration: 4.8, ease: 'easeInOut' }}
                            className="relative w-[min(68vw,270px)] sm:w-[325px] md:w-[380px] lg:w-[430px] aspect-[270/255] sm:aspect-auto sm:h-[310px] md:h-[365px] lg:h-[410px] pointer-events-auto"
                        >
                            <Image
                                src={selectedBag.image}
                                alt={selectedBag.name}
                                fill
                                priority
                                className="object-contain filter drop-shadow-[0_25px_35px_rgba(0,0,0,0.65)] hover:scale-105 transition-transform duration-500"
                                sizes="(max-width: 768px) 325px, 430px"
                            />
                        </motion.div>
                    </motion.div>

                    {/* RIGHT: "Store." Big Serif Headline */}
                    <motion.div
                        initial={{ opacity: 0, x: 80 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
                        className="relative md:absolute md:right-8 lg:right-14 md:bottom-8 lg:bottom-12 z-20 self-end md:self-auto text-right"
                    >
                        <span
                            className="inline-block text-[clamp(4rem,19.5vw,7rem)] md:text-[18vw] lg:text-[15.5vw] font-serif italic font-normal leading-none tracking-tight select-none text-white/95 scale-y-[1.1] origin-bottom-right"
                            style={{
                                textShadow: '0 10px 40px rgba(0,0,0,0.5)',
                            }}
                        >
                            Store.
                        </span>
                    </motion.div>
                </div>
            </div>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.25 }}
                className="relative z-30 w-full px-5 sm:px-8 md:px-10 lg:px-12 pt-4 pb-8 sm:pb-10 md:pt-0 md:pb-16 lg:pb-18 md:pl-16 lg:pl-16"
            >
                <div className="max-w-md text-left">
                    <p className="text-xs sm:text-sm text-white/80 font-normal leading-relaxed drop-shadow">
                        Precision optics, mirrorless bodies, and flagship folding devices. Curated in Dubai for creators with authentic brand warranties and same-day express delivery.
                    </p>
                </div>
            </motion.div>
        </section>
    );
}
