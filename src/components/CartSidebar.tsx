import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useShop } from '../context/useShop';

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const CartSidebar: React.FC<CartSidebarProps> = ({ isOpen, onClose }) => {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useShop();
  const navigate = useNavigate();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-md z-[60]"
          />

          {/* Sidebar */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 h-screen w-full max-w-[420px] bg-white shadow-2xl z-[70] flex flex-col"
          >
            {/* Header */}
            <div className="flex-none h-[90px] px-8 flex items-center justify-between border-b border-gray-100 bg-white">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="bg-blue-600 p-3 rounded-2xl shadow-lg shadow-blue-200">
                    <ShoppingBag className="w-6 h-6 text-white" />
                  </div>
                  <span className="absolute -top-2 -right-2 bg-gray-900 text-white text-[10px] font-black w-6 h-6 flex items-center justify-center rounded-full border-4 border-white">
                    {cart.length}
                  </span>
                </div>
                <div>
                  <h2 className="text-2xl font-black text-gray-900 tracking-tight">Cart</h2>
                  <p className="text-[10px] font-black text-blue-600 uppercase tracking-[0.2em]">Aura Premium</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-3 hover:bg-gray-50 rounded-2xl transition-all group active:scale-90"
              >
                <X className="w-6 h-6 text-gray-400 group-hover:text-gray-900" />
              </button>
            </div>

            {/* Content Area - This MUST expand */}
            <div className="flex-1 overflow-y-auto bg-gray-50/50">
              <div className="p-6">
                {cart.length === 0 ? (
                  <div className="py-20 flex flex-col items-center justify-center text-center">
                    <div className="w-20 h-20 bg-white rounded-3xl shadow-sm flex items-center justify-center mb-6">
                      <ShoppingBag className="w-10 h-10 text-gray-200" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Your cart is empty</h3>
                    <p className="text-gray-500 text-sm mb-8">Add items to get started.</p>
                    <button
                      onClick={onClose}
                      className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold"
                    >
                      Shop Now
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cart.map((item) => (
                      <div
                        key={item.id}
                        className="bg-white p-4 rounded-3xl shadow-sm border border-gray-100 flex gap-4"
                      >
                        <div className="w-20 h-20 rounded-2xl overflow-hidden flex-shrink-0 border border-gray-50 bg-gray-50">
                          <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-grow flex flex-col justify-between">
                          <div className="flex justify-between items-start">
                            <h4 className="font-bold text-gray-900 text-sm line-clamp-1">{item.title}</h4>
                            <button
                              onClick={() => removeFromCart(item.id)}
                              className="text-gray-300 hover:text-red-500 transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                          <div className="flex items-end justify-between mt-2">
                            <p className="text-blue-600 font-black text-base">
                              {(item.discountedPrice || item.price).toLocaleString()} <span className="text-[10px] font-bold">EGP</span>
                            </p>
                            <div className="flex items-center bg-gray-50 rounded-xl p-1 border border-gray-100">
                              <button
                                onClick={() => updateQuantity(item.id, -1)}
                                className="w-7 h-7 flex items-center justify-center bg-white rounded-lg shadow-sm disabled:opacity-30"
                                disabled={item.quantity <= 1}
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="w-8 text-center font-black text-gray-900 text-xs">{item.quantity}</span>
                              <button
                                onClick={() => updateQuantity(item.id, 1)}
                                className="w-7 h-7 flex items-center justify-center bg-white rounded-lg shadow-sm"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="flex-none p-8 bg-white border-t border-gray-100 shadow-[0_-10px_40px_rgba(0,0,0,0.05)]">
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between items-center text-xs font-bold text-gray-400 uppercase tracking-widest">
                    <span>Subtotal</span>
                    <span className="text-gray-900 text-sm">{cartTotal.toLocaleString()} EGP</span>
                  </div>
                  <div className="flex justify-between items-center text-xs font-bold text-gray-400 uppercase tracking-widest">
                    <span>Shipping</span>
                    <span className="text-green-600 text-sm">Free Delivery</span>
                  </div>
                  <div className="pt-4 border-t border-gray-50 flex justify-between items-center">
                    <span className="text-gray-900 font-black text-lg tracking-tight">Order Total</span>
                    <span className="text-2xl font-black text-blue-600">{cartTotal.toLocaleString()} <span className="text-xs">EGP</span></span>
                  </div>
                </div>

                <button
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-5 rounded-2xl shadow-xl shadow-blue-100 transition-all active:scale-95 flex items-center justify-center gap-3"
                  onClick={() => {
                    onClose();
                    navigate('/checkout');
                  }}
                >
                  <span className="text-lg">Secure Checkout</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartSidebar;
