export interface Product {
  id: string;
  title: string;
  price: number;
  discountedPrice?: number;
  image: string;
  stockStatus: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface ShopContextType {
  cart: CartItem[];
  wishlist: Product[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, delta: number) => void;
  clearCart: () => void;
  addToWishlist: (product: Product) => void;
  removeFromWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  moveToCart: (product: Product) => void;
  cartTotal: number;
  cartCount: number;
}
