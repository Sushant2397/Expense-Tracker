import React, { forwardRef, useId } from 'react';

const Input = forwardRef(({ label, type = 'text', placeholder, value, onChange, className = '', ...props }, ref) => {
  const id = useId();
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      {label && <label htmlFor={id} className="text-sm font-semibold text-slate-700">{label}</label>}
      <input
        id={id}
        ref={ref}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full bg-slate-50 border-slate-200 rounded-xl py-3 px-4 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all placeholder-slate-400"
        {...props}
      />
    </div>
  );
});

Input.displayName = 'Input';

export default Input;
