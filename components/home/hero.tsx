'use client';

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

const Hero = () => {
    return (
        <section className="relative h-screen flex items-center justify-center overflow-hidden">
            {/* Background Image/Video Placeholder */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-black/40 z-10" /> {/* Dark Overlay */}
                <Image
                    src="/zuva-hero-image.png"
                    alt="Zuva Fashion Hero"
                    fill
                    className="object-cover"
                    priority
                />
            </div>

            {/* Content */}
            <div className="relative z-20 text-center text-white px-4">
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-sm md:text-base uppercase tracking-[0.3em] mb-4"
                >
                    Redefining African Luxury
                </motion.h2>
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="text-5xl md:text-7xl font-serif font-bold mb-8"
                >
                    The Art of Elegance
                </motion.h1>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="flex flex-col md:flex-row gap-4 justify-center"
                >
                    <Link href="/shop" className="px-8 py-3 bg-white text-black text-xs font-bold uppercase tracking-widest hover:bg-yellow-500 hover:text-white transition-all">
                        Shop Collections
                    </Link>
                    <Link href="/bespoke" className="px-8 py-3 border border-white text-white text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all">
                        Book Consultation
                    </Link>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;