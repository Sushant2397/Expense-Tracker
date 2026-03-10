import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Filter, Download } from 'lucide-react';
import TransactionItem from '../components/TransactionItem';

const History = () => {
  // Mock data for the history page
  const pastTransactions = [
    { id: '1', name: 'Whole Foods Market', category: 'Groceries', amount: 12050.20, date: 'Mar 8, 2024', icon: 'shopping-cart' },
    { id: '2', name: 'Uber Ride', category: 'Transport', amount: 2033.50, date: 'Mar 7, 2024', icon: 'car' },
    { id: '3', name: 'Netflix Subscription', category: 'Entertainment', amount: 1327.99, date: 'Mar 5, 2024', icon: 'film' },
    { id: '4', name: 'Starbucks', category: 'Food & Drink', amount: 539.50, date: 'Mar 4, 2024', icon: 'coffee' },
    { id: '5', name: 'Amazon Prime', category: 'Shopping', amount: 11537.00, date: 'Mar 1, 2024', icon: 'shopping-cart' },
    { id: '6', name: 'City Utility Bill', category: 'Bills', amount: 7055.00, date: 'Feb 28, 2024', icon: 'help-circle' }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className="space-y-8"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Transaction History</h1>
          <p className="text-slate-500 mt-1">Review your past financial activities</p>
        </div>
        
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors">
            <Filter className="w-4 h-4" /> Filter
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors">
            <Calendar className="w-4 h-4" /> Date Range
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl text-sm font-medium hover:bg-indigo-700 transition-colors">
            <Download className="w-4 h-4" /> Export CSV
          </button>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
        <div className="space-y-6">
          {pastTransactions.map((transaction, index) => (
            <motion.div 
              key={transaction.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <TransactionItem {...transaction} />
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default History;
