import React from 'react';
import { Users, Truck, Award, Leaf, Clock, ShieldCheck } from 'lucide-react';

const features = [
  {
    icon: Users,
    title: "Expert Team",
    desc: "Experienced agricultural specialists providing guidance and support",
    color: "bg-green-500", // Green for Team
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    desc: "Quick and reliable delivery to your doorstep across the region",
    color: "bg-blue-500", // Blue for Delivery
  },
  {
    icon: Award,
    title: "Quality Assured",
    desc: "All products are certified and tested for maximum effectiveness",
    color: "bg-yellow-500", // Yellow for Quality
  },
  {
    icon: Leaf,
    title: "Eco-Friendly",
    desc: "Sustainable and environmentally conscious agricultural solutions",
    color: "bg-emerald-500", // Teal/Green for Eco
  },
  {
    icon: Clock,
    title: "24/7 Support",
    desc: "Round-the-clock customer support for all your agricultural needs",
    color: "bg-purple-500", // Purple for Support
  },
  {
    icon: ShieldCheck,
    title: "Trusted Brand",
    desc: "Years of experience serving farmers and gardeners with reliability",
    color: "bg-orange-500", // Orange for Trust
  },
];

const Features = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Optional Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-stone-900">Why Choose Us</h2>
          <p className="text-stone-500 mt-2">Dedicated to your agricultural success</p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((item, index) => (
            <div 
              key={index} 
              className="bg-white p-8 rounded-2xl border border-stone-100 shadow-sm hover:shadow-lg transition-shadow duration-300 flex flex-col items-start"
            >
              {/* Icon Box */}
              <div className={`${item.color} p-3 rounded-xl text-white mb-6 shadow-md`}>
                <item.icon size={28} strokeWidth={2} />
              </div>
              
              {/* Text Content */}
              <h3 className={`text-xl font-bold text-stone-900 mb-3`}>
                {item.title}
              </h3>
              <p className="text-stone-500 leading-relaxed text-sm">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;