import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle } from 'lucide-react';
import { products } from './productsData';

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === parseInt(id));
  const [formStatus, setFormStatus] = useState(false);

  if (!product) {
    return <div className="text-center py-20">Product not found. <Link to="/" className="text-green-600">Go Back</Link></div>;
  }

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setFormStatus(true); // Simulate form submission
  };

  return (
    <div className="bg-stone-50 min-h-screen pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Button */}
        <Link to="/" className="inline-flex items-center text-stone-500 hover:text-green-700 mb-8 transition">
          <ArrowLeft size={20} className="mr-2" /> Back to Products
        </Link>

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-stone-100">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            
            {/* Left: Image Section */}
            <div className="h-96 lg:h-auto relative bg-stone-100">
              <img 
                src={product.img} 
                alt={product.name} 
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>

            {/* Right: Details & Contact Form */}
            <div className="p-8 lg:p-12">
              <span className="text-green-600 font-semibold tracking-wide uppercase text-sm">
                {product.category}
              </span>
              <h1 className="text-3xl lg:text-4xl font-serif font-bold text-stone-900 mt-2 mb-4">
                {product.name}
              </h1>
              <p className="text-2xl font-bold text-green-700 mb-6">{product.price}</p>
              
              <p className="text-stone-600 leading-relaxed mb-8">
                {product.description}
              </p>

              {/* Specifications List */}
              <div className="mb-10 bg-stone-50 p-6 rounded-xl">
                <h3 className="font-bold text-stone-900 mb-4">Product Specifications:</h3>
                <ul className="space-y-2">
                  {product.specs.map((spec, index) => (
                    <li key={index} className="flex items-center text-stone-600 text-sm">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                      {spec}
                    </li>
                  ))}
                </ul>
              </div>

              <hr className="border-stone-200 my-8" />

              {/* Inquiry Form */}
              <div>
                <h3 className="text-xl font-bold text-stone-900 mb-4">Interested? Get a Quote</h3>
                {formStatus ? (
                  <div className="bg-green-50 text-green-800 p-4 rounded-lg flex items-center">
                    <CheckCircle className="mr-3" /> Thank you! We will contact you soon.
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-4">
                    <input 
                      type="text" 
                      placeholder="Your Name" 
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500 outline-none"
                    />
                    <input 
                      type="email" 
                      placeholder="Your Email" 
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500 outline-none"
                    />
                    <textarea 
                      placeholder={`I am interested in ${product.name}...`}
                      rows="3"
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500 outline-none"
                    ></textarea>
                    <button type="submit" className="w-full bg-stone-900 text-white font-bold py-3 rounded-lg hover:bg-green-700 transition">
                      Send Inquiry
                    </button>
                  </form>
                )}
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;