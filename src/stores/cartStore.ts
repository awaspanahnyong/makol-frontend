import { create } from 'zustand';
import { cartService } from '@/services/cart.service';
import { AddToCartRequest, Cart } from '@/types';
import { extractErrorMessage } from '@/utils/error';
import { useAuthStore } from './authStore';

interface CartState {
  cart: Cart | null;
  isLoading: boolean;
  isUpdating: boolean;
  error: string | null;

  // Actions
  fetchCart: () => Promise<Cart | null>;
  addToCart: (item: AddToCartRequest) => Promise<Cart>;
  updateQuantity: (id: string, quantity: number) => Promise<Cart>;
  removeItem: (id: string) => Promise<Cart>;
  clearCart: () => Promise<void>;
  resetCart: () => void;

  // Getters
  getItemCount: () => number;
}

export const useCartStore = create<CartState>((set, get) => ({
  cart: null,
  isLoading: false,
  isUpdating: false,
  error: null,

  fetchCart: async () => {
    // Only attempt if authenticated
    if (!useAuthStore.getState().isAuthenticated) {
      set({ cart: null, isLoading: false });
      return null;
    }

    set({ isLoading: true, error: null });
    try {
      const res = await cartService.getCart();
      const cartData = res.data;
      set({ cart: cartData, isLoading: false });
      return cartData;
    } catch {
      // If 404 or empty cart, keep cart as null
      set({ cart: null, isLoading: false });
      return null;
    }
  },

  addToCart: async (item: AddToCartRequest) => {
    set({ isUpdating: true, error: null });
    try {
      const res = await cartService.addToCart(item);
      const updatedCart = res.data;
      set({ cart: updatedCart, isUpdating: false });
      return updatedCart;
    } catch (err) {
      set({ isUpdating: false });
      const msg = extractErrorMessage(err, 'Gagal menambahkan item ke keranjang.');
      set({ error: msg });
      throw new Error(msg);
    }
  },

  updateQuantity: async (id: string, quantity: number) => {
    set({ isUpdating: true, error: null });
    try {
      const res = await cartService.updateCartItem(id, quantity);
      const updatedCart = res.data;
      set({ cart: updatedCart, isUpdating: false });
      return updatedCart;
    } catch (err) {
      set({ isUpdating: false });
      const msg = extractErrorMessage(err, 'Gagal mengubah jumlah item.');
      set({ error: msg });
      throw new Error(msg);
    }
  },

  removeItem: async (id: string) => {
    set({ isUpdating: true, error: null });
    try {
      const res = await cartService.removeCartItem(id);
      const updatedCart = res.data;
      set({ cart: updatedCart, isUpdating: false });
      return updatedCart;
    } catch (err) {
      set({ isUpdating: false });
      const msg = extractErrorMessage(err, 'Gagal menghapus item dari keranjang.');
      set({ error: msg });
      throw new Error(msg);
    }
  },

  clearCart: async () => {
    set({ isUpdating: true, error: null });
    try {
      await cartService.clearCart();
      set({ cart: null, isUpdating: false });
    } catch (err) {
      set({ isUpdating: false });
      const msg = extractErrorMessage(err, 'Gagal mengosongkan keranjang.');
      throw new Error(msg);
    }
  },

  resetCart: () => {
    set({ cart: null, isLoading: false, isUpdating: false, error: null });
  },

  getItemCount: () => {
    const { cart } = get();
    if (!cart?.items) return 0;
    return cart.items.reduce((acc, item) => acc + (item.quantity || 1), 0);
  },
}));
