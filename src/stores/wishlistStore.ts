import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { ShopifyProduct } from '@/lib/shopify';

export interface WishlistItem {
  product: ShopifyProduct;
  addedAt: number;
}

interface WishlistStore {
  items: WishlistItem[];
  addItem: (product: ShopifyProduct) => void;
  removeItem: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  clearWishlist: () => void;
  getItemCount: () => number;
}

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (product) => {
        const { items, isInWishlist } = get();
        
        // Don't add if already in wishlist
        if (isInWishlist(product.node.id)) {
          return;
        }

        set({
          items: [...items, { product, addedAt: Date.now() }],
        });
      },

      removeItem: (productId) => {
        const { items } = get();
        set({
          items: items.filter((item) => item.product.node.id !== productId),
        });
      },

      isInWishlist: (productId) => {
        const { items } = get();
        return items.some((item) => item.product.node.id === productId);
      },

      clearWishlist: () => {
        set({ items: [] });
      },

      getItemCount: () => {
        return get().items.length;
      },
    }),
    {
      name: 'shopify-wishlist',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ items: state.items }),
    }
  )
);
