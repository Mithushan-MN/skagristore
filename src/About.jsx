import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center gap-12">
          
          {/* Text Content */}
          <div className="md:w-1/2">
            <h2 className="text-3xl font-bold text-green-800 mb-6">About SK Agri Store</h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              At SK Agri Store, we are dedicated to empowering farmers and home gardeners with the best resources available. 
              Founded with a passion for sustainable agriculture, we provide a wide range of agricultural products including 
              fresh vegetable plants, durable farming tools, and high-grade fertilizers.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              Whether you are managing a large crop field or a small backyard garden, our mission is to support your growth 
              with quality products and expert advice.
            </p>
            <button className="bg-green-700 text-white px-6 py-3 rounded-lg font-medium hover:bg-green-800 transition">
              Read Our Story
            </button>
          </div>

          {/* Image Content */}
          <div className="md:w-1/2 relative">
            <div className="absolute -inset-4 bg-green-100 rounded-xl transform rotate-3 -z-10"></div>
            <img 
              src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=1770&auto=format&fit=crop" 
              alt="Farmer checking crops" 
              className="rounded-xl shadow-lg w-full object-cover h-[400px]"
            />
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default About;