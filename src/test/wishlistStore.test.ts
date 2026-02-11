import { describe, it, expect, beforeEach } from 'vitest';
import { useWishlistStore } from '@/stores/wishlistStore';
import { ShopifyProduct } from '@/lib/shopify';

// Mock product data
const mockProduct1: ShopifyProduct = {
  node: {
    id: 'gid://shopify/Product/1',
    title: 'Test Product 1',
    description: 'Test description',
    handle: 'test-product-1',
    priceRange: {
      minVariantPrice: {
        amount: '29.99',
        currencyCode: 'USD',
      },
    },
    images: {
      edges: [
        {
          node: {
            url: 'https://example.com/image.jpg',
            altText: 'Test Image',
          },
        },
      ],
    },
    variants: {
      edges: [
        {
          node: {
            id: 'gid://shopify/ProductVariant/1',
            title: 'Default',
            price: {
              amount: '29.99',
              currencyCode: 'USD',
            },
            availableForSale: true,
            selectedOptions: [],
          },
        },
      ],
    },
    options: [],
  },
};

const mockProduct2: ShopifyProduct = {
  node: {
    id: 'gid://shopify/Product/2',
    title: 'Test Product 2',
    description: 'Test description 2',
    handle: 'test-product-2',
    priceRange: {
      minVariantPrice: {
        amount: '39.99',
        currencyCode: 'USD',
      },
    },
    images: {
      edges: [],
    },
    variants: {
      edges: [
        {
          node: {
            id: 'gid://shopify/ProductVariant/2',
            title: 'Default',
            price: {
              amount: '39.99',
              currencyCode: 'USD',
            },
            availableForSale: true,
            selectedOptions: [],
          },
        },
      ],
    },
    options: [],
  },
};

describe('WishlistStore', () => {
  beforeEach(() => {
    // Clear the wishlist before each test
    useWishlistStore.getState().clearWishlist();
  });

  it('should initialize with empty items', () => {
    const { items } = useWishlistStore.getState();
    expect(items).toEqual([]);
  });

  it('should add item to wishlist', () => {
    const { addItem, items } = useWishlistStore.getState();
    
    addItem(mockProduct1);
    
    const updatedState = useWishlistStore.getState();
    expect(updatedState.items).toHaveLength(1);
    expect(updatedState.items[0].product.node.id).toBe(mockProduct1.node.id);
    expect(updatedState.items[0].addedAt).toBeDefined();
  });

  it('should not add duplicate items', () => {
    const { addItem } = useWishlistStore.getState();
    
    addItem(mockProduct1);
    addItem(mockProduct1);
    
    const { items } = useWishlistStore.getState();
    expect(items).toHaveLength(1);
  });

  it('should add multiple different items', () => {
    const { addItem } = useWishlistStore.getState();
    
    addItem(mockProduct1);
    addItem(mockProduct2);
    
    const { items } = useWishlistStore.getState();
    expect(items).toHaveLength(2);
  });

  it('should check if item is in wishlist', () => {
    const { addItem, isInWishlist } = useWishlistStore.getState();
    
    expect(isInWishlist(mockProduct1.node.id)).toBe(false);
    
    addItem(mockProduct1);
    
    expect(useWishlistStore.getState().isInWishlist(mockProduct1.node.id)).toBe(true);
  });

  it('should remove item from wishlist', () => {
    const { addItem, removeItem } = useWishlistStore.getState();
    
    addItem(mockProduct1);
    addItem(mockProduct2);
    
    expect(useWishlistStore.getState().items).toHaveLength(2);
    
    removeItem(mockProduct1.node.id);
    
    const { items } = useWishlistStore.getState();
    expect(items).toHaveLength(1);
    expect(items[0].product.node.id).toBe(mockProduct2.node.id);
  });

  it('should clear all items', () => {
    const { addItem, clearWishlist } = useWishlistStore.getState();
    
    addItem(mockProduct1);
    addItem(mockProduct2);
    
    expect(useWishlistStore.getState().items).toHaveLength(2);
    
    clearWishlist();
    
    const { items } = useWishlistStore.getState();
    expect(items).toEqual([]);
  });

  it('should get correct item count', () => {
    const { addItem, getItemCount } = useWishlistStore.getState();
    
    expect(getItemCount()).toBe(0);
    
    addItem(mockProduct1);
    expect(useWishlistStore.getState().getItemCount()).toBe(1);
    
    addItem(mockProduct2);
    expect(useWishlistStore.getState().getItemCount()).toBe(2);
  });

  it('should not affect item count when adding duplicate', () => {
    const { addItem, getItemCount } = useWishlistStore.getState();
    
    addItem(mockProduct1);
    expect(useWishlistStore.getState().getItemCount()).toBe(1);
    
    addItem(mockProduct1);
    expect(useWishlistStore.getState().getItemCount()).toBe(1);
  });
});
