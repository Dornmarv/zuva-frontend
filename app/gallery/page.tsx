'use client';

import React from 'react';
import Image from 'next/image';

const LOOKS = [
    { id: 1, src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&q=80", span: "row-span-2" },
    { id: 2, src: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800&q=80", span: "row-span-1" },
    { id: 3, src: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=80", span: "row-span-1" },
    { id: 4, src: "https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?w=800&q=80", span: "row-span-2" },
    { id: 5, src: "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?w=800&q=80", span: "row-span-1" },
    { id: 6, src: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80", span: "row-span-2" },
];

export default function GalleryPage() {
    return (
        <div className="min-h-screen bg-white pt-24 pb-20">
            <div className="container mx-auto px-6 mb-16 text-center">
                <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">The Lookbook</h1>
                <p className="text-gray-500 max-w-xl mx-auto">
                    A visual diary of our latest campaigns, runway moments, and the Zuva woman in her element.
                </p>
            </div>

            {/* Masonry Grid */}
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[300px]">
                    {LOOKS.map((look, index) => (
                        <div key={look.id} className={`relative group overflow-hidden ${look.span}`}>
                            <Image
                                src={look.src}
                                alt={`Zuva Look ${index + 1}`}
                                fill
                                className="object-cover transition-transform duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0"
                            />
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}