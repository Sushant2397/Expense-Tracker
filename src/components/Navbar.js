import React from 'react';
import { Search, Bell } from 'lucide-react';

const Navbar = () => {
  return (
    <header className="flex items-center justify-between mb-10">
      <div className="relative w-96">
        <span className="absolute inset-y-0 left-0 flex items-center pl-3">
          <Search className="w-5 h-5 text-slate-400" />
        </span>
        <input 
          className="w-full bg-white border-none rounded-2xl py-3 pl-10 pr-4 shadow-sm focus:ring-2 focus:ring-indigo-500/20 placeholder-slate-400" 
          placeholder="Search transactions..." 
          type="text" 
        />
      </div>
      
      <div className="flex items-center gap-6">
        <button className="relative p-2 text-slate-400 hover:text-indigo-600 transition-colors">
          <Bell className="w-6 h-6" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
        </button>
        
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-sm font-semibold text-slate-800">Alex Thompson</p>
            <p className="text-xs text-slate-400">Pro Plan</p>
          </div>
          <img 
            alt="User Profile" 
            className="w-10 h-10 rounded-xl object-cover ring-2 ring-indigo-100" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCuUp0Bo3UD4tGiYq4siyJhhTmh-f5npm296hCm4QCtEFYZdRNWIioAmdZ7GZYFrRnkEMcnV-afAKSLQ3Oz1FvLlX5Z1w6asNs7iZixYbfd6n3FyIZlpr9DVZNs4DW4lGaBm-mnpC3vaF6906vP6XAWQ1FJWkMJftuCjyGq8tJ02KMC7xH7TvC_2zAh8bPSw5nDJMjpmfjg-UcUaudqEjowjv35i4-B1We3d_-2JGFymuItGAurvhTLNiCBDhmuTT_Mg6G2LWdLS9A" 
          />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
