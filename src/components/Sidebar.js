import { LayoutDashboard, BarChart2, CreditCard, History, Settings, DollarSign } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const NavItem = ({ icon: Icon, label, to }) => (
  <NavLink 
    to={to} 
    className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-lg transition-all group ${
      isActive 
        ? 'sidebar-link-active text-indigo-400 bg-slate-800' 
        : 'text-slate-400 hover:text-white hover:bg-slate-800'
    }`}
  >
    <Icon className="w-5 h-5" />
    <span className="font-medium">{label}</span>
  </NavLink>
);

const Sidebar = () => {
  return (
    <aside className="glass-sidebar w-64 fixed inset-y-0 left-0 z-50 flex flex-col transition-all duration-300">
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-indigo-500 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/30">
          <DollarSign className="w-6 h-6 text-white" />
        </div>
        <span className="text-white font-bold text-xl tracking-tight">FinTrack</span>
      </div>
      
      <nav className="flex-1 mt-6 px-4 space-y-2">
        <NavItem icon={LayoutDashboard} label="Dashboard" to="/dashboard" />
        <NavItem icon={BarChart2} label="Analytics" to="/analytics" />
        <NavItem icon={CreditCard} label="Cards" to="/cards" />
        <NavItem icon={History} label="History" to="/history" />
      </nav>

      <div className="p-6 border-t border-slate-800">
        <NavItem icon={Settings} label="Settings" to="/settings" />
      </div>
    </aside>
  );
};

export default Sidebar;
