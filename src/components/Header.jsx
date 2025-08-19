import React, { useState } from 'react';
import { Menu, X, Smartphone, LogIn } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="w-full bg-white shadow-md relative z-50">
      <div className="max-w-[1304px] mx-auto px-4">
        <div className="flex items-center justify-between h-[74px]">
          {/* Logo Section */}
          <div className="flex items-center gap-2">
            <img 
              src="/logo.png" 
              alt="Logo" 
              className="w-[50px] h-[50px] object-contain"
            />
            <img 
              src="/name.png" 
              alt="Brand Name" 
              className="h-[40px] object-contain"
            />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <div className="flex items-center gap-3">
              <a href="#" className="px-[10px] py-[10px] text-gray-800 hover:text-blue-600 transition-colors">Home</a>
              <a href="#" className="px-[10px] py-[10px] text-gray-800 hover:text-blue-600 transition-colors">How it Works</a>
              <a href="#" className="px-[10px] py-[10px] text-gray-800 hover:text-blue-600 transition-colors">About Us</a>
              <a href="#" className="px-[10px] py-[10px] text-gray-800 hover:text-blue-600 transition-colors">Contact Us</a>
            </div>
            
            <div className="flex items-center gap-6">
              <button className="flex items-center gap-2 bg-[#0566E5] text-white px-8 py-3 rounded-xl font-medium hover:bg-blue-700 transition-colors">
                <Smartphone size={20} />
                Get the App
              </button>
              <button className="flex items-center gap-2 border border-gray-400 text-gray-800 px-[10px] py-3 rounded-xl font-medium hover:bg-gray-50 transition-colors">
                <LogIn size={20} />
                Log In
              </button>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-white shadow-lg border-t">
            <nav className="flex flex-col p-4">
              <a href="#" className="py-3 text-gray-800 hover:text-blue-600">Home</a>
              <a href="#" className="py-3 text-gray-800 hover:text-blue-600">How it Works</a>
              <a href="#" className="py-3 text-gray-800 hover:text-blue-600">About Us</a>
              <a href="#" className="py-3 text-gray-800 hover:text-blue-600">Contact Us</a>
              <div className="flex flex-col gap-3 pt-4">
                <button className="flex items-center justify-center gap-2 bg-[#0566E5] text-white py-3 rounded-xl font-medium">
                  <Smartphone size={20} />
                  Get the App
                </button>
                <button className="flex items-center justify-center gap-2 border border-gray-400 text-gray-800 py-3 rounded-xl font-medium">
                  <LogIn size={20} />
                  Log In
                </button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
