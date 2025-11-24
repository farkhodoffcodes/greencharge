import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Recycle, Disc, CircuitBoard, Leaf } from 'lucide-react';
import { Visual3D } from './Visual3D';
import { generateOptimizationAdvice } from '../services/geminiService';

export const Hero: React.FC = () => {
  const [advice, setAdvice] = useState<string | null>(null);
  const [loadingAdvice, setLoadingAdvice] = useState(false);

  const handleOptimization = async () => {
    setLoadingAdvice(true);
    const text = await generateOptimizationAdvice("Arlington Heights Station", 42);
    setAdvice(text);
    setLoadingAdvice(false);
  };

  return (
    <section className="w-full min-h-screen pt-24 md:pt-32 pb-12 px-4 md:px-16 flex flex-col md:flex-row">
      
      {/* Left Content */}
      <div className="w-full md:w-1/2 flex flex-col justify-center space-y-8 relative z-10">
        
        {/* Header Tag */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2 text-sm font-medium text-gray-600"
        >
          <Leaf size={16} className="text-brand-green" />
          <p>Power Stations for a <span className="text-gray-900 font-bold">Green Planet</span></p>
        </motion.div>

        {/* Main Title */}
        <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-medium text-gray-900 leading-[1.1] tracking-tight"
        >
           <span className="flex items-start gap-2">
              <ArrowUpRight className="mt-2 md:mt-4 w-8 h-8 md:w-12 md:h-12 text-gray-400 stroke-1" />
              Next Generation <span className="text-brand-green/80">.</span>
           </span>
           Vehicle Charger <span className="text-brand-green/80">.</span>
        </motion.h1>

        {/* Description */}
        <motion.p 
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ duration: 0.7, delay: 0.3 }}
           className="text-gray-500 max-w-md text-lg"
        >
          Say hello to the next-gen ai-based electric vehicle charging stations
        </motion.p>

        {/* Buttons */}
        <motion.div 
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.7, delay: 0.4 }}
           className="flex flex-wrap items-center gap-4"
        >
          <button 
            onClick={handleOptimization}
            disabled={loadingAdvice}
            className="bg-[#cceb5e] text-gray-900 px-8 py-4 rounded-full font-semibold hover:bg-[#bfe04e] transition-colors flex items-center gap-2"
          >
            {loadingAdvice ? 'Analyzing...' : 'Optimize Charge'}
          </button>
          <button className="bg-white border border-gray-200 text-gray-600 px-8 py-4 rounded-full font-medium hover:border-gray-400 transition-colors flex items-center gap-2">
            Browse electric grid <span className="ml-2">→</span>
          </button>
        </motion.div>
        
        {/* Gemini Output Area (Dynamic) */}
        {advice && (
           <motion.div
             initial={{ height: 0, opacity: 0 }}
             animate={{ height: 'auto', opacity: 1 }}
             className="bg-white/60 backdrop-blur-sm border-l-4 border-brand-green p-4 rounded-r-xl max-w-md text-sm text-gray-800 shadow-sm"
           >
             <p className="font-semibold mb-1">AI Optimization:</p>
             {advice}
           </motion.div>
        )}

        {/* Stats / Icons */}
        <motion.div 
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ duration: 0.7, delay: 0.6 }}
           className="flex flex-col gap-4 pt-8"
        >
            <div className="flex items-center gap-6 text-sm font-semibold text-gray-700">
                <span>gbt 125.000</span>
                <span>ISO 15118</span>
                <span>EV - 27.00 °C</span>
            </div>
            <div className="flex items-center gap-4 text-gray-900">
                <Recycle size={24} strokeWidth={1.5} />
                <CircuitBoard size={24} strokeWidth={1.5} />
                <Disc size={24} strokeWidth={1.5} />
                <div className="w-6 h-6 rounded-full border-2 border-gray-900 flex items-center justify-center">
                   <div className="w-2 h-2 bg-gray-900 rounded-full"></div>
                </div>
            </div>
        </motion.div>
      </div>

      {/* Right Content - Visual */}
      <div className="w-full md:w-1/2 relative">
         <Visual3D />
      </div>

    </section>
  );
};