'use client';

import { Shirt, Scissors, Sparkles, ShoppingBag } from 'lucide-react';
import Link from 'next/link';

export default function ServicesSection() {
  const services = [
    {
      icon: <Shirt size={40} />,
      title: 'Custom Clothing',
      description: 'Tailored to perfection with your unique measurements and style preferences. Experience the luxury of personalized fashion.',
      features: ['Personal consultation', 'Premium fabrics', 'Perfect fit guarantee'],
    },
    {
      icon: <Sparkles size={40} />,
      title: 'Modern Wear',
      description: 'Contemporary designs that blend current trends with timeless elegance. Stay ahead of fashion with our curated collections.',
      features: ['Latest trends', 'Versatile designs', 'Quality materials'],
    },
    {
      icon: <ShoppingBag size={40} />,
      title: 'Premium Accessories',
      description: 'Complete your look with our exclusive range of accessories. From jewelry to bags, find the perfect finishing touch.',
      features: ['Designer pieces', 'Limited editions', 'Luxury materials'],
    },
    {
      icon: <Scissors size={40} />,
      title: 'Alteration Services',
      description: 'Expert tailoring services to ensure your garments fit perfectly. Our skilled craftsmen deliver precision in every stitch.',
      features: ['Expert tailors', 'Quick turnaround', 'Satisfaction guaranteed'],
    },
  ];

  return (
    <section id="services" className="py-20 bg-gradient-to-b from-gray-900 to-black relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/6 w-64 h-64 border border-yellow-500/10 rounded-full animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/6 w-48 h-48 bg-gradient-to-r from-yellow-500/5 to-transparent rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Our <span className="bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">Services</span>
          </h2>
          <p className="text-gray-400 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            Discover our comprehensive range of fashion services designed to meet all your style needs
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-yellow-600 mx-auto mt-6 rounded-full"></div>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-2xl p-8 border border-gray-700/50 hover:border-yellow-500/50 transition-all duration-500 hover:transform hover:scale-105 hover:shadow-2xl hover:shadow-yellow-500/10 backdrop-blur-sm"
            >
              {/* Icon */}
              <div className="mb-6">
                <div className="w-20 h-20 bg-gradient-to-r from-yellow-400/20 to-yellow-600/20 rounded-2xl flex items-center justify-center group-hover:from-yellow-400/30 group-hover:to-yellow-600/30 transition-all duration-300 group-hover:scale-110">
                  <div className="text-yellow-400 group-hover:text-yellow-300 transition-colors duration-300">
                    {service.icon}
                  </div>
                </div>
              </div>

              {/* Content */}
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-yellow-400 transition-colors duration-300">
                {service.title}
              </h3>
              
              <p className="text-gray-300 leading-relaxed mb-6 group-hover:text-gray-200 transition-colors duration-300">
                {service.description}
              </p>

              {/* Features */}
              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                    <div className="w-2 h-2 bg-yellow-400 rounded-full mr-3 group-hover:bg-yellow-300 transition-colors duration-300"></div>
                    {feature}
                  </li>
                ))}
              </ul>

              {/* Hover Effect Line */}
              <div className="mt-6 pt-6 border-t border-gray-700/50 group-hover:border-yellow-500/30 transition-colors duration-300">
                <div className="flex items-center text-yellow-400 font-medium group-hover:text-yellow-300 transition-colors duration-300">
                  <span>Learn more</span>
                  <div className="ml-2 transform group-hover:translate-x-2 transition-transform duration-300">
                    →
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-yellow-400/10 to-yellow-600/10 rounded-2xl p-8 md:p-12 border border-yellow-500/30 backdrop-blur-sm">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Ready to Transform Your Style?
            </h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Experience the BOBBIN APPARELS difference. Contact us today to schedule your personal consultation.
            </p>
            <button className="bg-gradient-to-r from-yellow-400 to-yellow-600 hover:from-yellow-500 hover:to-yellow-700 text-black font-semibold px-8 py-3 rounded-full transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-yellow-500/25">
              <Link href="https://wa.me/+8801516764570">
                Book Consultation
              </Link>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}