import React from "react";
import { ShoppingCart, Home, Grid, User, Facebook, Twitter, Instagram } from "lucide-react";

const Footer = () => {
  return (
    <>
      {/* Desktop Footer */}
      <footer className="hidden md:block bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">

          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-8">

            <div className="flex items-center">
              <ShoppingCart className="h-8 w-8 mr-2 text-emerald-500" />
              <h4 className="text-xl font-bold">QuickCart</h4>
            </div>
            <div className="text-gray-400 text-sm mt-2">Fresh groceries delivered fast.</div>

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
            
            <div>
              <h4 className="font-bold mb-3">Subscribe</h4>
              <p className="text-gray-400 text-sm mb-2">Get the latest deals and more.</p>
              <form className="flex">
                <input type="email" placeholder="Your email" className="bg-gray-800 text-white rounded-l-md py-2 px-3 w-full focus:outline-none"/>
                <button className="bg-emerald-600 text-white rounded-r-md py-2 px-4 hover:bg-emerald-700">Subscribe</button>
              </form>
            </div>

            <div>
              <h4 className="font-bold mb-3">Follow Us</h4>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-white"><Facebook /></a>
                <a href="#" className="text-gray-400 hover:text-white"><Twitter /></a>
                <a href="#" className="text-gray-400 hover:text-white"><Instagram /></a>
              </div>
            </div>

          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-500 text-sm text-center md:text-left">
              © 2025 QuickCart. All rights reserved.
            </p>
            <div className="flex space-x-4 mt-4 md:mt-0">
                <img src="/card-logos.png" alt="Payment methods" className="h-6"/>
            </div>
          </div>

        </div>
      </footer>

      {/* Mobile Bottom Navbar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t shadow-lg py-2 flex justify-around items-center">
        <button className="flex flex-col items-center text-emerald-600 w-full py-2">
          <Home className="h-6 w-6" />
          <span className="text-xs">Home</span>
        </button>
        <button className="flex flex-col items-center text-gray-500 hover:text-emerald-600 w-full py-2">
          <Grid className="h-6 w-6" />
          <span className="text-xs">Categories</span>
        </button>
        <button className="flex flex-col items-center text-gray-500 hover:text-emerald-600 w-full py-2 relative">
          <ShoppingCart className="h-6 w-6" />
          <span className="absolute -top-1 right-8 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">3</span>
          <span className="text-xs mt-1">Cart</span>
        </button>
        <button className="flex flex-col items-center text-gray-500 hover:text-emerald-600 w-full py-2">
          <User className="h-6 w-6" />
          <span className="text-xs">Account</span>
        </button>
      </div>
    </>
  );
};

export default Footer;
