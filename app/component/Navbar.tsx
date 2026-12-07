'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { PRODUCTS } from '../data/products';

interface NavbarProps {
    cartCount?: number;
}

export default function Navbar({ cartCount = 0 }: NavbarProps) {
    const pathname = usePathname();
    const router = useRouter();
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [showResults, setShowResults] = useState(false);
    const searchContainerRef = useRef<HTMLDivElement>(null);
    const searchInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                searchContainerRef.current &&
                !searchContainerRef.current.contains(event.target as Node)
            ) {
                setShowResults(false);
                setSearchOpen(false);
            }
        };
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setShowResults(false);
                setSearchOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, []);

    useEffect(() => {
        if (searchOpen) {
            const timer = setTimeout(() => {
                searchInputRef.current?.focus();
            }, 60);
            return () => clearTimeout(timer);
        }
    }, [searchOpen]);

    const filteredProducts = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        if (!q) return [];
        return PRODUCTS.filter(
            (product) =>
                product.name.toLowerCase().includes(q) ||
                product.categoryName.toLowerCase().includes(q) ||
                product.tagline.toLowerCase().includes(q)
        );
    }, [searchQuery]);

    const handleMagnifierClick = () => {
        if (searchOpen) {
            setShowResults(false);
            setSearchOpen(false);
            return;
        }
        setSearchOpen(true);
        setShowResults(Boolean(searchQuery.trim()));
    };

    const handleSearchSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (filteredProducts.length > 0) {
            const first = filteredProducts[0];
            setShowResults(false);
            setSearchOpen(false);
            router.push(`/products/${first.categorySlug}/${first.slug}`);
        }
    };

    const navLinks = [
        { name: 'Home', href: '/' },
        { name: 'Products', href: '/products', badge: 'Catalog' },
        { name: 'About', href: '/about' },
        { name: 'Contact', href: '/contact' },
    ];

    const isLinkActive = (href: string) => {
        if (href === '/') {
            return pathname === '/';
        }
        if (href.startsWith('/#')) {
            return false;
        }
        return pathname.startsWith(href);
    };

    return (
        <motion.header
            initial={{ y: -60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 flex flex-col items-center ${isScrolled
                ? 'bg-black/90 backdrop-blur-md border-b border-white/10 py-3 shadow-2xl'
                : 'bg-transparent py-4 border-b border-transparent'
                }`}
        >
            <div className="w-full max-w-7xl px-6 sm:px-8 lg:px-12 flex items-center justify-between relative">
                {/* Brand Logo - ALWAYS VISIBLE */}
                <Link href="/" className="flex items-center gap-3 group z-10">
                    <div className="relative w-14 h-12 sm:w-16 sm:h-14   flex items-center justify-center group-hover:scale-105 transition-all duration-200  overflow-hidden shrink-0">
                        <Image
                            src="/logo.png"
                            alt="Pixel Store Logo"
                            fill
                            sizes="64px"
                            priority
                            className="object-contain p-0.5"
                        />
                    </div>
                    <div className="flex flex-col">
                        <span
                            className={`text-lg md:text-xl font-sans tracking-[0.2em] font-extrabold transition-colors uppercase ${isScrolled
                                ? 'text-white group-hover:text-neutral-300'
                                : 'text-black group-hover:text-neutral-700'
                                }`}
                        >
                            PIXEL
                            <span
                                className={`font-light ml-1 transition-colors ${isScrolled ? 'text-neutral-400' : 'text-neutral-700'
                                    }`}
                            >
                                STORE
                            </span>
                        </span>
                        <span className="text-[9px] tracking-[0.25em] uppercase text-neutral-400 font-mono -mt-0.5">
                            Monochrome Studio
                        </span>
                    </div>
                </Link>

                {/* Navigation Capsule Pill (Centered floating capsule) */}
                <div className="absolute left-1/2 -translate-x-1/2 hidden md:block">
                    <nav className="flex items-center gap-1 bg-black/80 backdrop-blur-xl px-2 sm:px-3 py-1.5 rounded-full border border-white/15 shadow-2xl">
                        {navLinks.map((link) => {
                            const isActive = isLinkActive(link.href);
                            return (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className={`relative px-4 sm:px-5 py-2 text-xs font-bold tracking-wider uppercase transition-all duration-300 rounded-full flex items-center gap-1.5 ${isActive
                                        ? 'text-black bg-white shadow-lg'
                                        : 'text-neutral-300 hover:text-white hover:bg-white/10'
                                        }`}
                                >
                                    {link.name}
                                    {link.badge && (
                                        <span
                                            className={`text-[9px] px-1.5 py-0.5 rounded-full font-bold uppercase tracking-tight ${isActive ? 'bg-black text-white' : 'bg-white text-black'
                                                }`}
                                        >
                                            {link.badge}
                                        </span>
                                    )}
                                </Link>
                            );
                        })}
                    </nav>
                </div>

                {/* Right Action Icons: Search Input (expands left) + Magnifier Icon */}
                <div className="flex items-center gap-2 sm:gap-3 z-30">
                    <div ref={searchContainerRef} className="relative flex items-center justify-end">
                        <form
                            onSubmit={handleSearchSubmit}
                            className="flex items-center justify-end"
                        >
                            <AnimatePresence initial={false}>
                                {searchOpen && (
                                    <motion.div
                                        initial={{ width: 0, opacity: 0 }}
                                        animate={{ width: 'auto', opacity: 1 }}
                                        exit={{ width: 0, opacity: 0 }}
                                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                                        className="absolute right-11 top-0 z-40 overflow-hidden"
                                    >
                                        <div className="relative flex items-center">
                                            <input
                                                ref={searchInputRef}
                                                type="text"
                                                value={searchQuery}
                                                onFocus={() => {
                                                    if (searchQuery.trim()) setShowResults(true);
                                                }}
                                                onChange={(e) => {
                                                    const val = e.target.value;
                                                    setSearchQuery(val);
                                                    setShowResults(val.trim().length > 0);
                                                }}
                                                placeholder="Search product name..."
                                                aria-label="Search products"
                                                className="w-[min(16rem,calc(100vw-7.5rem))] sm:w-60 lg:w-64 h-9 pl-4 pr-8 rounded-full bg-black/95 backdrop-blur-xl border border-white/20 text-xs text-white placeholder:text-neutral-400 focus:outline-none focus:border-white/50 shadow-2xl transition-colors"
                                            />
                                            {searchQuery && (
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setSearchQuery('');
                                                        setShowResults(false);
                                                        searchInputRef.current?.focus();
                                                    }}
                                                    aria-label="Clear search"
                                                    className="absolute right-2.5 text-neutral-400 hover:text-white text-sm leading-none cursor-pointer"
                                                >
                                                    ×
                                                </button>
                                            )}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <button
                                type="button"
                                onClick={handleMagnifierClick}
                                aria-label="Search items"
                                aria-expanded={searchOpen}
                                className={`w-9 h-9 rounded-full border flex items-center justify-center transition-all cursor-pointer shrink-0 ${searchOpen
                                    ? 'bg-white text-black border-white shadow-lg'
                                    : 'bg-white/5 hover:bg-white/15 border-white/10 text-neutral-300 hover:text-white'
                                    }`}
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                    <circle cx="11" cy="11" r="7" />
                                    <path strokeLinecap="round" d="M21 21l-4.35-4.35" />
                                </svg>
                            </button>
                        </form>

                        {/* Searched Products Dropdown (only shown when user enters a query) */}
                        <AnimatePresence>
                            {searchOpen && showResults && searchQuery.trim().length > 0 && (
                                <motion.div
                                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                                    transition={{ duration: 0.18 }}
                                    className="absolute right-0 top-12 w-72 sm:w-80 rounded-2xl bg-neutral-950/95 backdrop-blur-xl border border-white/15 shadow-2xl overflow-hidden z-50"
                                >
                                    <div className="px-4 py-2.5 border-b border-white/10 flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-neutral-400">
                                        <span>Matching Products</span>
                                        <span>{filteredProducts.length}</span>
                                    </div>

                                    <div className="max-h-80 overflow-y-auto divide-y divide-white/5">
                                        {filteredProducts.length > 0 ? (
                                            filteredProducts.map((product) => (
                                                <Link
                                                    key={product.id}
                                                    href={`/products/${product.categorySlug}/${product.slug}`}
                                                    onClick={() => {
                                                        setSearchQuery(product.name);
                                                        setShowResults(false);
                                                        setSearchOpen(false);
                                                    }}
                                                    className="flex items-center gap-3 px-4 py-2.5 hover:bg-white/10 transition-colors group"
                                                >
                                                    <div className="relative w-10 h-10 rounded-lg bg-white overflow-hidden shrink-0 border border-white/10">
                                                        <Image
                                                            src={product.image}
                                                            alt={product.name}
                                                            fill
                                                            className="object-contain p-1"
                                                            sizes="40px"
                                                        />
                                                    </div>
                                                    <div className="min-w-0 flex-1">
                                                        <p className="text-xs font-semibold text-white truncate group-hover:text-white">
                                                            {product.name}
                                                        </p>
                                                        <p className="text-[11px] text-neutral-400 truncate">
                                                            {product.categoryName}
                                                        </p>
                                                    </div>
                                                    <span className="text-xs text-neutral-500 group-hover:text-white group-hover:translate-x-0.5 transition-all">
                                                        →
                                                    </span>
                                                </Link>
                                            ))
                                        ) : (
                                            <div className="px-4 py-6 text-center text-xs text-neutral-400">
                                                No products found for &ldquo;{searchQuery}&rdquo;
                                            </div>
                                        )}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Mobile Hamburger Button */}
                    <button
                        type="button"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="md:hidden w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex flex-col justify-center items-center gap-1.5 text-white transition-colors cursor-pointer"
                        aria-label="Toggle mobile menu"
                    >
                        <span
                            className={`h-0.5 w-5 bg-white rounded-full transition-transform ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''
                                }`}
                        />
                        <span
                            className={`h-0.5 w-4 bg-white rounded-full transition-opacity ${mobileMenuOpen ? 'opacity-0' : ''
                                }`}
                        />
                        <span
                            className={`h-0.5 w-5 bg-white rounded-full transition-transform ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''
                                }`}
                        />
                    </button>
                </div>
            </div>

            {/* Mobile Dropdown Menu */}
            {mobileMenuOpen && (
                <div className="md:hidden w-full mt-3 px-6 py-4 bg-black/95 backdrop-blur-xl border-b border-white/10 flex flex-col gap-3 shadow-2xl">
                    {navLinks.map((link) => {
                        const isActive = isLinkActive(link.href);
                        return (
                            <Link
                                key={link.name}
                                href={link.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className={`flex items-center justify-between py-2 text-sm font-medium tracking-wider uppercase border-b border-white/5 transition-colors ${isActive ? 'text-white font-bold' : 'text-neutral-300 hover:text-white'
                                    }`}
                            >
                                <span>{link.name}</span>
                                {link.badge && (
                                    <span
                                        className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${isActive ? 'bg-white text-black' : 'bg-neutral-800 text-neutral-300'
                                            }`}
                                    >
                                        {link.badge}
                                    </span>
                                )}
                            </Link>
                        );
                    })}
                    <div className="pt-2 flex items-center justify-between text-neutral-400 text-xs">
                        <span>Black & White Series</span>
                        <span className="text-white font-medium">Explore →</span>
                    </div>
                </div>
            )}
        </motion.header>
    );
}
