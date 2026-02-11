import { useWishlistStore } from '@/stores/wishlistStore';
import { ShopifyProduct } from '@/lib/shopify';
import { toast } from 'sonner';

export function useWishlist() {
  const items = useWishlistStore((state) => state.items);
  const addItem = useWishlistStore((state) => state.addItem);
  const removeItem = useWishlistStore((state) => state.removeItem);
  const isInWishlist = useWishlistStore((state) => state.isInWishlist);
  const clearWishlist = useWishlistStore((state) => state.clearWishlist);
  const getItemCount = useWishlistStore((state) => state.getItemCount);

  const toggleWishlist = (product: ShopifyProduct) => {
    const productId = product.node.id;
    
    if (isInWishlist(productId)) {
      removeItem(productId);
      toast.success('Removed from wishlist', {
        description: `${product.node.title} has been removed from your wishlist.`,
      });
    } else {
      addItem(product);
      toast.success('Added to wishlist', {
        description: `${product.node.title} has been added to your wishlist.`,
      });
    }
  };

  return {
    items,
    addItem,
    removeItem,
    isInWishlist,
    clearWishlist,
    getItemCount,
    toggleWishlist,
  };
}
