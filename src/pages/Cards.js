import React from 'react';
import { motion } from 'framer-motion';
import { CreditCard, Plus } from 'lucide-react';

const Cards = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className="space-y-8"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">My Cards</h1>
          <p className="text-slate-500 mt-1">Manage your payment methods</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-500/30">
          <Plus className="w-5 h-5" /> Add Card
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Virtual Card 1 */}
        <div className="relative bg-gradient-to-br from-indigo-800 to-indigo-600 rounded-3xl p-8 aspect-[1.58] text-white shadow-xl shadow-indigo-200 overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-10 -mt-10 group-hover:bg-white/20 transition-colors"></div>
          <div className="relative z-10 flex flex-col justify-between h-full">
            <div className="flex justify-between items-start">
              <CreditCard className="w-8 h-8 opacity-80" />
              <span className="font-semibold tracking-widest opacity-80">VISA</span>
            </div>
            <div>
              <p className="font-mono text-xl tracking-[0.2em] mb-2 opacity-90">**** **** **** 4242</p>
              <div className="flex justify-between text-sm opacity-80">
                <span>Alex Thompson</span>
                <span>12/26</span>
              </div>
            </div>
          </div>
        </div>

        {/* Add New Card Placeholder */}
        <button className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-3xl p-8 aspect-[1.58] text-slate-400 flex flex-col items-center justify-center hover:bg-slate-100 hover:text-indigo-500 hover:border-indigo-200 transition-all">
          <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center mb-3">
            <Plus className="w-6 h-6" />
          </div>
          <span className="font-semibold">Add New Card</span>
        </button>
      </div>
    </motion.div>
  );
};

export default Cards;
