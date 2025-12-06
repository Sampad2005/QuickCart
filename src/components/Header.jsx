import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ShoppingCart, User, Menu, X } from "lucide-react";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="text-2xl font-bold text-emerald-600">
            QuickCart
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-emerald-600">
              Home
            </Link>
            <span className="text-gray-700 hover:text-emerald-600 cursor-pointer">
              Categories
            </span>
            <span className="text-gray-700 hover:text-emerald-600 cursor-pointer">
              Deals
            </span>
            <span className="text-gray-700 hover:text-emerald-600 cursor-pointer">
              Stores
            </span>
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <ShoppingCart className="w-6 h-6 cursor-pointer" />

            <Link
              to="/login"
              className="bg-emerald-600 text-white px-4 py-2 rounded-lg flex items-center"
            >
              <User className="w-4 h-4 mr-2" />
              Sign In
            </Link>

            <Link
              to="/signup"
              className="border border-emerald-600 text-emerald-600 px-4 py-2 rounded-lg"
            >
              Sign Up
            </Link>
          </div>

          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-white shadow-md">
          <nav className="px-4 py-4 space-y-3">
            <Link
              to="/"
              className="block text-gray-700 hover:text-emerald-600"
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </Link>
            <span className="block text-gray-700 hover:text-emerald-600 cursor-pointer">
              Categories
            </span>
            <span className="block text-gray-700 hover:text-emerald-600 cursor-pointer">
              Deals
            </span>
            <span className="block text-gray-700 hover:text-emerald-600 cursor-pointer">
              Stores
            </span>

            <div className="pt-4 flex flex-col space-y-3">
              <Link
                to="/login"
                className="bg-emerald-600 text-white px-4 py-2 rounded-lg flex items-center justify-center"
                onClick={() => setMobileMenuOpen(false)}
              >
                <User className="w-4 h-4 mr-2" />
                Sign In
              </Link>

              <Link
                to="/signup"
                className="border border-emerald-600 text-emerald-600 px-4 py-2 rounded-lg text-center"
                onClick={() => setMobileMenuOpen(false)}
              >
                Sign Up
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
