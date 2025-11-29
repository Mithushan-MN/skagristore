import React from 'react';

const Hero = () => {
  return (
    <div id="home" className="relative h-screen flex items-center justify-center">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1560493676-04071c5f467b" }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
          Fresh Agricultural Products for Your <span className="text-green-400">Farm & Garden</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
          We provide high-quality seeds, durable tools, and premium fertilizers to ensure you get the best harvests every season.
        </p>
        <a 
          href="#products" 
          className="inline-block bg-green-600 hover:bg-green-700 text-white font-semibold px-8 py-4 rounded-full shadow-xl transition transform hover:-translate-y-1"
        >
          Explore Products
        </a>
      </div>
    </div>
  );
};

export default Hero;