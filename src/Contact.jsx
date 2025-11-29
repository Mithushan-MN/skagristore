import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-green-800">Contact Us</h2>
          <p className="text-gray-600 mt-2">Have questions? We are here to help.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          
          {/* Contact Info */}
          <div className="bg-green-800 text-white p-8 rounded-2xl shadow-lg flex flex-col justify-center">
            <h3 className="text-2xl font-bold mb-6">Get in Touch</h3>
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="bg-green-700 p-3 rounded-full">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-green-200 text-sm">Phone</p>
                  <p className="font-semibold">+94 77 9320736</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="bg-green-700 p-3 rounded-full">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-green-200 text-sm">Email</p>
                  <p className="font-semibold">sayaksan115@gmail.com</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="bg-green-700 p-3 rounded-full">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-green-200 text-sm">Location</p>
                  <p className="font-semibold">Thirukkovil, Ampara, Srilanka.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Your Name</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                <input 
                  type="email" 
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                <textarea 
                  rows="4" 
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition"
                  placeholder="How can we help you?"
                ></textarea>
              </div>
              <button 
                type="submit" 
                className="w-full bg-green-700 text-white font-bold py-3 rounded-lg hover:bg-green-800 transition"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;