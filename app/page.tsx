'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowDown } from 'lucide-react';
import HomePage from '@/components/HomePage';

export default function LandingPage() {
  const [showHome, setShowHome] = useState(false);

  const exploreClick = () => {
    setShowHome(true);
  };

  if (showHome) {
    return <HomePage />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black flex items-center justify-center relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gray-800/10 to-transparent animate-pulse"></div>
      
      {/* Decorative Elements */}
      <div className="absolute top-20 left-20 w-32 h-32 border border-yellow-500/20 rotate-45 opacity-30"></div>
      <div className="absolute bottom-20 right-20 w-24 h-24 border border-yellow-400/30 rotate-12 opacity-40"></div>
      <div className="absolute top-1/2 left-10 w-16 h-16 border border-gray-500/20 rounded-full opacity-20"></div>

      <div className="text-center z-10 px-4 animate-fade-in">
        {/* Main Title */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight">
          <span className="bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 bg-clip-text text-transparent animate-shimmer">
            Welcome To
          </span>
          <br />
          <span className="bg-gradient-to-r from-yellow-300 via-yellow-400 to-yellow-500 bg-clip-text text-transparent font-extrabold tracking-wider">
            BOBBIN APPARELS
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-gray-400 text-lg md:text-xl mb-12 max-w-2xl mx-auto font-light">
          Discover the epitome of luxury fashion where elegance meets contemporary style
        </p>

        {/* CTA Button */}
        <Button
          onClick={exploreClick}
          className="bg-gradient-to-r from-yellow-400 to-yellow-600 hover:from-yellow-500 hover:to-yellow-700 text-black font-semibold px-8 py-6 text-lg rounded-full shadow-2xl transform hover:scale-105 transition-all duration-300 hover:shadow-yellow-500/25 group"
        >
          Explore Bobbin
          <ArrowDown className="ml-2 group-hover:translate-y-1 transition-transform duration-300" size={20} />
        </Button>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-yellow-500/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-yellow-500 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes shimmer {
          0%, 100% {
            background-position: -200% center;
          }
          50% {
            background-position: 200% center;
          }
        }

        .animate-fade-in {
          animation: fade-in 1.5s ease-out;
        }

        .animate-shimmer {
          background-size: 400% 100%;
          animation: shimmer 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}