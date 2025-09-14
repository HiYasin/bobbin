'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    // Reset form
    setFormData({ name: '', email: '', message: '' });
  };

  const contactInfo = [
    {
      icon: <MapPin size={24} />,
      title: 'Visit Our Store',
      details: ['5,6,Shadharghat', 'Chittagong, Bangladesh.'],
    },
    {
      icon: <Phone size={24} />,
      title: 'Call Us',
      details: ['Hotline: 09647-469626', 'Phone: 01326-892752'],
    },
    {
      icon: <Mail size={24} />,
      title: 'Email Us',
      details: ['bobbinapparels@gmail.com'],
    },
    {
      icon: <Clock size={24} />,
      title: 'Store Hours',
      details: ['Mon - Fri: 9AM - 8PM', 'Sat - Sun: 10AM - 6PM'],
    },
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-to-t from-black to-gray-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 right-20 w-40 h-40 border border-yellow-500/10 rotate-45 animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-32 h-32 bg-gradient-to-r from-yellow-500/5 to-transparent rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
              Contact Us
            </span>
          </h2>
          <p className="text-gray-400 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            Ready to elevate your style? Get in touch with our fashion experts
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-yellow-600 mx-auto mt-6 rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Contact Form */}
          <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-2xl p-8 border border-gray-700/50 backdrop-blur-sm">
            <h3 className="text-2xl font-bold text-white mb-6">Send us a Message</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-yellow-400 font-medium mb-2">
                  Full Name
                </label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="bg-gray-800/50 border-2 border-gray-600/50 focus:border-yellow-500 text-white placeholder-gray-400 rounded-lg h-12 transition-all duration-300"
                  placeholder="Enter your full name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-yellow-400 font-medium mb-2">
                  Email Address
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="bg-gray-800/50 border-2 border-gray-600/50 focus:border-yellow-500 text-white placeholder-gray-400 rounded-lg h-12 transition-all duration-300"
                  placeholder="Enter your email address"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-yellow-400 font-medium mb-2">
                  Message
                </label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={5}
                  className="bg-gray-800/50 border-2 border-gray-600/50 focus:border-yellow-500 text-white placeholder-gray-400 rounded-lg transition-all duration-300 resize-none"
                  placeholder="Tell us about your fashion needs..."
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-yellow-400 to-yellow-600 hover:from-yellow-500 hover:to-yellow-700 text-black font-semibold py-3 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-yellow-500/25"
              >
                Send Message
              </Button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-white mb-6">Get in Touch</h3>
              <p className="text-gray-300 leading-relaxed mb-8">
                We{"'"}d love to hear from you. Whether you have questions about our collections, 
                need styling advice, or want to schedule a consultation, our team is here to help.
              </p>
            </div>

            {/* Contact Info Cards */}
            <div className="grid gap-6">
              {contactInfo.map((info, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-gray-800/30 to-gray-900/30 rounded-xl p-6 border border-gray-700/50 hover:border-yellow-500/50 transition-all duration-300 group hover:transform hover:scale-105"
                >
                  <div className="flex items-start space-x-4">
                    <div className="text-yellow-400 group-hover:text-yellow-300 transition-colors duration-300 mt-1">
                      {info.icon}
                    </div>
                    <div>
                      <h4 className="text-white font-semibold mb-2 group-hover:text-yellow-400 transition-colors duration-300">
                        {info.title}
                      </h4>
                      {info.details.map((detail, idx) => (
                        <p key={idx} className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                          {detail}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div className="bg-gradient-to-r from-yellow-400/10 to-yellow-600/10 rounded-xl p-6 border border-yellow-500/30">
              <h4 className="text-white font-semibold mb-4">Follow Us</h4>
              <div className="flex space-x-4">
                <a
                  href="https://www.instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-yellow-400 hover:text-yellow-300 font-medium transition-colors duration-300 hover:underline"
                >
                  Instagram
                </a>
                <a
                  href="https://www.facebook.com/profile.php?id=61575720514966"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-yellow-400 hover:text-yellow-300 font-medium transition-colors duration-300 hover:underline"
                >
                  Facebook
                </a>
                <a
                  href="https://www.twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-yellow-400 hover:text-yellow-300 font-medium transition-colors duration-300 hover:underline"
                >
                  Twitter
                </a>
                <a
                  href="https://www.linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-yellow-400 hover:text-yellow-300 font-medium transition-colors duration-300 hover:underline"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-20 pt-8 border-t border-gray-700/50 text-center">
          <p className="text-gray-400 mb-2">
            © 2024 BOBBIN APPARELS. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm">
            Crafted with passion for fashion excellence
          </p>
        </div>
      </div>
    </section>
  );
}