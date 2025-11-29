import React from 'react';
import { ShoppingCart, Facebook, Instagram, MessageCircle } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-stone-900 text-stone-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          
          {/* Logo */}
          <div className="flex items-center gap-2 mb-6 md:mb-0">
            <div className="bg-green-700 text-white p-2 rounded-lg">
              <ShoppingCart size={20} />
            </div>
            <span className="font-bold text-xl text-white">SK Agri Store</span>
          </div>

          {/* Links */}
          <div className="flex space-x-6 mb-6 md:mb-0 text-sm">
            <a href="#home" className="hover:text-green-400 transition">Home</a>
            <a href="#products" className="hover:text-green-400 transition">Products</a>
            <a href="#about" className="hover:text-green-400 transition">About</a>
            <a href="#contact" className="hover:text-green-400 transition">Contact</a>
          </div>

          {/* Socials */}
          <div className="flex space-x-4">
            <a href="#" className="bg-stone-800 p-2 rounded-full hover:bg-green-600 hover:text-white transition">
              <Facebook size={20} />
            </a>
            <a href="#" className="bg-stone-800 p-2 rounded-full hover:bg-pink-600 hover:text-white transition">
              <Instagram size={20} />
            </a>
            <a href="#" className="bg-stone-800 p-2 rounded-full hover:bg-green-500 hover:text-white transition">
              <MessageCircle size={20} />
            </a>
          </div>
        </div>

        <hr className="border-stone-800 my-8" />

        <div className="text-center text-sm text-stone-500">
          <p>&copy; 2025 SK Agri Store. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;