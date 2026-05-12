"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product } from "@/lib/mock-data";

export type CartLine = {
  product: Product;
  quantity: number;
};

type ShoppingState = {
  cart: CartLine[];
  favorites: Product[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  setQuantity: (productId: string, quantity: number) => void;
  toggleFavorite: (product: Product) => void;
  isFavorite: (productId: string) => boolean;
  cartItemCount: () => number;
};

export const useShoppingStore = create<ShoppingState>()(
  persist(
    (set, get) => ({
      cart: [],
      favorites: [],

      addToCart: (product) => {
        set((s) => {
          const i = s.cart.findIndex((l) => l.product.id === product.id);
          if (i >= 0) {
            const next = [...s.cart];
            next[i] = {
              ...next[i],
              quantity: next[i].quantity + 1,
            };
            return { cart: next };
          }
          return { cart: [...s.cart, { product, quantity: 1 }] };
        });
      },

      removeFromCart: (productId) => {
        set((s) => ({
          cart: s.cart.filter((l) => l.product.id !== productId),
        }));
      },

      setQuantity: (productId, quantity) => {
        if (quantity < 1) {
          get().removeFromCart(productId);
          return;
        }
        set((s) => ({
          cart: s.cart.map((l) =>
            l.product.id === productId ? { ...l, quantity } : l,
          ),
        }));
      },

      toggleFavorite: (product) => {
        set((s) => {
          const exists = s.favorites.some((f) => f.id === product.id);
          if (exists) {
            return {
              favorites: s.favorites.filter((f) => f.id !== product.id),
            };
          }
          return { favorites: [...s.favorites, product] };
        });
      },

      isFavorite: (productId) => get().favorites.some((f) => f.id === productId),

      cartItemCount: () =>
        get().cart.reduce((acc, l) => acc + l.quantity, 0),
    }),
    { name: "novashop-shopping-v1" },
  ),
);
