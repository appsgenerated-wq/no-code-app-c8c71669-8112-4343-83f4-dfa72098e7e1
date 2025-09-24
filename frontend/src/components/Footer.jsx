import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1">
            <h3 className="text-2xl font-bold mb-4">Monopoly Online</h3>
            <p className="text-gray-400">
              The classic game, for modern players.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4 text-gray-300">Product</h4>
            <ul className="space-y-2">
              <li><a href="#features" className="text-gray-400 hover:text-white transition-colors">Features</a></li>
              <li><Link to="/register" className="text-gray-400 hover:text-white transition-colors">Create Account</Link></li>
              <li><Link to="/dashboard" className="text-gray-400 hover:text-white transition-colors">Lobby</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4 text-gray-300">Legal</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 MonopolyApp. A demonstrative project. Not affiliated with Hasbro.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
