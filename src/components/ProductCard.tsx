import React from 'react';
import { ShoppingCart, Heart, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/useShop';

interface ProductCardProps {
  id: string;
  title: string;
  price: number;
  discountedPrice?: number;
  image: string;
  stockStatus: string;
}

const ProductCard: React.FC<ProductCardProps> = (props) => {
  const { id, title, price, discountedPrice, image, stockStatus } = props;
  const { addToCart, addToWishlist, removeFromWishlist, isInWishlist } = useShop();
  const discount = discountedPrice ? Math.round(((price - discountedPrice) / price) * 100) : 0;
  const isWishlisted = isInWishlist(id);

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-500 group flex flex-col h-full relative">
      <div className="relative aspect-[4/5] overflow-hidden">
        {discount > 0 && (
          <div className="absolute top-4 left-4 bg-red-600 text-white text-[10px] font-black px-2.5 py-1 rounded-lg z-10 shadow-lg shadow-red-100">
            {discount}% OFF
          </div>
        )}
        
        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            if (isWishlisted) {
              removeFromWishlist(id);
            } else {
              addToWishlist(props);
            }
          }}
          className={`absolute top-4 right-4 p-2.5 rounded-2xl shadow-lg backdrop-blur-md transition-all z-10 active:scale-90 ${
            isWishlisted 
              ? 'bg-red-500 text-white' 
              : 'bg-white/80 text-gray-400 hover:text-red-500 hover:bg-white'
          }`}
        >
          <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>

        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          loading="lazy"
        />

        {/* Quick Actions Overlay */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
          <Link
            to={`/product/${id}`}
            className="p-3 bg-white rounded-2xl text-gray-900 hover:bg-blue-600 hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0 duration-300"
          >
            <Eye className="w-6 h-6" />
          </Link>
        </div>

        {stockStatus !== 'In Stock' && (
          <div className="absolute inset-0 bg-white/60 backdrop-blur-[2px] flex items-center justify-center z-20">
            <span className="bg-gray-900 text-white text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest">
              {stockStatus}
            </span>
          </div>
        )}
      </div>

      <div className="p-5 flex-grow flex flex-col">
        <Link to={`/product/${id}`} className="hover:text-blue-600 transition-colors">
          <h3 className="text-gray-900 font-bold text-lg line-clamp-2 mb-2 leading-tight">{title}</h3>
        </Link>
        
        <div className="flex items-center gap-2 mb-6">
          {discountedPrice ? (
            <>
              <span className="text-2xl font-black text-blue-600">{discountedPrice.toLocaleString()} EGP</span>
              <span className="text-sm text-gray-400 line-through font-medium">{price.toLocaleString()} EGP</span>
            </>
          ) : (
            <span className="text-2xl font-black text-blue-600">{price.toLocaleString()} EGP</span>
          )}
        </div>

        <div className="mt-auto">
          <button
            className="w-full bg-gray-50 hover:bg-blue-600 hover:text-white text-gray-900 font-bold py-4 rounded-2xl transition-all flex items-center justify-center gap-2 active:scale-95 border border-gray-100 group/btn"
            onClick={() => addToCart(props)}
            disabled={stockStatus !== 'In Stock'}
          >
            <ShoppingCart className="w-5 h-5 transition-transform group-hover/btn:-rotate-12" />
            <span>Add to Cart</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
