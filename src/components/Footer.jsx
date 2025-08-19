import React from "react";
import logo from "../assets/logo.png";   // update path if needed
import name from "../assets/name.png";   // update path if needed

const Footer = () => {
  return (
    <footer className="w-full bg-[#F8F8F8] py-12 px-6">
      <div className="max-w-[1200px] mx-auto">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center md:text-left">
          {/* Logo + Description */}
          <div className="flex flex-col items-center md:items-start">
            <div className="flex items-center gap-2 mb-3">
              {/* Replace T + Text with Images */}
              <img src={logo} alt="Logo" className="w-15 h-12 object-contain" />
              <img src={name} alt="Name" className="h-8 object-contain" />
            </div>
            <p className="text-sm text-gray-600 max-w-[220px]">
              Multi-vehicle rentals made simple. All brands, one platform.
            </p>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-semibold text-gray-800 mb-3">Company</h4>
            <ul className="space-y-2 text-gray-600">
              <li><a href="#" className="hover:text-blue-600">About</a></li>
              <li><a href="#" className="hover:text-blue-600">Careers</a></li>
              <li><a href="#" className="hover:text-blue-600">Press</a></li>
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="font-semibold text-gray-800 mb-3">Support</h4>
            <ul className="space-y-2 text-gray-600">
              <li><a href="#" className="hover:text-blue-600">Help Center</a></li>
              <li><a href="#" className="hover:text-blue-600">Contact Us</a></li>
              <li><a href="#" className="hover:text-blue-600">Safety & Insurance</a></li>
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="font-semibold text-gray-800 mb-3">Legal</h4>
            <ul className="space-y-2 text-gray-600">
              <li><a href="#" className="hover:text-blue-600">Terms</a></li>
              <li><a href="#" className="hover:text-blue-600">Privacy</a></li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-300 my-8"></div>

        {/* Bottom Section */}
        <div className="text-center">
          <p className="text-sm text-gray-600">
            © 2025 Terndra Technologies
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
