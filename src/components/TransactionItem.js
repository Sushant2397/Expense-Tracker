import React from 'react';
import { Coffee, Car, Film, ShoppingCart, HelpCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const iconMap = {
  coffee: { icon: Coffee, bg: 'bg-orange-100', text: 'text-orange-600' },
  car: { icon: Car, bg: 'bg-blue-100', text: 'text-blue-600' },
  film: { icon: Film, bg: 'bg-purple-100', text: 'text-purple-600' },
  'shopping-cart': { icon: ShoppingCart, bg: 'bg-orange-100', text: 'text-orange-600' },
};

const TransactionItem = ({ name, category, amount, date, icon }) => {
  const iconData = iconMap[icon] || { icon: HelpCircle, bg: 'bg-slate-100', text: 'text-slate-600' };
  const Icon = iconData.icon;

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, x: -20, scale: 0.95 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 20, scale: 0.95 }}
      whileHover={{ scale: 1.02 }}
      className="flex items-center justify-between group cursor-pointer bg-white rounded-2xl p-2 transition-colors hover:bg-slate-50"
    >
      <div className="flex items-center gap-4">
        <div className={`w-12 h-12 ${iconData.bg} ${iconData.text} rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110`}>
          <Icon className="w-6 h-6" />
        </div>
        <div>
          <p className="font-bold text-slate-800">{name}</p>
          <p className="text-xs text-slate-400">{category} • {date}</p>
        </div>
      </div>
      <span className="font-bold text-slate-800">-₹{amount.toFixed(2)}</span>
    </motion.div>
  );
};

export default TransactionItem;
