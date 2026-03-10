import React from 'react';
import TransactionItem from './TransactionItem';
import Card from './ui/Card';
import { motion, AnimatePresence } from 'framer-motion';

const TransactionList = ({ transactions }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
    >
      <Card className="bg-white p-8 h-full" hover={false}>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-slate-800">Recent Transactions</h3>
        <button className="text-indigo-600 text-sm font-semibold hover:underline">View All</button>
      </div>
      <motion.div layout className="space-y-6">
        <AnimatePresence initial={false}>
          {transactions.length > 0 ? (
            transactions.map((transaction) => (
              <TransactionItem 
                key={transaction.id}
                {...transaction}
              />
            ))
          ) : (
            <p className="text-center text-slate-400 py-4">No transactions yet</p>
          )}
        </AnimatePresence>
      </motion.div>
    </Card>
    </motion.div>
  );
};

export default TransactionList;
