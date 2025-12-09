'use client';

import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function ContactPage() {
    return (
        <div className="min-h-screen bg-white pt-28 pb-20">
            <div className="container mx-auto px-6">

                {/* Header */}
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Get in Touch</h1>
                    <p className="text-gray-500">Visit our flagship store or reach out online.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-16">

                    {/* Contact Info */}
                    <div className="space-y-10">
                        <div className="flex items-start space-x-4">
                            <div className="bg-gray-100 p-3 rounded-full">
                                <MapPin size={24} className="text-black" />
                            </div>
                            <div>
                                <h3 className="font-serif text-xl font-bold mb-2">Flagship Store</h3>
                                <p className="text-gray-600 leading-relaxed">
                                    14b Admiralty Way, Lekki Phase 1,<br />
                                    Lagos, Nigeria.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start space-x-4">
                            <div className="bg-gray-100 p-3 rounded-full">
                                <Phone size={24} className="text-black" />
                            </div>
                            <div>
                                <h3 className="font-serif text-xl font-bold mb-2">Phone</h3>
                                <p className="text-gray-600">+234 816 323 4257</p>
                                <p className="text-gray-400 text-sm">Mon-Sat, 9am - 6pm</p>
                            </div>
                        </div>

                        <div className="flex items-start space-x-4">
                            <div className="bg-gray-100 p-3 rounded-full">
                                <Mail size={24} className="text-black" />
                            </div>
                            <div>
                                <h3 className="font-serif text-xl font-bold mb-2">Email</h3>
                                <p className="text-gray-600">hello@zuvaco.com</p>
                                <p className="text-gray-600">orders@zuvaco.com</p>
                            </div>
                        </div>
                    </div>

                    {/* Map Placeholder (Or Simple Form) */}
                    <div className="h-[400px] w-full bg-gray-200 relative">
                        {/* In a real app, embed Google Maps iframe here */}
                        <div className="absolute inset-0 flex items-center justify-center text-gray-400 uppercase tracking-widest font-bold">
                            Google Map Embed
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}