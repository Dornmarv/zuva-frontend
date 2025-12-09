'use client';

import React from 'react';
import Image from 'next/image';
import { Calendar, CheckCircle } from 'lucide-react';

export default function BespokePage() {
    return (
        <div className="min-h-screen flex flex-col md:flex-row">

            {/* Left: Visuals & Info */}
            <div className="w-full md:w-5/12 bg-stone-900 text-white relative flex flex-col justify-between p-10 md:p-16">
                <div className="z-10 mt-20">
                    <h4 className="text-yellow-500 uppercase tracking-widest text-xs font-bold mb-4">The Atelier</h4>
                    <h1 className="text-5xl md:text-6xl font-serif mb-6">Bespoke <br /> Tailoring</h1>
                    <p className="text-gray-400 leading-relaxed mb-8 max-w-md">
                        From bridal masterpieces to red carpet statements, our bespoke service offers a collaborative journey to create a garment that is exclusively yours.
                    </p>

                    <div className="space-y-4">
                        <div className="flex items-center space-x-4">
                            <CheckCircle className="text-yellow-500" size={20} />
                            <span className="text-sm tracking-wide">One-on-one Design Consultation</span>
                        </div>
                        <div className="flex items-center space-x-4">
                            <CheckCircle className="text-yellow-500" size={20} />
                            <span className="text-sm tracking-wide">Premium Fabric Sourcing</span>
                        </div>
                        <div className="flex items-center space-x-4">
                            <CheckCircle className="text-yellow-500" size={20} />
                            <span className="text-sm tracking-wide">3-Step Fitting Process</span>
                        </div>
                    </div>
                </div>

                {/* Background Image Overlay */}
                <div className="absolute inset-0 z-0 opacity-20">
                    <Image
                        src="/aso-ebi.jpg"
                        alt="Zuva Workshop"
                        fill
                        className="object-cover"
                    />
                </div>
            </div>

            {/* Right: The Booking Form */}
            <div className="w-full md:w-7/12 bg-white flex items-center justify-center p-8 md:p-20 pt-28">
                <div className="w-full max-w-lg">
                    <h2 className="text-3xl font-serif text-gray-900 mb-2">Request a Consultation</h2>
                    <p className="text-gray-500 text-sm mb-10">Please fill out the form below. Our team will contact you within 24 hours.</p>

                    <form className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-xs uppercase font-bold text-gray-400 tracking-widest">First Name</label>
                                <input type="text" className="w-full border-b border-gray-300 py-2 focus:border-black outline-none transition-colors" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs uppercase font-bold text-gray-400 tracking-widest">Last Name</label>
                                <input type="text" className="w-full border-b border-gray-300 py-2 focus:border-black outline-none transition-colors" />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs uppercase font-bold text-gray-400 tracking-widest">Email Address</label>
                            <input type="email" className="w-full border-b border-gray-300 py-2 focus:border-black outline-none transition-colors" />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-xs uppercase font-bold text-gray-400 tracking-widest">Event Date</label>
                                <div className="flex items-center border-b border-gray-300 py-2">
                                    <Calendar size={16} className="text-gray-400 mr-2" />
                                    <input type="date" className="w-full outline-none bg-transparent text-gray-700" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs uppercase font-bold text-gray-400 tracking-widest">Budget Range (₦)</label>
                                <select className="w-full border-b border-gray-300 py-2 bg-transparent outline-none">
                                    <option>Select Range</option>
                                    <option>₦150k - ₦300k</option>
                                    <option>₦300k - ₦600k</option>
                                    <option>₦600k - ₦1M+</option>
                                    <option>Undecided</option>
                                </select>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs uppercase font-bold text-gray-400 tracking-widest">Tell us about your vision</label>
                            <textarea rows={4} className="w-full border border-gray-300 p-4 text-sm focus:border-black outline-none transition-colors" placeholder="Type of garment, colors, or style inspirations..."></textarea>
                        </div>

                        <button type="button" className="w-full bg-black text-white text-xs font-bold uppercase py-4 tracking-widest hover:bg-yellow-600 transition-colors mt-4">
                            Submit Request
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}