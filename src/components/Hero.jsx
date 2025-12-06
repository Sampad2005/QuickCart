import React, { useState } from "react";
import { Search, Clock, MapPin, Package, Star } from "lucide-react";

const Hero = () => {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <section className="relative bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 py-16 md:py-24 overflow-hidden">
      {/* Decorative Blur Elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
      <div
        className="absolute bottom-0 left-0 w-64 h-64 bg-teal-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"
        style={{ animationDelay: "1s" }}
      ></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-sm mb-6">
            <Clock className="w-4 h-4 text-emerald-600" />
            <span className="text-sm font-medium text-gray-700">
              Delivery in 30 minutes
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Fresh Groceries
            <span className="block bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
              Delivered Fast
            </span>
          </h2>

          <p className="text-lg md:text-xl text-gray-600 mb-10">
            Shop from local stores and get fresh products delivered to your doorstep in minutes.
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-8">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search for products, stores, or categories..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full py-4 pl-12 pr-4 rounded-2xl border-2 border-gray-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100 transition-all outline-none text-gray-700 bg-white shadow-lg"
              />
            </div>
          </div>

          {/* Quick Stats */}
          <div className="flex justify-center space-x-8 text-sm text-gray-600">
            <div className="flex items-center space-x-2">
              <MapPin className="w-4 h-4 text-emerald-600" />
              <span>500+ Stores</span>
            </div>
            <div className="flex items-center space-x-2">
              <Package className="w-4 h-4 text-emerald-600" />
              <span>10,000+ Products</span>
            </div>
            <div className="flex items-center space-x-2">
              <Star className="w-4 h-4 text-emerald-600" />
              <span>4.8 Rating</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
