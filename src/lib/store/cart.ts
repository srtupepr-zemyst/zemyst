"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export type CartItem = {
  productId: string;
  slug: string;
  name: string;
  variantName: string;
  unitPrice: number;
  quantity: number;
  imageSrc: string;
  imageAlt: string;
};

type CartState = {
  items: CartItem[];
  hasHydrated: boolean;
  setHasHydrated: (hydrated: boolean) => void;
  addItem: (item: CartItem) => void;
  removeItem: (productId: string, variantName: string) => void;
  updateQuantity: (
    productId: string,
    variantName: string,
    quantity: number
  ) => void;
  clearCart: () => void;
};

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      hasHydrated: false,
      setHasHydrated: (hydrated) => set({ hasHydrated: hydrated }),
      addItem: (incoming) =>
        set((state) => {
          const safeQty = Math.max(1, Math.floor(incoming.quantity || 1));
          const existingIndex = state.items.findIndex(
            (item) =>
              item.productId === incoming.productId &&
              item.variantName === incoming.variantName
          );

          if (existingIndex >= 0) {
            const updated = [...state.items];
            updated[existingIndex] = {
              ...updated[existingIndex],
              quantity: updated[existingIndex].quantity + safeQty,
            };
            return { items: updated };
          }

          return {
            items: [...state.items, { ...incoming, quantity: safeQty }],
          };
        }),
      removeItem: (productId, variantName) =>
        set((state) => ({
          items: state.items.filter(
            (item) =>
              !(
                item.productId === productId &&
                item.variantName === variantName
              )
          ),
        })),
      updateQuantity: (productId, variantName, quantity) =>
        set((state) => {
          if (quantity <= 0) {
            return {
              items: state.items.filter(
                (item) =>
                  !(
                    item.productId === productId &&
                    item.variantName === variantName
                  )
              ),
            };
          }

          return {
            items: state.items.map((item) =>
              item.productId === productId && item.variantName === variantName
                ? { ...item, quantity: Math.floor(quantity) }
                : item
            ),
          };
        }),
      clearCart: () => set({ items: [] }),
    }),
    {
      name: "zemyst-cart",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ items: state.items }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);

export const selectCartItemCount = (state: CartState): number =>
  state.items.reduce((sum, item) => sum + item.quantity, 0);

export const selectCartSubtotal = (state: CartState): number =>
  state.items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
