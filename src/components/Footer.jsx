import React from "react";
import { ShoppingCart, Home, Grid, User } from "lucide-react";

const Footer = () => {
  return (
    <>
      {/* Desktop Footer */}
      <footer className="hidden md:block bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">

            <div>
              <h4 className="text-xl font-bold mb-3">QuickCart</h4>
              <p className="text-gray-400 text-sm">Fresh groceries delivered fast.</p>
            </div>

            <div>
              <h4 className="font-bold mb-3">Company</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>About Us</li>
                <li>Careers</li>
                <li>Press</li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-3">Support</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>Help Center</li>
                <li>Contact</li>
                <li>FAQs</li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-3">Legal</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>Terms</li>
                <li>Privacy</li>
                <li>Cookies</li>
              </ul>
            </div>

          </div>

          <p className="text-gray-500 text-sm text-center">
            © 2025 QuickCart. All rights reserved.
          </p>

        </div>
      </footer>

      {/* Mobile Bottom Navbar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t shadow-lg py-3 flex justify-around">
        <button className="flex flex-col items-center text-emerald-600">
          <Home className="h-6 w-6" />
          <span className="text-xs">Home</span>
        </button>
        <button className="flex flex-col items-center text-gray-500">
          <Grid className="h-6 w-6" />
          <span className="text-xs">Categories</span>
        </button>
        <button className="flex flex-col items-center text-gray-500 relative">
          <ShoppingCart className="h-6 w-6" />
          <span className="absolute -top-2 right-3 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">3</span>
          <span className="text-xs mt-1">Cart</span>
        </button>
        <button className="flex flex-col items-center text-gray-500">
          <User className="h-6 w-6" />
          <span className="text-xs">Account</span>
        </button>
      </div>
    </>
  );
};

export default Footer;
