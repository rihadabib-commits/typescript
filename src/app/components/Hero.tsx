import React from 'react';

export default function Hero() {
  return (
    <main>
      {/* Hero Section */}
      <section className="h-[60vh] w-full bg-gray-50 flex items-center justify-center px-6">
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
          
          {/* Left Content */}
          <div className="md:w-1/2 space-y-6">
            <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight">
              Premium Products for <span className="text-blue-600">Your Lifestyle</span>
            </h1>
            <p className="text-lg text-gray-600">
              Discover the latest trends in electronics, fashion, and home essentials. 
            </p>
            <div className="flex gap-4">
              <button className="bg-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-700 transition">
                Shop Now
              </button>
            </div>
          </div>

          {/* Right Placeholder */}
          <div className="md:w-1/2 h-[400px] bg-gray-200 rounded-3xl flex items-center justify-center">
            <span className="text-gray-400 font-medium">Hero Image</span>
          </div>
        </div>
      </section>
      
      {/* এখানে তোমার কার্ডগুলো আসবে */}
    </main>
  );
}