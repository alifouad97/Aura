import React, { useState } from 'react';
import { ShoppingCart, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/useShop';
import CartSidebar from './CartSidebar';

const Navbar: React.FC = () => {
  const { cartCount, wishlist } = useShop();
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="text-2xl font-black tracking-tighter text-blue-600 flex items-center gap-2">
              <div className="bg-blue-600 p-1.5 rounded-xl">
                <ShoppingCart className="w-6 h-6 text-white" />
              </div>
              Aura Shop
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-600 hover:text-blue-600 font-semibold transition-colors">Home</Link>
            <a href="/#products" className="text-gray-600 hover:text-blue-600 font-semibold transition-colors">Products</a>
            <a href="/#contact-form" className="text-gray-600 hover:text-blue-600 font-semibold transition-colors">Contact</a>
          </div>

          <div className="flex items-center gap-2 md:gap-4">
            <Link to="/wishlist" className="relative p-2.5 text-gray-600 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all">
              <Heart className={`w-6 h-6 ${wishlist.length > 0 ? 'fill-red-500 text-red-500' : ''}`} />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-1 bg-red-500 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all"
            >
              <ShoppingCart className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 bg-blue-600 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
                  {cartCount}
                </span>
              )}
            </button>

            <div className="h-8 w-px bg-gray-200 mx-2 hidden sm:block"></div>

            <a href="#contact-form" className="hidden sm:flex bg-blue-600 text-white px-6 py-3 rounded-xl text-sm font-bold hover:bg-blue-700 transition-all active:scale-95 shadow-lg shadow-blue-100">
              Contact Us
            </a>
          </div>
        </div>
      </div>
      
      <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </nav>
  );
};

export default Navbar;
