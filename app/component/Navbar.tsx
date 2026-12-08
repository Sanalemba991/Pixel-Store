'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { CATEGORIES, PRODUCTS } from '../data/products';

interface NavbarProps {
    cartCount?: number;
}

export default function Navbar({ cartCount = 0 }: NavbarProps) {
    void cartCount;
    const pathname = usePathname();
    const router = useRouter();
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [productsOpen, setProductsOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [showResults, setShowResults] = useState(false);
    const searchContainerRef = useRef<HTMLDivElement>(null);
    const searchInputRef = useRef<HTMLInputElement>(null);
    const productsDropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        handleScroll();
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            const target = event.target as Node;
            if (
                searchContainerRef.current &&
                !searchContainerRef.current.contains(target)
            ) {
                setShowResults(false);
                setSearchOpen(false);
            }
            if (
                productsDropdownRef.current &&
                !productsDropdownRef.current.contains(target)
            ) {
                setProductsOpen(false);
            }
        };
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setShowResults(false);
                setSearchOpen(false);
                setProductsOpen(false);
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
        { name: 'Products', href: '/products', hasDropdown: true },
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
            className="fixed top-0 left-0 right-0 z-50 w-full px-4 sm:px-6 lg:px-10 pt-4 sm:pt-5 flex flex-col items-center pointer-events-none"
        >
            <div
                className={`pointer-events-auto relative w-full max-w-7xl rounded-2xl border transition-all duration-300 px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between ${isScrolled
                    ? 'bg-[#3f3d3b]/85 backdrop-blur-xl border-white/20 shadow-[0_12px_40px_rgba(0,0,0,0.45)]'
                    : 'bg-[#4f4d4b]/65 backdrop-blur-xl border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.3)]'
                    }`}
            >
                {/* Brand Logo */}
                <Link
                    href="/"
                    className="flex items-center gap-2.5 sm:gap-3 group z-10 shrink-0"
                >
                    <div className="relative w-8 h-7 sm:w-9 sm:h-8 flex items-center justify-center group-hover:scale-105 transition-transform duration-200 overflow-hidden shrink-0">
                        <Image
                            src="/logo.png"
                            alt="Pixel Store Logo"
                            fill
                            sizes="36px"
                            priority
                            className="object-contain"
                        />
                    </div>
                    <div className="flex flex-col leading-none">
                        <span className="text-xs sm:text-sm md:text-[15px] font-sans tracking-[0.22em] font-semibold transition-colors uppercase text-white group-hover:text-white/85">
                            PIXEL
                            <span className="font-light ml-1.5 text-white/75">
                                STORE
                            </span>
                        </span>
                        <span className="text-[7px] sm:text-[8px] tracking-[0.26em] uppercase font-mono text-white/60 mt-1">
                            Monochrome Studio
                        </span>
                    </div>
                </Link>

                {/* Center Navigation Links */}
                <nav
                    aria-label="Primary"
                    className="hidden md:flex items-center gap-7 lg:gap-9"
                >
                    {navLinks.map((link) => {
                        const isActive = isLinkActive(link.href);

                        if (link.hasDropdown) {
                            return (
                                <div
                                    key={link.name}
                                    ref={productsDropdownRef}
                                    className="relative flex items-center"
                                    onMouseEnter={() => setProductsOpen(true)}
                                    onMouseLeave={() => setProductsOpen(false)}
                                >
                                    <div className="relative flex items-center gap-1 py-1">
                                        <Link
                                            href={link.href}
                                            onClick={() => setProductsOpen(false)}
                                            className={`text-[13px] lg:text-sm tracking-wide transition-colors duration-200 ${isActive
                                                ? 'text-white font-medium'
                                                : 'text-white/80 hover:text-white font-normal'
                                                }`}
                                        >
                                            {link.name}
                                        </Link>
                                        <button
                                            type="button"
                                            onClick={() => setProductsOpen((prev) => !prev)}
                                            aria-label="Toggle products categories"
                                            aria-expanded={productsOpen}
                                            className="text-white/75 hover:text-white transition-transform duration-200 cursor-pointer p-0.5"
                                        >
                                            <svg
                                                className={`w-3.5 h-3.5 transition-transform duration-200 ${productsOpen ? 'rotate-180' : ''}`}
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="1.8"
                                                viewBox="0 0 24 24"
                                            >
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 9l6 6 6-6" />
                                            </svg>
                                        </button>
                                        {isActive && (
                                            <span className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-white rounded-full" />
                                        )}
                                    </div>

                                    <AnimatePresence>
                                        {productsOpen && (
                                            <motion.div
                                                initial={{ opacity: 0, y: 8, scale: 0.98 }}
                                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                                exit={{ opacity: 0, y: 6, scale: 0.98 }}
                                                transition={{ duration: 0.16 }}
                                                className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-64 z-50"
                                            >
                                                <div className="rounded-2xl bg-neutral-950/95 backdrop-blur-xl border border-white/15 shadow-2xl overflow-hidden py-1.5">
                                                    <Link
                                                        href="/products"
                                                        onClick={() => setProductsOpen(false)}
                                                        className="flex items-center justify-between px-4 py-2.5 text-xs font-medium text-white hover:bg-white/10 transition-colors border-b border-white/10"
                                                    >
                                                        <span>All Products</span>
                                                        <span className="text-[10px] font-mono text-white/50 uppercase">Catalog</span>
                                                    </Link>
                                                    {CATEGORIES.map((category) => (
                                                        <Link
                                                            key={category.slug}
                                                            href={`/products/${category.slug}`}
                                                            onClick={() => setProductsOpen(false)}
                                                            className="flex items-center justify-between px-4 py-2 text-xs text-white/80 hover:text-white hover:bg-white/10 transition-colors"
                                                        >
                                                            <span>{category.name}</span>
                                                            <span className="text-[10px] text-white/40">{category.itemCount}</span>
                                                        </Link>
                                                    ))}
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            );
                        }

                        return (
                            <Link
                                key={link.name}
                                href={link.href}
                                className={`relative py-1 text-[13px] lg:text-sm tracking-wide transition-colors duration-200 ${isActive
                                    ? 'text-white font-medium'
                                    : 'text-white/80 hover:text-white font-normal'
                                    }`}
                            >
                                {link.name}
                                {isActive && (
                                    <span className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-white rounded-full" />
                                )}
                            </Link>
                        );
                    })}
                </nav>

                {/* Right Action Icons: Search, WhatsApp, Phone, Email (+ Mobile Menu) */}
                <div className="flex items-center gap-4 sm:gap-5 z-30">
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
                                        className="absolute right-8 top-1/2 -translate-y-1/2 z-40 overflow-hidden"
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
                                                placeholder="Search products..."
                                                aria-label="Search products"
                                                className="w-[min(15rem,calc(100vw-8rem))] sm:w-60 lg:w-64 h-9 pl-4 pr-8 rounded-full bg-neutral-950/95 backdrop-blur-xl border border-white/25 text-xs text-white placeholder:text-white/50 focus:outline-none focus:border-white/60 shadow-2xl transition-colors"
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
                                                    className="absolute right-2.5 text-white/60 hover:text-white text-sm leading-none cursor-pointer"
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
                                className={`p-1 transition-colors cursor-pointer shrink-0 ${searchOpen
                                    ? 'text-white'
                                    : 'text-white/80 hover:text-white'
                                    }`}
                            >
                                <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24">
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

                    {/* WhatsApp */}
                    <a
                        href="https://wa.me/971569165676"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Chat on WhatsApp"
                        className="hidden sm:inline-flex p-1 text-white/80 hover:text-green-300 transition-colors"
                    >
                        <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                            <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
                            <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
                        </svg>
                    </a>

                    {/* Phone */}
                    <a
                        href="tel:+971569165676"
                        aria-label="Call Pixel Store"
                        className="hidden sm:inline-flex p-1 text-white/80 hover:text-blue-300 transition-colors"
                    >
                        <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                        </svg>
                    </a>

                    {/* Email */}
                    <a
                        href="mailto:sales1@pixelstoredubai.com"
                        aria-label="Email Pixel Store"
                        className="hidden sm:inline-flex p-1 text-white/80 hover:text-blue-300 transition-colors"
                    >
                        <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                            <rect width="20" height="16" x="2" y="4" rx="2" />
                            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                        </svg>
                    </a>

                    {/* Mobile Hamburger Button */}
                    <button
                        type="button"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="md:hidden w-8 h-8 rounded-lg flex flex-col justify-center items-center gap-1.5 text-white transition-colors cursor-pointer"
                        aria-label="Toggle mobile menu"
                        aria-expanded={mobileMenuOpen}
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
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.2 }}
                        className="pointer-events-auto md:hidden w-full max-w-7xl mt-2.5 px-6 py-4 rounded-2xl bg-black/90 backdrop-blur-xl border border-white/15 flex flex-col gap-3 shadow-2xl"
                    >
                        {navLinks.map((link) => {
                            const isActive = isLinkActive(link.href);
                            return (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className={`flex items-center justify-between py-2 text-sm tracking-wide border-b border-white/10 transition-colors ${isActive ? 'text-white font-semibold' : 'text-white/75 hover:text-white'
                                        }`}
                                >
                                    <span>{link.name}</span>
                                    {isActive && (
                                        <span className="w-1.5 h-1.5 rounded-full bg-white" />
                                    )}
                                </Link>
                            );
                        })}
                        <div className="pt-2 flex items-center justify-between text-white/75">
                            <span className="text-xs font-mono tracking-wider uppercase text-white/50">
                                Direct Contact
                            </span>
                            <div className="flex items-center gap-4">
                                <a
                                    href="https://wa.me/971569165676"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Chat on WhatsApp"
                                    className="hover:text-white transition-colors"
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                                        <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
                                        <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
                                    </svg>
                                </a>
                                <a
                                    href="tel:+971569165676"
                                    aria-label="Call Pixel Store"
                                    className="hover:text-white transition-colors"
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                                    </svg>
                                </a>
                                <a
                                    href="mailto:sales1@pixelstoredubai.com"
                                    aria-label="Email Pixel Store"
                                    className="hover:text-white transition-colors"
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                                        <rect width="20" height="16" x="2" y="4" rx="2" />
                                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                                    </svg>
                                </a>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.header>
    );
}
