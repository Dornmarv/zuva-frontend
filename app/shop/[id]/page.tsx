'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Minus, Plus, Heart, Share2, ChevronDown, MessageCircle } from 'lucide-react';

// --- 1. TypeScript Interfaces ---

interface Product {
    id: string;
    name: string;
    price: number;
    description: string;
    images: string[];
    sizes: string[];
    details: {
        fabric: string;
        care: string;
        fit: string;
    };
}

// --- 2. Mock Data (Ideally fetched from backend/CMS) ---
const MOCK_PRODUCT: Product = {
    id: '1',
    name: "Contemporary Ankara Set",
    price: 120000,
    description: "Crafted from the finest mulberry silk, the Zaria two-piece ankara set embodies effortless luxury. Featuring a relaxed fit blouse with mother-of-pearl buttons and flowing wide-leg trousers, it is designed for the woman who commands attention without speaking.",
    images: [
        "/ankara-1.jpg",
        "/ankara-4.jpg",
        "/ankara-5.jpg",


    ],
    sizes: ["UK 8", "UK 10", "UK 12", "UK 14", "UK 16", "Custom"],
    details: {
        fabric: "100% Mulberry Silk",
        care: "Dry Clean Only",
        fit: "True to size. Model is 5'10\" and wears UK 8."
    }
};

