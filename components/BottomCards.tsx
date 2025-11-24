import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Battery, ArrowUpCircle } from 'lucide-react';

const cards = [
    {
        title: "Take more power now",
        subtitle: "0.95 k at 7300 v",
        action: "Add",
        icon: Zap,
        img: "https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=2070&auto=format&fit=crop"
    },
    {
        title: "Charger for any kind",
        subtitle: "3840 k at 8800 v",
        action: "Buy",
        icon: Battery,
        img: "https://images.unsplash.com/photo-1533558759809-a049029c7020?q=80&w=1915&auto=format&fit=crop"
    },
    {
        title: "Upgrade charge level",
        subtitle: "level . 3846 - 36",
        action: "Get",
        icon: ArrowUpCircle,
        img: "https://images.unsplash.com/photo-1498084393753-b411b2d26b34?q=80&w=1932&auto=format&fit=crop"
    }
];

export const BottomCards: React.FC = () => {
  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-6 px-4 md:px-16 pb-12">
        {cards.map((card, index) => (
            <motion.div
                key={index}
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                className="bg-gray-100 border border-white rounded-[40px] p-3 flex items-center gap-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer group"
            >
                <div className="w-16 h-16 rounded-full overflow-hidden shrink-0 relative">
                    <img src={card.img} alt="feature" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                     <div className="absolute inset-0 bg-black/20"></div>
                </div>
                <div className="flex-1">
                    <h4 className="text-sm font-semibold text-gray-900 leading-tight">{card.title}</h4>
                    <p className="text-xs text-gray-500 mt-1">({card.subtitle})</p>
                </div>
                <button className="bg-black text-white text-xs font-medium px-6 py-3 rounded-full hover:bg-gray-800 transition-colors">
                    {card.action}
                </button>
            </motion.div>
        ))}
    </div>
  );
};