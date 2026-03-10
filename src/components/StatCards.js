import React, { useMemo } from 'react';
import { TrendingUp, ShoppingBag, Zap, PieChart } from 'lucide-react';
import { motion } from 'framer-motion';

const StatCard = ({ title, value, change, icon: Icon, variant = 'white' }) => {
  const isPrimary = variant === 'primary';
  
  return (
    <motion.div 
      variants={{
        hidden: { opacity: 0, scale: 0.9 },
        show: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 300, damping: 24 } }
      }}
      whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
      className={`rounded-3xl p-6 shadow-sm border ${
      isPrimary 
        ? 'bg-gradient-to-br from-indigo-600 to-indigo-800 text-white shadow-xl shadow-indigo-200 border-indigo-500' 
        : 'bg-white text-slate-800 border-slate-100'
    }`}>
      <div className="flex items-center justify-between mb-4">
        <span className={`${isPrimary ? 'text-indigo-100' : 'text-slate-400'} text-sm font-medium`}>
          {title}
        </span>
        <div className={`p-2 rounded-lg ${
          isPrimary ? 'bg-white/10 text-indigo-100' : 'bg-indigo-50 text-indigo-500'
        }`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
      <h2 className="text-3xl font-bold mb-1">{value}</h2>
      {change && (
        <div className={`flex items-center gap-2 text-sm ${
          isPrimary ? 'text-emerald-400' : (change.startsWith('+') ? 'text-emerald-500' : 'text-rose-500')
        }`}>
          {change.startsWith('+') ? <TrendingUp className="w-4 h-4" /> : null}
          <span>{change}</span>
        </div>
      )}
    </motion.div>
  );
};

const StatCards = ({ expenses }) => {
  const totalBalance = 12450.80; // Assuming static base balance for now
  
  const monthlySpend = useMemo(() => {
    return expenses.reduce((acc, curr) => acc + curr.amount, 0);
  }, [expenses]);

  const dailyAverage = useMemo(() => {
    return (monthlySpend / 30).toFixed(2);
  }, [monthlySpend]);

  return (
    <motion.section 
      variants={{
        hidden: { opacity: 0 },
        show: {
          opacity: 1,
          transition: { staggerChildren: 0.1 }
        }
      }}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10"
    >
      <StatCard 
        title="Total Balance" 
        value={`₹${(totalBalance - monthlySpend).toLocaleString('en-IN')}`} 
        change="+12.5% vs last month" 
        icon={PieChart}
        variant="primary" 
      />
      <StatCard 
        title="Monthly Spend" 
        value={`₹${monthlySpend.toLocaleString('en-IN')}`} 
        change="-4.2% from budget" 
        icon={ShoppingBag} 
      />
      <StatCard 
        title="Daily Average" 
        value={`₹${parseFloat(dailyAverage).toLocaleString('en-IN')}`} 
        change="Stable compared to weekly" 
        icon={Zap} 
      />
    </motion.section>
  );
};

export default StatCards;