// --- 3. Helper Component: Accordion ---
const Accordion = ({ title, children }: { title: string; children: React.ReactNode }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="border-b border-gray-200 py-4">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex justify-between items-center w-full text-left group"
            >
                <span className="text-sm font-bold uppercase tracking-widest text-gray-800 group-hover:text-black">{title}</span>
                <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                >
                    <ChevronDown size={16} />
                </motion.div>
            </button>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                    >
                        <div className="pt-4 text-sm text-gray-500 leading-relaxed">
                            {children}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

// --- 4. Main Component ---
export default function ProductPage() {
    const params = useParams(); // Get the ID from URL (e.g., /shop/123)
    const product = MOCK_PRODUCT; // In real app, fetchProduct(params.id)

    const [selectedSize, setSelectedSize] = useState<string | null>(null);
    const [selectedImage, setSelectedImage] = useState(0);
    const [quantity, setQuantity] = useState(1);

    const handleAddToCart = () => {
        if (!selectedSize) {
            alert("Please select a size."); // Replace with a nice Toast notification later
            return;
        }
        console.log(`Added ${product.name} (Size: ${selectedSize}, Qty: ${quantity}) to cart.`);
    };

    return (
        <div className="min-h-screen bg-white pt-24 pb-20">

            <div className="container mx-auto px-6">
                {/* Breadcrumb */}
                <div className="text-xs text-gray-400 mb-8 uppercase tracking-widest">
                    Home / Shop / <span className="text-black font-bold">{product.name}</span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

                    {/* LEFT: Image Gallery (Stick on Scroll) */}
                    <div className="lg:col-span-7 flex flex-col-reverse lg:flex-row gap-4">

                        {/* Thumbnails (Vertical on Desktop, Horizontal on Mobile) */}
                        <div className="flex lg:flex-col gap-4 overflow-x-auto lg:overflow-visible scrollbar-hide">
                            {product.images.map((img, idx) => (
                                <div
                                    key={idx}
                                    onClick={() => setSelectedImage(idx)}
                                    className={`relative w-20 h-24 lg:w-24 lg:h-32 flex-shrink-0 cursor-pointer border-2 transition-all ${selectedImage === idx ? 'border-black' : 'border-transparent'}`}
                                >
                                    <Image src={img} alt="Thumbnail" fill className="object-cover" />
                                </div>
                            ))}
                        </div>

                        {/* Main Image */}
                        <div className="relative flex-1 aspect-[3/4] bg-gray-100">
                            <Image
                                src={product.images[selectedImage]}
                                alt={product.name}
                                fill
                                className="object-cover"
                                priority
                            />
                        </div>
                    </div>

                    {/* RIGHT: Product Details (Sticky) */}
                    <div className="lg:col-span-5 relative">
                        <div className="sticky top-28">

                            {/* Header */}
                            <div className="mb-8 border-b border-gray-100 pb-8">
                                <div className="flex justify-between items-start">
                                    <h1 className="text-3xl font-serif text-gray-900 mb-2">{product.name}</h1>
                                    <button className="text-gray-400 hover:text-red-500 transition-colors">
                                        <Heart size={24} />
                                    </button>
                                </div>
                                <p className="text-xl text-gray-600 font-medium">₦{product.price.toLocaleString()}</p>
                            </div>

                            {/* Description */}
                            <p className="text-gray-500 text-sm leading-7 mb-8">
                                {product.description}
                            </p>

                            {/* Selectors */}
                            <div className="space-y-6 mb-8">

                                {/* Size */}
                                <div>
                                    <div className="flex justify-between mb-2">
                                        <span className="text-xs uppercase font-bold tracking-widest text-gray-800">Size</span>
                                        <button className="text-xs underline text-gray-500 hover:text-black">Size Guide</button>
                                    </div>
                                    <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
                                        {product.sizes.map((size) => (
                                            <button
                                                key={size}
                                                onClick={() => setSelectedSize(size)}
                                                className={`py-3 text-xs border transition-all ${selectedSize === size
                                                    ? 'bg-black text-white border-black'
                                                    : 'bg-white text-gray-600 border-gray-200 hover:border-black'
                                                    }`}
                                            >
                                                {size}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Quantity */}
                                <div>
                                    <span className="text-xs uppercase font-bold tracking-widest text-gray-800 block mb-2">Quantity</span>
                                    <div className="flex items-center w-32 border border-gray-200">
                                        <button
                                            onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                            className="p-3 hover:bg-gray-50"
                                        >
                                            <Minus size={16} />
                                        </button>
                                        <div className="flex-1 text-center text-sm">{quantity}</div>
                                        <button
                                            onClick={() => setQuantity(quantity + 1)}
                                            className="p-3 hover:bg-gray-50"
                                        >
                                            <Plus size={16} />
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="flex flex-col gap-3 mb-10">
                                <button
                                    onClick={handleAddToCart}
                                    className="w-full bg-black text-white py-4 uppercase text-xs font-bold tracking-widest hover:bg-stone-800 transition-colors"
                                >
                                    Add to Shopping Bag
                                </button>
                                <div className="grid grid-cols-2 gap-3">
                                    <button className="flex items-center justify-center border border-gray-200 py-4 uppercase text-xs font-bold tracking-widest hover:border-black transition-colors">
                                        <Share2 size={16} className="mr-2" /> Share
                                    </button>
                                    <a
                                        href="https://wa.me/234XXXXXXXX"
                                        target="_blank"
                                        rel="noreferrer"
                                        className="flex items-center justify-center bg-green-600 text-white py-4 uppercase text-xs font-bold tracking-widest hover:bg-green-700 transition-colors"
                                    >
                                        <MessageCircle size={16} className="mr-2" /> WhatsApp
                                    </a>
                                </div>
                            </div>

                            {/* Accordion Details */}
                            <div className="border-t border-gray-200">
                                <Accordion title="Fabric & Care">
                                    <p className="mb-2"><strong>Material:</strong> {product.details.fabric}</p>
                                    <p><strong>Care:</strong> {product.details.care}</p>
                                </Accordion>
                                <Accordion title="Delivery & Returns">
                                    <p>
                                        <strong>Lagos Delivery:</strong> 1-3 working days.<br />
                                        <strong>Nationwide:</strong> 3-5 working days.<br />
                                        <strong>International:</strong> 7-10 working days via DHL.
                                    </p>
                                </Accordion>
                                <Accordion title="Bespoke Options">
                                    <p>Love this style but want it in a different color or custom fit? <a href="/bespoke" className="underline text-black">Contact our atelier</a> to commission a custom version.</p>
                                </Accordion>
                            </div>

                        </div>
                    </div>
                </div>

                {/* RELATED PRODUCTS SECTION */}
                <div className="mt-32">
                    <h3 className="text-2xl font-serif font-bold text-center mb-10">You May Also Like</h3>
                    {/* You can reuse the grid from ShopPage here */}
                    <div className="text-center text-gray-400 text-sm">
                        [Related Products Component Placeholder]
                    </div>
                </div>
            </div>
        </div>
    );
}