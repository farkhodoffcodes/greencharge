import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, BatteryCharging } from 'lucide-react';

export const Visual3D: React.FC = () => {
  return (
    <div className="relative w-full h-[500px] md:h-[700px] flex items-center justify-center perspective-1000">
      
      {/* Background Abstract Shape mimicking the glass building */}
      <motion.div 
        initial={{ opacity: 0, rotateY: -10, scale: 0.9 }}
        animate={{ opacity: 1, rotateY: 0, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="relative w-[80%] h-[70%] md:w-[600px] md:h-[500px]"
      >
        {/* The "Building" Image - Abstract Green/Tech */}
        <div className="absolute inset-0 rounded-3xl overflow-hidden shadow-2xl transform rotate-x-6 rotate-z-2 transition-transform hover:scale-[1.02] duration-500">
           <img 
            src="https://images.unsplash.com/photo-1527011046414-4781f1f94f8c?q=80&w=1974&auto=format&fit=crop" 
            alt="Green Station Structure" 
            className="w-full h-full object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-brand-green/20 to-transparent mix-blend-overlay"></div>
        </div>

        {/* Floating Elements */}

        {/* Card 1: Station Info */}
        <motion.div 
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="absolute -left-8 md:-left-12 top-20 bg-white/20 backdrop-blur-md border border-white/40 p-6 rounded-3xl shadow-lg w-56 text-white"
        >
            <div className="flex justify-between items-start mb-4">
                <div className="w-full h-24 relative">
                   {/* Abstract map lines */}
                   <svg className="absolute inset-0 w-full h-full opacity-50" viewBox="0 0 100 100">
                        <path d="M10 10 L90 30 L50 80" fill="none" stroke="currentColor" strokeWidth="1" />
                        <circle cx="50" cy="50" r="3" fill="currentColor" />
                   </svg>
                </div>
            </div>
            <h3 className="text-sm font-medium text-gray-900">Station n. 3456</h3>
            <p className="text-xs text-gray-700">(4 km - 12000 v)</p>
        </motion.div>

        {/* Card 2: Battery/Status */}
        <motion.div 
          initial={{ y: 60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="absolute -right-4 md:-right-16 top-32 bg-white/30 backdrop-blur-xl border border-white/50 p-6 rounded-3xl shadow-lg w-48 h-64 flex flex-col items-center justify-center"
        >
           {/* Battery Graphic */}
           <div className="w-12 h-32 bg-gray-200/50 rounded-full relative overflow-hidden mb-4">
              <div className="absolute bottom-0 left-0 w-full h-[70%] bg-gradient-to-t from-blue-500 via-teal-400 to-brand-green animate-pulse"></div>
           </div>
        </motion.div>

        {/* Location Info Bottom Right */}
        <motion.div 
             initial={{ x: 20, opacity: 0 }}
             animate={{ x: 0, opacity: 1 }}
             transition={{ delay: 0.9 }}
             className="absolute -right-4 md:-right-8 bottom-12 md:bottom-24 flex items-center gap-4 bg-white/80 backdrop-blur-sm p-3 pr-6 rounded-full shadow-sm"
        >
            <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                <MapPin size={18} className="text-gray-800" />
            </div>
            <div>
                <p className="text-xs font-bold text-gray-900">3456 Duffy Street</p>
                <p className="text-xs text-gray-500">Arlington Heights</p>
            </div>
        </motion.div>
         <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
             className="absolute -right-4 md:-right-8 bottom-0 md:bottom-12 text-xs underline decoration-gray-400 underline-offset-4 text-gray-600 cursor-pointer"
         >
             Closest station to you
         </motion.div>

      </motion.div>
    </div>
  );
};