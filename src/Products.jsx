import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { products } from './productsData'; // Import the data

const Products = () => {
  const [filter, setFilter] = useState('All');

  const filteredProducts = filter === 'All' 
    ? products 
    : products.filter(p => p.category === filter);

  return (
    <section id="products" className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section matching your image */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <span className="bg-green-100 text-green-800 text-sm font-bold px-4 py-1.5 rounded-full inline-block mb-4">
            Our Products
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-stone-900 mb-6">
            Premium Agriculture Products
          </h2>
          <p className="text-stone-600 text-lg">
            Discover our wide range of high-quality agricultural products designed to help you achieve better harvests.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {['All', 'Plants', 'Tools', 'Fertilizers'].map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-6 py-2.5 rounded-full font-medium transition duration-300 border ${
                filter === category
                  ? 'bg-green-700 text-white border-green-700'
                  : 'bg-white text-stone-600 border-gray-200 hover:border-green-500 hover:text-green-700'
              }`}
            >
              {category === 'All' ? 'All Products' : category}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
            <Link to={`/product/${product.id}`} key={product.id} className="group">
              <div className="bg-white rounded-2xl shadow-sm border border-stone-100 overflow-hidden hover:shadow-xl transition duration-300">
                
                {/* Image & Badge */}
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={product.img} 
                    alt={product.name} 
                    className="w-full h-full object-cover transform group-hover:scale-105 transition duration-500"
                  />
                  {product.badge && (
                    <span className="absolute top-4 right-4 bg-yellow-400 text-yellow-900 text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                      {product.badge}
                    </span>
                  )}
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="text-lg font-bold text-stone-900 mb-1">{product.name}</h3>
                  <p className="text-stone-500 text-sm mb-3">{product.category}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-xl font-bold text-green-700">{product.price}</span>
                    <span className="text-sm font-medium text-stone-900 underline group-hover:text-green-600">
                      View Details
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Products;