'use client';

import React from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, ShoppingBag } from 'lucide-react';

// Redux Imports
import { useAppSelector, useAppDispatch } from '@/lib/hooks';
import { toggleCart, removeFromCart, selectCartTotal } from '@/lib/features/cart-slice';

export default function CartDrawer() {
    const dispatch = useAppDispatch();
    const { items, isOpen } = useAppSelector((state) => state.cart);
    const cartTotal = useAppSelector(selectCartTotal);

    const closeCart = () => dispatch(toggleCart(false));

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={closeCart}
                        className="fixed inset-0 bg-black/50 z-[60] backdrop-blur-sm"
                    />

                    {/* Drawer */}
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'tween', duration: 0.3 }}
                        className="fixed top-0 right-0 h-full w-full md:w-[450px] bg-white z-[70] shadow-2xl flex flex-col"
                    >
                        {/* Header */}
                        <div className="px-6 py-6 border-b border-gray-100 flex justify-between items-center bg-white">
                            <h2 className="text-xl font-serif font-bold flex items-center">
                                Shopping Bag <span className="ml-2 text-sm font-sans text-gray-500">({items.length})</span>
                            </h2>
                            <button onClick={closeCart} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                                <X size={20} />
                            </button>
                        </div>

                        {/* Cart Items */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-6">
                            {items.length === 0 ? (
                                <div className="h-full flex flex-col items-center justify-center text-gray-400 space-y-4">
                                    <ShoppingBag size={48} className="opacity-20" />
                                    <p>Your bag is empty.</p>
                                    <button onClick={closeCart} className="text-black underline text-sm font-bold">Start Shopping</button>
                                </div>
                            ) : (
                                items.map((item, idx) => (
                                    <div key={`${item.id}-${item.size}-${idx}`} className="flex gap-4">
                                        <div className="relative w-20 h-24 bg-gray-100 flex-shrink-0">
                                            <Image src={item.image} alt={item.name} fill className="object-cover" />
                                        </div>
                                        <div className="flex-1 flex flex-col justify-between">
                                            <div>
                                                <div className="flex justify-between items-start">
                                                    <h3 className="font-serif font-medium text-gray-900 line-clamp-1">{item.name}</h3>
                                                    <button
                                                        // Dispatch remove action
                                                        onClick={() => dispatch(removeFromCart({ id: item.id, size: item.size }))}
                                                        className="text-gray-400 hover:text-red-500"
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>
                                                </div>
                                                <p className="text-xs text-gray-500 mt-1">Size: {item.size || 'N/A'}</p>
                                            </div>
                                            <div className="flex justify-between items-end">
                                                <span className="px-3 py-1 text-xs font-bold text-gray-600 bg-gray-50">Qty: {item.quantity}</span>
                                                <p className="text-sm font-bold">₦{(item.price * item.quantity).toLocaleString()}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        {/* Footer */}
                        {items.length > 0 && (
                            <div className="border-t border-gray-100 p-6 bg-gray-50">
                                <div className="flex justify-between mb-4 text-sm">
                                    <span className="text-gray-600">Subtotal</span>
                                    <span className="font-bold text-lg">₦{cartTotal.toLocaleString()}</span>
                                </div>
                                <button className="w-full bg-black text-white py-4 uppercase text-xs font-bold tracking-widest hover:bg-stone-800 transition-colors">
                                    Checkout Now
                                </button>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}