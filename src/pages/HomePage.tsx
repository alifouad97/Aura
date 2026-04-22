import React from 'react';
import ProductCard from '../components/ProductCard';
import ContactForm from '../components/ContactForm';
import productsData from '../data/products.json';

const HomePage: React.FC = () => {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white pt-16 pb-24 md:pt-24 md:pb-32">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none overflow-hidden">
          <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-blue-50 rounded-full blur-3xl opacity-50" />
          <div className="absolute top-[20%] -right-[10%] w-[30%] h-[30%] bg-purple-50 rounded-full blur-3xl opacity-50" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-8 animate-fade-in">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            New Collection 2024
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 mb-8 tracking-tight leading-tight">
            Elevate Your Style with <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">Premium Tech.</span>
          </h1>
          
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-12 leading-relaxed">
            Discover a curated selection of high-quality electronics designed to enhance your daily life. Fast delivery across Egypt.
          </p>
          
          <div className="flex flex-wrap justify-center gap-6">
            <a href="#products" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl font-bold shadow-xl shadow-blue-200 transition-all hover:-translate-y-1 active:scale-95">
              Shop Now
            </a>
            <a href="#contact-form" className="bg-white hover:bg-gray-50 text-gray-900 border border-gray-200 px-8 py-4 rounded-2xl font-bold transition-all hover:-translate-y-1 active:scale-95">
              Contact Us
            </a>
          </div>

          <div className="mt-16 flex flex-wrap justify-center gap-8 text-sm font-medium text-gray-500">
            <div className="flex items-center gap-2">
              <span className="bg-green-100 text-green-600 p-1 rounded-full">✓</span>
              Cash on Delivery
            </div>
            <div className="flex items-center gap-2">
              <span className="bg-green-100 text-green-600 p-1 rounded-full">✓</span>
              Free Shipping
            </div>
            <div className="flex items-center gap-2">
              <span className="bg-green-100 text-green-600 p-1 rounded-full">✓</span>
              14-Day Returns
            </div>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section id="products" className="max-w-7xl mx-auto px-4 py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Featured Products</h2>
            <p className="text-gray-600">Handpicked quality products just for you.</p>
          </div>
          <div className="flex gap-2">
            <span className="px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm font-semibold text-gray-900">Electronics</span>
            <span className="px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm font-semibold text-gray-900">Accessories</span>
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {productsData.slice(0, 8).map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </section>

      {/* Order / Contact Section */}
      <section className="bg-white border-y border-gray-100 py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Have a Question or <br /><span className="text-blue-600">Want to Order?</span></h2>
              <p className="text-lg text-gray-600 mb-10 leading-relaxed">
                Whether you're looking for a specific product, need technical support, or want to place a bulk order, our team is here to help. 
                Fill out the form and we'll get back to you within 24 hours.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-blue-50 p-3 rounded-2xl text-blue-600">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Email Us</h4>
                    <p className="text-gray-600">pawprintsofhope1@gmail.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-green-50 p-3 rounded-2xl text-green-600">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Call/WhatsApp</h4>
                    <p className="text-gray-600">+20 101 234 5678</p>
                  </div>
                </div>
              </div>
            </div>
            
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="max-w-7xl mx-auto px-4 py-24 text-center">
        <h3 className="text-3xl font-bold text-gray-900 mb-16">Why Thousands Trust Aura Shop</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="group">
            <div className="w-20 h-20 bg-blue-50 rounded-3xl flex items-center justify-center text-4xl mb-6 mx-auto group-hover:scale-110 transition-transform">🛡️</div>
            <h4 className="text-xl font-bold text-gray-900 mb-3">Secure COD</h4>
            <p className="text-gray-600">Inspect your products before paying. 100% risk-free shopping experience.</p>
          </div>
          <div className="group">
            <div className="w-20 h-20 bg-green-50 rounded-3xl flex items-center justify-center text-4xl mb-6 mx-auto group-hover:scale-110 transition-transform">⚡</div>
            <h4 className="text-xl font-bold text-gray-900 mb-3">Express Shipping</h4>
            <p className="text-gray-600">Next-day delivery in Cairo & Giza. 2-4 days for all other governorates.</p>
          </div>
          <div className="group">
            <div className="w-20 h-20 bg-purple-50 rounded-3xl flex items-center justify-center text-4xl mb-6 mx-auto group-hover:scale-110 transition-transform">🔄</div>
            <h4 className="text-xl font-bold text-gray-900 mb-3">Simple Returns</h4>
            <p className="text-gray-600">Not satisfied? Return or exchange your items within 14 days, no questions asked.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="text-2xl font-bold text-blue-400 mb-4">Aura Shop</div>
          <p className="text-gray-400 mb-8">Premium products for the modern Egyptian lifestyle.</p>
          <div className="pt-8 border-t border-gray-800 text-sm text-gray-500">
            &copy; 2026 Aura Shop. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
