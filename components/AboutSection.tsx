'use client';

import { Users, Award, Star, Heart } from 'lucide-react';
import Image from 'next/image';
import missionImage from "@/assets/bobbin_team.jpeg";
import imagePlaceHolder from "@/assets/fashion_college.jpeg";

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-gradient-to-b from-black to-gray-900 relative">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-10 w-40 h-40 border border-gray-700/30 rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 left-10 w-24 h-24 bg-yellow-500/5 rounded-full blur-2xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
              About Us
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-yellow-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div>
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
                Crafting Excellence in
                <span className="text-yellow-400"> Fashion</span>
              </h3>
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                Since 2019, BOBBIN APPARELS has been at the forefront of luxury fashion,
                creating timeless pieces that blend contemporary design with traditional craftsmanship.
                Our commitment to excellence and attention to detail has made us a trusted name
                in the fashion industry.
              </p>
              <p className="text-gray-400 leading-relaxed">
                We believe that fashion is more than just clothing—it{"'"}s a form of self-expression,
                a way to tell your unique story. Every piece in our collection is carefully designed
                and crafted to help you make a statement that{"'"}s uniquely yours.
              </p>
            </div>

            {/* Values */}
            <div className="grid grid-cols-2 gap-6">
              {[
                { icon: <Award className="text-yellow-400" size={24} />, title: 'Premium Quality', desc: 'Finest materials and craftsmanship' },
                { icon: <Users className="text-yellow-400" size={24} />, title: 'Customer First', desc: 'Your satisfaction is our priority' },
                { icon: <Star className="text-yellow-400" size={24} />, title: 'Innovation', desc: 'Cutting-edge fashion trends' },
                { icon: <Heart className="text-yellow-400" size={24} />, title: 'Passion', desc: 'Love for fashion excellence' },
              ].map((value, index) => (
                <div key={index} className="bg-gray-800/50 p-4 rounded-lg border border-gray-700/50 hover:border-yellow-500/50 transition-all duration-300 group">
                  <div className="flex items-center mb-2">
                    <div className="group-hover:scale-110 transition-transform duration-300">
                      {value.icon}
                    </div>
                    <h4 className="text-white font-semibold ml-3">{value.title}</h4>
                  </div>
                  <p className="text-gray-400 text-sm">{value.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Image Placeholder */}
          <div className="relative">
            <div className="aspect-[4/5] bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl overflow-hidden shadow-2xl border border-gray-700/50">
              <Image
                src={imagePlaceHolder.src}
                alt="Fashion Collection"
                width={1000}
                height={1200}
                className="object-cover"
              />
              <div className="w-full h-full flex items-center justify-center absolute inset-0 bg-black/50 opacity-0 hover:opacity-100 transition-opacity duration-300">
                <div className="text-center">
                  <div className="w-32 h-32 mx-auto mb-4 bg-gradient-to-r from-yellow-400/20 to-yellow-600/20 rounded-full flex items-center justify-center">
                    <Users size={48} className="text-yellow-400" />
                  </div>
                  <p className="text-gray-400 text-lg">Fashion Collection</p>
                  <p className="text-gray-500 text-sm mt-2">Premium clothing showcase</p>

                </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-20 h-20 border-2 border-yellow-400/30 rounded-full"></div>
            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-yellow-500/10 rounded-full blur-xl"></div>
          </div>
        </div>

        {/* Mission Statement */}
        <div className="mt-20 text-center">
          <div className="bg-gradient-to-r from-gray-800/50 to-gray-900/50 rounded-2xl p-8 md:p-12 border border-gray-700/50 backdrop-blur-sm">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">Our Mission</h3>
            <p className="text-gray-300 text-lg max-w-4xl mx-auto leading-relaxed">
              &quot;To create exceptional fashion experiences that inspire confidence, celebrate individuality,
              and redefine what it means to dress with purpose. We{"'"}re not just making clothes;
              we{"'"}re crafting the future of fashion.&quot;
            </p>
            <div className="mt-6">
              <span className="text-yellow-400 font-semibold">— BOBBIN APPARELS Team</span>
            </div>
            <div>
              <Image
                src={missionImage.src}
                alt="BOBBIN APPARELS Team"
                width={600}
                height={450}
                className="mx-auto mt-4 rounded-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}