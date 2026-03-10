import React from 'react';
import { motion } from 'framer-motion';
import { User, Bell, Shield, Wallet } from 'lucide-react';

const SettingsItem = ({ icon: Icon, title, description }) => (
  <div className="flex items-center justify-between p-4 hover:bg-slate-50 rounded-2xl transition-colors cursor-pointer group">
    <div className="flex items-center gap-4">
      <div className="w-12 h-12 bg-slate-100 text-slate-500 rounded-xl flex items-center justify-center group-hover:bg-indigo-50 group-hover:text-indigo-500 transition-colors">
        <Icon className="w-6 h-6" />
      </div>
      <div>
        <h4 className="font-bold text-slate-800">{title}</h4>
        <p className="text-sm text-slate-500">{description}</p>
      </div>
    </div>
    <div className="text-slate-300 group-hover:text-indigo-500 transition-colors">
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
    </div>
  </div>
);

const Settings = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className="space-y-8 max-w-3xl"
    >
      <div>
        <h1 className="text-3xl font-bold text-slate-800">Settings</h1>
        <p className="text-slate-500 mt-1">Manage your account preferences</p>
      </div>

      <div className="bg-white rounded-3xl p-4 shadow-sm border border-slate-100 space-y-2">
        <SettingsItem 
          icon={User} 
          title="Profile Information" 
          description="Update your name, email, and display picture" 
        />
        <SettingsItem 
          icon={Wallet} 
          title="Currency & Locale" 
          description="Set your default currency and date formats" 
        />
        <SettingsItem 
          icon={Bell} 
          title="Notifications" 
          description="Configure email alerts and push notifications" 
        />
        <SettingsItem 
          icon={Shield} 
          title="Security" 
          description="Change password, enable 2FA" 
        />
      </div>
    </motion.div>
  );
};

export default Settings;
