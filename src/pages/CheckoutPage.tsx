import React, { useState } from 'react';
import { ShoppingBag, ArrowLeft, CreditCard, Truck, ShieldCheck } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useShop } from '../context/useShop';
import toast from 'react-hot-toast';

const CheckoutPage: React.FC = () => {
  const { cart, cartTotal, clearCart } = useShop();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    city: '',
  });

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4 text-center">
        <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-sm mb-6">
          <ShoppingBag className="w-10 h-10 text-gray-300" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
        <p className="text-gray-600 mb-8">Add some products to your cart before checking out.</p>
        <Link
          to="/"
          className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100"
        >
          Return to Shop
        </Link>
      </div>
    );
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const orderDetails = cart.map(item => `${item.title} (x${item.quantity})`).join(', ');
      
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          'form-name': 'orders',
          ...formData,
          orderDetails,
          totalPrice: cartTotal.toLocaleString() + ' EGP',
        }).toString(),
      });

      if (response.ok) {
        toast.success('Order placed successfully! We will call you soon.');
        clearCart();
        navigate('/');
      } else {
        throw new Error(`Submission failed with status: ${response.status}`);
      }
    } catch (error) {
      console.error('Error submitting order:', error);
      toast.error('Something went wrong. Please try again. (Make sure the site is deployed on Netlify)');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center gap-4 mb-12">
          <Link to="/" className="p-2 hover:bg-white rounded-full transition-all shadow-sm group">
            <ArrowLeft className="w-6 h-6 text-gray-600 group-hover:text-blue-600" />
          </Link>
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
            Checkout <span className="text-blue-600">Details</span>
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Form Section */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 p-8 md:p-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-3">
                <Truck className="w-7 h-7 text-blue-600" />
                Shipping Information
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className="w-full px-6 py-4 rounded-2xl border border-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-gray-50 text-gray-900 font-medium"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g., 01012345678"
                      className="w-full px-6 py-4 rounded-2xl border border-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-gray-50 text-gray-900 font-medium"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">City</label>
                    <select
                      name="city"
                      required
                      value={formData.city}
                      onChange={handleChange}
                      className="w-full px-6 py-4 rounded-2xl border border-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-gray-50 text-gray-900 font-medium appearance-none"
                    >
                      <option value="">Select your city</option>
                      <option value="Cairo">Cairo</option>
                      <option value="Giza">Giza</option>
                      <option value="Alexandria">Alexandria</option>
                      <option value="Other">Other Governorate</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Full Address</label>
                  <input
                    type="text"
                    name="address"
                    required
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="Street name, building, apartment"
                    className="w-full px-6 py-4 rounded-2xl border border-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-gray-50 text-gray-900 font-medium"
                  />
                </div>

                <div className="pt-6">
                  <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6 flex items-start gap-4 mb-8">
                    <CreditCard className="w-6 h-6 text-blue-600 mt-1" />
                    <div>
                      <h4 className="font-bold text-blue-900">Cash on Delivery</h4>
                      <p className="text-blue-700 text-sm">Pay only when you receive and inspect your order. Safe and secure.</p>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-5 rounded-2xl shadow-xl shadow-blue-100 transition-all flex items-center justify-center gap-3 active:scale-95 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                  >
                    {isSubmitting ? (
                      <span className="animate-spin rounded-full h-6 w-6 border-3 border-white border-t-transparent" />
                    ) : (
                      <>
                        <span>Confirm Order</span>
                        <span className="opacity-30">|</span>
                        <span>{cartTotal.toLocaleString()} EGP</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white p-6 rounded-[2rem] border border-gray-100 flex items-center gap-4">
                <div className="bg-green-50 p-3 rounded-2xl">
                  <Truck className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm">Free Delivery</h4>
                  <p className="text-gray-500 text-xs">For all orders today</p>
                </div>
              </div>
              <div className="bg-white p-6 rounded-[2rem] border border-gray-100 flex items-center gap-4">
                <div className="bg-purple-50 p-3 rounded-2xl">
                  <ShieldCheck className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm">Secure Shopping</h4>
                  <p className="text-gray-500 text-xs">Inspection before payment</p>
                </div>
              </div>
            </div>
          </div>

          {/* Summary Section */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 p-8 sticky top-24">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h3>
              <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 scrollbar-hide">
                {cart.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 border border-gray-50">
                      <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-grow min-w-0">
                      <h4 className="font-bold text-gray-900 text-sm truncate">{item.title}</h4>
                      <p className="text-gray-500 text-xs">Qty: {item.quantity}</p>
                      <p className="text-blue-600 font-bold text-sm">{(item.discountedPrice || item.price).toLocaleString()} EGP</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-gray-50 space-y-3">
                <div className="flex justify-between text-gray-600 text-sm">
                  <span>Subtotal</span>
                  <span>{cartTotal.toLocaleString()} EGP</span>
                </div>
                <div className="flex justify-between text-green-600 text-sm font-bold">
                  <span>Shipping</span>
                  <span>FREE</span>
                </div>
                <div className="flex justify-between text-gray-900 text-xl font-black pt-2">
                  <span>Total</span>
                  <span>{cartTotal.toLocaleString()} EGP</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
