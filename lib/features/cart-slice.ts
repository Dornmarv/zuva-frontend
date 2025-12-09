import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// 1. Define Interfaces
export interface CartItem {
    id: string | number;
    name: string;
    price: number;
    image: string;
    size?: string;
    quantity: number;
}

interface CartState {
    items: CartItem[];
    isOpen: boolean; // Controls the Drawer visibility
}

// 2. Initial State
const initialState: CartState = {
    items: [],
    isOpen: false,
};

// 3. Create Slice
const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        // Open/Close Drawer
        toggleCart: (state, action: PayloadAction<boolean>) => {
            state.isOpen = action.payload;
        },

        // Add Item
        addToCart: (state, action: PayloadAction<CartItem>) => {
            const newItem = action.payload;
            // Check if item with same ID AND Size exists
            const existingItem = state.items.find(
                (item) => item.id === newItem.id && item.size === newItem.size
            );

            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                state.items.push({ ...newItem, quantity: 1 });
            }

            state.isOpen = true; // Open drawer automatically on add
        },

        // Remove Item
        removeFromCart: (state, action: PayloadAction<{ id: string | number; size?: string }>) => {
            state.items = state.items.filter(
                (item) => !(item.id === action.payload.id && item.size === action.payload.size)
            );
        },

        // Increment/Decrement Quantity (Optional but good to have)
        updateQuantity: (state, action: PayloadAction<{ id: string | number; size?: string; change: number }>) => {
            const item = state.items.find(
                (i) => i.id === action.payload.id && i.size === action.payload.size
            );
            if (item) {
                const newQuantity = item.quantity + action.payload.change;
                if (newQuantity > 0) item.quantity = newQuantity;
            }
        }
    },
});

export const { toggleCart, addToCart, removeFromCart, updateQuantity } = cartSlice.actions;

// Selector to get total price
export const selectCartTotal = (state: { cart: CartState }) =>
    state.cart.items.reduce((total, item) => total + item.price * item.quantity, 0);

export default cartSlice.reducer;