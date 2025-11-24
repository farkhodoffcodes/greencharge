import React from 'react';
import { Menu, Sliders } from 'lucide-react';
import { motion } from 'framer-motion';

export const Navbar: React.FC = () => {
  return (
    <motion.nav 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="w-full flex justify-between items-center py-8 px-8 md:px-16 fixed top-0 z-50 bg-[#e8e8e6]/80 backdrop-blur-sm"
    >
      {/* Left: Logo & Menu */}
      <div className="flex items-center gap-8">
        <div className="w-12 h-12 rounded-full bg-brand-green flex items-center justify-center text-brand-dark font-bold text-xl shadow-sm">
          g
        </div>
        <button className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors">
          <Menu size={20} />
          <span className="hidden sm:block">Menu</span>
        </button>
      </div>

      {/* Center: Links */}
      <div className="hidden md:flex items-center gap-8 font-medium text-gray-500">
        <a href="#" className="text-gray-900 relative group">
          Charge
          <span className="absolute -bottom-2 left-0 w-full h-0.5 bg-gray-900 transform scale-x-100 transition-transform origin-left"></span>
        </a>
        <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
        <a href="#" className="hover:text-gray-900 transition-colors">Optimize</a>
      </div>

      {/* Right: Toggle */}
      <div className="flex items-center">
        <div className="flex items-center border border-gray-800 rounded-full p-1 pl-4 gap-3 hover:bg-white/50 transition-colors cursor-pointer group">
          <span className="text-xs font-medium">+8k v</span>
          <div className="w-10 h-10 rounded-full bg-transparent border border-gray-300 group-hover:border-gray-800 flex items-center justify-center transition-all">
            <Sliders size={16} className="text-gray-800" />
          </div>
        </div>
      </div>
    </motion.nav>
  );
};