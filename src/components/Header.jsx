import React, { useState } from "react";
import { ShoppingCart, User, Menu, X } from "lucide-react";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <h1 className="text-2xl font-bold text-emerald-600">QuickCart</h1>

          <nav className="hidden md:flex items-center space-x-8">
            <span className="text-gray-700 hover:text-emerald-600 cursor-pointer">Home</span>
            <span className="text-gray-700 hover:text-emerald-600 cursor-pointer">Categories</span>
            <span className="text-gray-700 hover:text-emerald-600 cursor-pointer">Deals</span>
            <span className="text-gray-700 hover:text-emerald-600 cursor-pointer">Stores</span>
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <ShoppingCart className="w-6 h-6" />
            <button className="bg-emerald-600 text-white px-4 py-2 rounded-lg">
              <User className="inline w-4 h-4 mr-2" /> Sign In
            </button>
          </div>

          <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
