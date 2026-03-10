import React from 'react';
import { motion } from 'framer-motion';
import { BarChart, Activity, TrendingUp } from 'lucide-react';

const Analytics = () => {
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
          <h1 className="text-3xl font-bold text-slate-800">Analytics Review</h1>
          <p className="text-slate-500 mt-1">Deep dive into your spending patterns</p>
        </div>
        <select className="bg-white border-none shadow-sm rounded-xl py-2 px-4 text-sm font-medium focus:ring-2 focus:ring-indigo-500/20">
          <option>This Month</option>
          <option>Last 3 Months</option>
          <option>This Year</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="w-12 h-12 bg-indigo-50 text-indigo-500 rounded-xl flex items-center justify-center">
            <Activity className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Most Active Category</p>
            <p className="text-xl font-bold text-slate-800">Food & Dining</p>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="w-12 h-12 bg-emerald-50 text-emerald-500 rounded-xl flex items-center justify-center">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Savings Trend</p>
            <p className="text-xl font-bold text-slate-800">+12.5% vs Last Month</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="w-12 h-12 bg-purple-50 text-purple-500 rounded-xl flex items-center justify-center">
            <BarChart className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Highest Expense</p>
            <p className="text-xl font-bold text-slate-800">Rent (₹20,000)</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 min-h-[400px] flex items-center justify-center">
        <div className="text-center">
          <BarChart className="w-16 h-16 text-slate-200 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-slate-800 mb-2">Detailed Charts Coming Soon</h3>
          <p className="text-slate-500 max-w-sm mx-auto">We are actively building cross-category analytical models to provide even more robust insights.</p>
        </div>
      </div>
    </motion.div>
  );
};

export default Analytics;
