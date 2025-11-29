import React, { useState } from 'react';
import { Menu, X, ShoppingCart, Phone, MessageCircle } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: 'Home', href: '#home' },
    { name: 'Products', href: '#products' },
    { name: 'Tools', href: '#tools' },
    { name: 'Fertilizers', href: '#fertilizers' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      {/* Main Navbar */}
      <nav className="bg-white shadow-lg fixed w-full top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            {/* Logo */}
            <a href='/' className="flex items-center gap-3">
              <div className="bg-green-700 text-white p-3 rounded-xl shadow-md">
                <ShoppingCart size={28} />
              </div>
              <span className="font-bold text-2xl text-green-800">SK Agri Store</span>
            </a>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center space-x-10">
              {links.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-gray-700 hover:text-green-700 font-semibold text-lg transition duration-300"
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* Desktop Contact Buttons (Call + WhatsApp) */}
            <div className="hidden lg:flex items-center gap-4">
              <a
                href="tel:+94779320736"
                className="flex items-center gap-3 bg-green-700 text-white px-6 py-3.5 rounded-full hover:bg-green-800 transition shadow-xl font-bold text-lg"
              >
                <Phone size={22} />
                +94779320736
              </a>

              
            </div>

            {/* Mobile Menu Toggle */}
            <div className="lg:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-gray-700 hover:text-green-700 focus:outline-none"
              >
                {isOpen ? <X size={32} /> : <Menu size={32} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isOpen && (
          <div className="lg:hidden bg-white border-t border-gray-200">
            <div className="px-4 pt-4 pb-6 space-y-3">
              {links.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-4 py-3 text-lg font-medium text-gray-800 hover:text-green-700 hover:bg-green-50 rounded-lg transition"
                >
                  {link.name}
                </a>
              ))}

              {/* Mobile Call & WhatsApp Buttons */}
              <div className="pt-4 grid grid-cols-1 gap-3">
                <a
                  href="tel:+94779320736"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center gap-3 bg-green-700 text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:bg-green-800 transition"
                >
                  <Phone size={24} />
                  Call
                </a>

                <a
                  href="https://wa.me/94779320736?text=Hi!%20I'm%20interested%20in%20your%20agricultural%20products%20🌱"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center gap-3 bg-[#25D366] text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:bg-[#128C7E] transition"
                >
                  <MessageCircle size={24} />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Floating Call & WhatsApp Buttons - Visible on ALL screens (except very large where navbar buttons are enough) */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-4 lg:hidden">
        {/* WhatsApp Floating */}
        <a
          href="https://wa.me/94779320736?text=Hi!%20I'm%20interested%20in%20your%20agricultural%20products%20🌱"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center w-16 h-16 bg-[#25D366] text-white rounded-full shadow-2xl hover:scale-110 transition-all duration-300 animate-bounce"
          aria-label="WhatsApp Us"
        >
          <MessageCircle size={32} />
        </a>

        {/* Call Floating */}
        <a
          href="tel:+94779320736"
          className="flex items-center justify-center w-16 h-16 bg-green-600 text-white rounded-full shadow-2xl hover:scale-110 transition-all duration-300 animate-pulse"
          aria-label="Call Us"
        >
          <Phone size={32} />
        </a>
      </div>

      {/* Optional: Add small floating buttons on large screens too (bottom-right corner) */}
      <div className="hidden lg:fixed lg:bottom-8 lg:right-8 lg:z-40 lg:flex lg:flex-col lg:gap-4">
        <a
          href="https://wa.me/94779320736?text=Hi!%20I'm%20interested%20in%20your%20agricultural%20products%20🌱"
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 bg-[#25D366] text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-all duration-300"
          aria-label="WhatsApp"
        >
          <MessageCircle size={28} />
        </a>
        <a
          href="tel:+94779320736"
          className="w-14 h-14 bg-green-700 text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-all duration-300"
          aria-label="Call"
        >
          <Phone size={28} />
        </a>
      </div>
    </>
  );
};

export default Navbar;