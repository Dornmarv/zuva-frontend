'use client';

import { useEffect, useState } from "react";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppDispatch, useAppSelector } from '@/lib/hooks';
import { toggleCart } from '@/lib/features/cart-slice';

const Navbar = () => {
    const pathname = usePathname();
    const dispatch = useAppDispatch();
    const cartItems = useAppSelector((state) => state.cart.items);
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    // Check if current page is home
    const isHomePage = pathname === '/';

    // Handle scroll effect for transparent to solid navbar
    useEffect(() => {
        const handleScroll = () => {
            if (isHomePage) {
                setScrolled(window.scrollY > 50);
            } else {
                setScrolled(true); // Always solid on non-home pages
            }
        };

        // Set initial state based on page and scroll position
        handleScroll();

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [isHomePage]);

    const navLinks = [
        { name: 'Home', href: '/' },
        { name: 'Collections', href: '/shop' },
        { name: 'Bespoke', href: '/bespoke' },
        { name: 'The Brand', href: '/contact' },
    ];

    const handleCartClick = () => {
        dispatch(toggleCart(true));
    };

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-4' : 'bg-transparent py-6'}`}>
            <div className="container mx-auto px-6 flex justify-between items-center">
                {/* Logo */}
                <Link href="/" className={`text-2xl font-serif tracking-widest font-bold ${scrolled ? 'text-black' : 'text-white'}`}>
                    ZUVA
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex space-x-8">
                    {navLinks.map((link) => (
                        <Link key={link.name} href={link.href} className={`uppercase text-xs tracking-widest hover:text-yellow-600 transition-colors ${scrolled ? 'text-gray-800' : 'text-gray-200'}`}>
                            {link.name}
                        </Link>
                    ))}
                </div>

                {/* Icons & Mobile Toggle */}
                <div className="flex items-center space-x-6">
                    <button
                        onClick={handleCartClick}
                        className={`hidden md:block relative ${scrolled ? 'text-black' : 'text-white'}`}
                    >
                        <ShoppingBag size={20} />
                        {cartItems.length > 0 && (
                            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                                {cartItems.length}
                            </span>
                        )}
                    </button>
                    <button onClick={() => setIsOpen(!isOpen)} className={`md:hidden ${scrolled ? 'text-black' : 'text-white'}`}>
                        {isOpen ? <X /> : <Menu />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="absolute top-full left-0 w-full bg-white shadow-lg md:hidden flex flex-col items-center py-10 space-y-6"
                    >
                        {navLinks.map((link) => (
                            <Link key={link.name} href={link.href} className="text-xl font-serif text-gray-800" onClick={() => setIsOpen(false)}>
                                {link.name}
                            </Link>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;