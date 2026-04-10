import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 border-t border-gray-800 mt-16 py-12 text-center text-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-black mb-4 tracking-tight">TechShop.</h2>
        <p className="text-gray-400 mb-8 max-w-md mx-auto">Providing the best community-approved tech gear at incredible prices.</p>
        <div className="flex justify-center space-x-6 mb-8 text-gray-500">
          <a href="#" className="hover:text-white transition">Terms</a>
          <a href="#" className="hover:text-white transition">Privacy</a>
          <a href="#" className="hover:text-white transition">Contact</a>
        </div>
        <p className="text-sm text-gray-600">© {new Date().getFullYear()} TechShop Inc. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
