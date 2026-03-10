import React, { useState, useEffect, useCallback } from 'react';
import StatCards from '../components/StatCards';
import SpendingChart from '../components/SpendingChart';
import TransactionList from '../components/TransactionList';
import ExpenseForm from '../components/ExpenseForm';
import Button from '../components/ui/Button';
import { Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { fetchExpenses, addExpense as addExpenseAPI } from '../services/api';

const Dashboard = () => {
  const [expenses, setExpenses] = useState([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getExpenses = async () => {
      try {
        const data = await fetchExpenses();
        setExpenses(data);
      } catch (error) {
        console.error('Failed to fetch expenses:', error);
      } finally {
        setLoading(false);
      }
    };
    getExpenses();
  }, []);

  const handleAddExpense = useCallback(async (expenseData) => {
    try {
      const newExpense = await addExpenseAPI(expenseData);
      setExpenses((prev) => [newExpense, ...prev]);
    } catch (error) {
      console.error('Failed to add expense:', error);
    }
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div 
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-8"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[1, 2, 3].map(i => (
                <div key={i} className="h-40 bg-slate-100 rounded-3xl animate-pulse"></div>
              ))}
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 h-72 bg-slate-100 rounded-3xl animate-pulse"></div>
              <div className="h-96 bg-slate-100 rounded-3xl animate-pulse"></div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <StatCards expenses={expenses} />
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <SpendingChart />
              <TransactionList transactions={expenses} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Button 
        variant="fab" 
        onClick={() => setIsFormOpen(true)}
        aria-label="Add Expense"
      >
        <Plus className="w-8 h-8" />
      </Button>

      <ExpenseForm 
        isOpen={isFormOpen} 
        onClose={() => setIsFormOpen(false)} 
        onSubmit={handleAddExpense}
      />
    </>
  );
};

export default Dashboard;
