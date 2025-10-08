'use client';

import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black flex items-center justify-center relative overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 border border-yellow-500/10 rounded-full animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 border border-gray-600/10 rotate-45"></div>
        <div className="absolute top-1/2 right-1/6 w-32 h-32 bg-gradient-to-r from-yellow-500/5 to-transparent rounded-full blur-3xl"></div>
      </div>

      <div className="text-center z-10 px-4 max-w-6xl mx-auto">
        {/* Main Heading */}
        <div className="mb-8">
          <div className="flex justify-center mb-4">
            <Sparkles className="text-yellow-500 animate-pulse" size={32} />
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6">
            <span className="bg-gradient-to-r from-yellow-300 via-yellow-400 to-yellow-600 bg-clip-text text-transparent animate-gradient">
              Redefining Fashion
            </span>
            <br />
            <span className="text-white font-light">With</span>{' '}
            <span className="bg-gradient-to-r from-yellow-500 to-yellow-300 bg-clip-text text-transparent">
              Elegance
            </span>
          </h1>
        </div>

        {/* Subheading */}
        <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto font-light leading-relaxed">
          Where timeless sophistication meets contemporary design. Experience luxury fashion 
          that transforms your style and elevates your confidence.
        </p>

        {/* CTA Buttons */}
        {/* <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button className="bg-gradient-to-r from-yellow-400 to-yellow-600 hover:from-yellow-500 hover:to-yellow-700 text-black font-semibold px-8 py-6 text-lg rounded-full shadow-2xl transform hover:scale-105 transition-all duration-300 hover:shadow-yellow-500/25 group">
            Shop Now
            <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform duration-300" size={20} />
          </Button>
          <Button 
            variant="outline" 
            className="border-2 border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black px-8 py-6 text-lg rounded-full transition-all duration-300 group"
          >
            View Collection
          </Button>
        </div> */}

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 max-w-4xl mx-auto">
          {[
            { number: '10K+', label: 'Happy Customers' },
            { number: '10+', label: 'Premium Products' },
            { number: '2+', label: 'Countries Served' },
            { number: '6+', label: 'Years Experience' },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-yellow-400 mb-2">
                {stat.number}
              </div>
              <div className="text-gray-400 text-sm md:text-base">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes gradient {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }

        .animate-gradient {
          background-size: 400% 400%;
          animation: gradient 4s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}