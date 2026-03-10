import React, { useState, useRef, useEffect, useCallback } from 'react';
import Input from './ui/Input';
import Button from './ui/Button';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-hot-toast';

const ExpenseForm = ({ isOpen, onClose, onSubmit }) => {
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food & Drink');
  const [icon, setIcon] = useState('coffee');
  
  const firstInputRef = useRef(null);

  useEffect(() => {
    if (isOpen && firstInputRef.current) {
      firstInputRef.current.focus();
    }
  }, [isOpen]);

  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    if (!name || !amount) return;

    onSubmit({
      name,
      amount: parseFloat(amount),
      category,
      icon
    });

    // Trigger toast notification
    toast.success('Expense added successfully!');

    // Reset form
    setName('');
    setAmount('');
    setCategory('Food & Drink');
    setIcon('coffee');
    onClose();
  }, [name, amount, category, icon, onSubmit, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" 
            onClick={onClose}
          />
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', duration: 0.5, bounce: 0.3 }}
            className="relative bg-white rounded-3xl w-full max-w-md p-8 shadow-2xl"
          >
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-bold text-slate-800">Add New Expense</h3>
              <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <Input 
            ref={firstInputRef}
            label="Expense Name" 
            placeholder="e.g. Starbucks Coffee" 
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          
          <Input 
            label="Amount (₹)" 
            type="number" 
            step="0.01"
            placeholder="0.00" 
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
          />

          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-slate-700">Category</label>
            <select 
              className="w-full bg-slate-50 border-slate-200 rounded-xl py-3 px-4 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-slate-800"
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
                // Simple mapping for icon
                const map = {
                  'Food & Drink': 'coffee',
                  'Transport': 'car',
                  'Entertainment': 'film',
                  'Shopping': 'shopping-cart'
                };
                setIcon(map[e.target.value] || 'help-circle');
              }}
            >
              <option>Food & Drink</option>
              <option>Transport</option>
              <option>Entertainment</option>
              <option>Shopping</option>
            </select>
          </div>

          <div className="pt-4">
            <Button type="submit" className="w-full py-4 text-lg">
              Add Expense
            </Button>
          </div>
        </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ExpenseForm;
