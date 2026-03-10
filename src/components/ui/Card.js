import React from 'react';

const Card = ({ children, className = '', hover = true, padding = 'p-6' }) => {
  return (
    <div className={`bg-white rounded-3xl border border-slate-100 shadow-sm ${padding} ${hover ? 'card-hover' : ''} ${className}`}>
      {children}
    </div>
  );
};

export default Card;
