const MOCK_EXPENSES = [
  { id: 1, name: 'Starbucks Coffee', category: 'Food & Drink', amount: 12.50, date: '2h ago', icon: 'coffee' },
  { id: 2, name: 'Uber Ride', category: 'Transport', amount: 24.00, date: '5h ago', icon: 'car' },
  { id: 3, name: 'Netflix Subscription', category: 'Entertainment', amount: 15.99, date: 'Yesterday', icon: 'film' },
  { id: 4, name: 'Whole Foods Market', category: 'Food & Drink', amount: 182.40, date: '2 days ago', icon: 'shopping-cart' },
];

export const fetchExpenses = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(MOCK_EXPENSES);
    }, 800);
  });
};

export const addExpense = (expense) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newExpense = {
        ...expense,
        id: Date.now(),
        date: 'Just now'
      };
      resolve(newExpense);
    }, 500);
  });
};
