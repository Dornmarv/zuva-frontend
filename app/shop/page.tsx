'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, ChevronDown, Search } from 'lucide-react';
import { useAppDispatch } from '@/lib/hooks';
import { addToCart } from '@/lib/features/cart-slice';

// 1. Define Interfaces
interface Product {
    id: number;
    name: string;
    price: number;
    category: string;
    image: string;
    tag?: string;
}

// Mock Data
const PRODUCTS: Product[] = [
    /*  { id: 1, name: "The Zaria Silk Set", price: 120000, category: "Two-Piece", image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800&q=80", tag: "New" }, */
    { id: 2, name: "Lagos Night Gown", price: 85000, category: "Dresses", image: "/ankara-1.jpg", tag: "New" },
    { id: 3, name: "Ebony Corset Top", price: 45000, category: "Tops", image: "/ankara-2.jpg", tag: "Bestseller" },
    { id: 4, name: "Ivory Wide Leg Pants", price: 55000, category: "Bottoms", image: "/ankara-3.jpg" },
    { id: 5, name: "Royal Blue Agbada", price: 150000, category: "Traditional", image: "/aso-ebi.jpg", tag: "Limited" },
    { id: 6, name: "Sunset Maxi Dress", price: 95000, category: "Dresses", image: "/zuva-banner.jpg" },
];

const CATEGORIES = ["All", "Dresses", "Two-Piece", "Tops", "Bottoms", "Traditional"];

export default function ShopPage() {
    const dispatch = useAppDispatch();
    const [activeCategory, setActiveCategory] = useState("All");

    // Filter Logic
    const filteredProducts = activeCategory === "All"
        ? PRODUCTS
        : PRODUCTS.filter(p => p.category === activeCategory);

    // Helper to handle Quick Add
    const handleQuickAdd = (e: React.MouseEvent, product: Product) => {
        e.preventDefault();
        e.stopPropagation();

        // Dispatch Redux Action
        dispatch(addToCart({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1,
            size: 'M' // Default
        }));
    };

    return (
        <div className="min-h-screen bg-white pt-24 pb-20">

            {/* 1. Header & Controls */}
            <div className="container mx-auto px-6 mb-12">
                <h1 className="text-4xl md:text-5xl font-serif font-bold text-center mb-6">
                    Ready to Wear
                </h1>
                <p className="text-gray-500 text-center max-w-2xl mx-auto mb-12">
                    Explore our collection of handcrafted pieces, designed for the modern woman who embraces elegance and heritage.
                </p>

                {/* Filter Bar */}
                <div className="flex flex-col md:flex-row justify-between items-center border-b border-gray-100 pb-4 gap-4">

                    {/* Categories (Desktop) */}
                    <div className="hidden md:flex space-x-8 overflow-x-auto">
                        {CATEGORIES.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`text-sm uppercase tracking-widest pb-2 transition-colors ${activeCategory === cat
                                    ? 'border-b-2 border-black text-black font-bold'
                                    : 'text-gray-400 hover:text-gray-800'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    {/* Mobile Category Dropdown */}
                    <div className="md:hidden w-full relative group">
                        <button className="flex items-center justify-between w-full border border-gray-200 px-4 py-3 text-sm uppercase font-bold">
                            {activeCategory} <ChevronDown size={16} />
                        </button>
                        {/* Simple Mobile Dropdown Implementation */}
                        <div className="hidden group-focus-within:block absolute top-full left-0 w-full bg-white border border-gray-200 z-20 shadow-lg">
                            {CATEGORIES.map(cat => (
                                <button
                                    key={cat}
                                    onClick={() => setActiveCategory(cat)}
                                    className="block w-full text-left px-4 py-3 text-sm hover:bg-gray-50 border-b border-gray-100"
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Sort / Search */}
                    <div className="flex items-center space-x-6">
                        <div className="flex items-center space-x-2 border-b border-gray-200 pb-1">
                            <Search size={16} className="text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search..."
                                className="outline-none text-sm w-24 focus:w-40 transition-all"
                            />
                        </div>
                        <button className="flex items-center text-sm text-gray-500 hover:text-black">
                            <Filter size={16} className="mr-2" /> Filter
                        </button>
                    </div>
                </div>
            </div>

            {/* 2. Product Grid */}
            <div className="container mx-auto px-6">
                <motion.div
                    layout
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-12"
                >
                    <AnimatePresence>
                        {filteredProducts.map((product) => (
                            // LINK TO THE DETAIL PAGE
                            <Link href={`/shop/${product.id}`} key={product.id}>
                                <motion.div
                                    layout
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="group cursor-pointer block"
                                >
                                    {/* Image Container */}
                                    <div className="relative aspect-[3/4] bg-gray-100 overflow-hidden mb-4">
                                        {product.tag && (
                                            <span className="absolute top-4 left-4 bg-black text-white text-[10px] uppercase font-bold px-2 py-1 z-10">
                                                {product.tag}
                                            </span>
                                        )}

                                        <Image
                                            src={product.image}
                                            alt={product.name}
                                            fill
                                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                                        />

                                        {/* Add to Cart Overlay */}
                                        <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-20">
                                            <button
                                                onClick={(e) => handleQuickAdd(e, product)}
                                                className="w-full bg-white text-black text-xs font-bold uppercase py-3 shadow-lg hover:bg-black hover:text-white transition-colors"
                                            >
                                                Add to Bag
                                            </button>
                                        </div>
                                    </div>

                                    {/* Info */}
                                    <div className="text-center md:text-left">
                                        <h3 className="font-serif text-lg text-gray-900 group-hover:text-yellow-700 transition-colors">
                                            {product.name}
                                        </h3>
                                        <p className="text-gray-500 text-sm mt-1">
                                            ₦{product.price.toLocaleString()}
                                        </p>
                                    </div>
                                </motion.div>
                            </Link>
                        ))}
                    </AnimatePresence>
                </motion.div>

                {filteredProducts.length === 0 && (
                    <div className="text-center py-20">
                        <p className="text-gray-400">No products found in this category.</p>
                    </div>
                )}

                <div className="flex justify-center mt-20">
                    <button className="border border-black px-10 py-3 text-xs font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-all">
                        Load More
                    </button>
                </div>
            </div>
        </div>
    );
}