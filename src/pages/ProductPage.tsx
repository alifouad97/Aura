import React, { useState } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { ShoppingCart, Heart, ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import OrderForm from '../components/OrderForm';
import productsData from '../data/products.json';
import { useShop } from '../context/useShop';

const ProductPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const product = productsData.find((p) => p.id === id);
  const [activeImage, setActiveImage] = useState(product?.image || '');
  const { addToCart, addToWishlist, removeFromWishlist, isInWishlist } = useShop();

  if (!product) {
    return <Navigate to="/" />;
  }

  const isWishlisted = isInWishlist(product.id);
  const discount = product.discountedPrice ? Math.round(((product.price - product.discountedPrice) / product.price) * 100) : 0;

  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-8">
          <Link to="/" className="hover:text-blue-600 transition-colors">Home</Link>
          <span>/</span>
          <span className="text-gray-900 font-medium truncate">{product.title}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Image Gallery Section */}
          <div className="space-y-6">
            <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden border border-gray-100 shadow-2xl shadow-gray-100 group bg-gray-50">
              {discount > 0 && (
                <div className="absolute top-6 left-6 bg-red-600 text-white font-black px-4 py-1.5 rounded-xl z-10 text-sm shadow-lg shadow-red-100">
                  {discount}% OFF
                </div>
              )}
              
              <button
                onClick={() => isWishlisted ? removeFromWishlist(product.id) : addToWishlist(product)}
                className={`absolute top-6 right-6 p-3.5 rounded-2xl shadow-xl backdrop-blur-md transition-all z-10 active:scale-90 ${
                  isWishlisted 
                    ? 'bg-red-500 text-white' 
                    : 'bg-white/80 text-gray-400 hover:text-red-500 hover:bg-white'
                }`}
              >
                <Heart className={`w-6 h-6 ${isWishlisted ? 'fill-current' : ''}`} />
              </button>

              <img
                src={activeImage || product.image}
                alt={product.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            
            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
              <button 
                onClick={() => setActiveImage(product.image)}
                className={`flex-shrink-0 w-24 h-24 rounded-2xl overflow-hidden border-2 transition-all p-1 bg-white ${activeImage === product.image ? 'border-blue-600 scale-95 shadow-xl' : 'border-transparent opacity-60 hover:opacity-100'}`}
              >
                <img src={product.image} alt="main" className="w-full h-full object-cover rounded-xl" />
              </button>
              {product.gallery.map((img, idx) => (
                <button 
                  key={idx}
                  onClick={() => setActiveImage(img)}
                  className={`flex-shrink-0 w-24 h-24 rounded-2xl overflow-hidden border-2 transition-all p-1 bg-white ${activeImage === img ? 'border-blue-600 scale-95 shadow-xl' : 'border-transparent opacity-60 hover:opacity-100'}`}
                >
                  <img src={img} alt={`gallery-${idx}`} className="w-full h-full object-cover rounded-xl" />
                </button>
              ))}
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 pt-4">
              <div className="bg-gray-50 p-4 rounded-2xl text-center">
                <ShieldCheck className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                <span className="text-[10px] font-bold text-gray-900 uppercase tracking-wider">Secure Warranty</span>
              </div>
              <div className="bg-gray-50 p-4 rounded-2xl text-center">
                <Truck className="w-6 h-6 text-green-600 mx-auto mb-2" />
                <span className="text-[10px] font-bold text-gray-900 uppercase tracking-wider">Fast Delivery</span>
              </div>
              <div className="bg-gray-50 p-4 rounded-2xl text-center">
                <RotateCcw className="w-6 h-6 text-purple-600 mx-auto mb-2" />
                <span className="text-[10px] font-bold text-gray-900 uppercase tracking-wider">14-Day Return</span>
              </div>
            </div>
          </div>

          {/* Product Info & Form Section */}
          <div className="space-y-8 lg:sticky lg:top-24 h-fit">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="bg-blue-600 text-white text-[10px] font-black px-3 py-1 rounded-lg uppercase tracking-widest">
                  Premium Quality
                </span>
                <span className="text-sm text-gray-500 font-bold flex items-center gap-1">
                  ⭐ 4.9/5 (243 reviews)
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl font-black text-gray-900 leading-[1.1]">
                {product.title}
              </h1>
              <div className="flex items-center gap-4 py-2">
                {product.discountedPrice ? (
                  <>
                    <span className="text-5xl font-black text-blue-600">{product.discountedPrice.toLocaleString()} EGP</span>
                    <span className="text-2xl text-gray-300 line-through font-bold">{product.price.toLocaleString()} EGP</span>
                  </>
                ) : (
                  <span className="text-5xl font-black text-blue-600">{product.price.toLocaleString()} EGP</span>
                )}
              </div>
              <p className="text-lg text-gray-600 leading-relaxed font-medium">
                {product.description}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => addToCart(product)}
                className="flex-[2] bg-gray-900 hover:bg-black text-white font-black py-5 rounded-[1.25rem] flex items-center justify-center gap-3 shadow-2xl shadow-gray-200 transition-all active:scale-95 group"
              >
                <ShoppingCart className="w-6 h-6 transition-transform group-hover:-rotate-12" />
                <span>Add to Cart</span>
              </button>
              <a 
                href="#order-form"
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-black py-5 rounded-[1.25rem] flex items-center justify-center shadow-2xl shadow-blue-100 transition-all active:scale-95"
              >
                Buy Now
              </a>
            </div>

            {/* Form Section */}
            <div id="order-form" className="scroll-mt-28 bg-white rounded-[2.5rem] border border-gray-100 shadow-2xl shadow-gray-50 overflow-hidden">
              <div className="bg-blue-600 p-6 text-white text-center">
                <h3 className="text-xl font-bold">Fast Checkout (COD)</h3>
                <p className="text-blue-100 text-sm">Fill your details and we'll call you!</p>
              </div>
              <div className="p-8">
                <OrderForm 
                  productId={product.id} 
                  productTitle={product.title} 
                  price={product.discountedPrice || product.price} 
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
