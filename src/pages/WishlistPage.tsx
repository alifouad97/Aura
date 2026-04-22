import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ShoppingCart, Trash2, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/useShop';

const WishlistPage: React.FC = () => {
  const { wishlist, removeFromWishlist, moveToCart } = useShop();

  return (
    <div className="bg-gray-50 min-h-screen py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center gap-4 mb-12">
          <Link to="/" className="p-2 hover:bg-white rounded-full transition-all shadow-sm group">
            <ArrowLeft className="w-6 h-6 text-gray-600 group-hover:text-blue-600" />
          </Link>
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
            My <span className="text-blue-600">Wishlist</span>
          </h1>
        </div>

        {wishlist.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center shadow-sm border border-gray-100 max-w-2xl mx-auto">
            <div className="w-24 h-24 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart className="w-12 h-12 text-red-500 fill-red-500" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Your wishlist is empty</h2>
            <p className="text-gray-600 mb-10">
              Save your favorite items to your wishlist and they'll show up here.
            </p>
            <Link
              to="/"
              className="inline-flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white font-bold px-10 py-4 rounded-2xl transition-all shadow-xl shadow-blue-200 active:scale-95"
            >
              Discover Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            <AnimatePresence>
              {wishlist.map((product) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden group flex flex-col"
                >
                  <div className="relative aspect-square overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <button
                      onClick={() => removeFromWishlist(product.id)}
                      className="absolute top-4 right-4 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-sm text-gray-400 hover:text-red-500 transition-all hover:scale-110"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="p-6 flex-grow flex flex-col">
                    <h3 className="text-gray-900 font-bold text-lg mb-2 line-clamp-1">{product.title}</h3>
                    <div className="flex items-center gap-2 mb-6">
                      {product.discountedPrice ? (
                        <>
                          <span className="text-xl font-extrabold text-blue-600">{product.discountedPrice.toLocaleString()} EGP</span>
                          <span className="text-sm text-gray-400 line-through">{product.price.toLocaleString()} EGP</span>
                        </>
                      ) : (
                        <span className="text-xl font-extrabold text-blue-600">{product.price.toLocaleString()} EGP</span>
                      )}
                    </div>

                    <div className="space-y-3 mt-auto">
                      <button
                        onClick={() => moveToCart(product)}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl transition-all flex items-center justify-center gap-2 active:scale-95 shadow-lg shadow-blue-100"
                      >
                        <ShoppingCart className="w-5 h-5" />
                        <span>Move to Cart</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
};

export default WishlistPage;
