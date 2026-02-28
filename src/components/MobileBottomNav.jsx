import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createPageUrl } from '../utils';
import { Plane, Settings } from 'lucide-react';
import { motion } from 'framer-motion';

export default function MobileBottomNav({ currentPageName }) {
  const navigate = useNavigate();

  const navItems = [
    { name: 'FlightPlanner', icon: Plane, label: 'Flight' },
    { name: 'Settings', icon: Settings, label: 'Settings' }
  ];

  const handleNavigation = (itemName) => {
    // Each tab maintains its own history
    navigate(createPageUrl(itemName), { replace: false });
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-lg border-t border-slate-200 dark:border-slate-800 md:hidden z-50">
      <div className="flex justify-around items-center" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPageName === item.name;
          
          return (
            <button
              key={item.name}
              onClick={() => handleNavigation(item.name)}
              className="flex flex-col items-center justify-center flex-1 py-3 min-h-[44px] active:scale-95 transition-transform"
            >
              <motion.div
                animate={{ scale: isActive ? 1.1 : 1 }}
                transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                className={`flex flex-col items-center ${
                  isActive 
                    ? 'text-blue-600 dark:text-blue-400' 
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                <Icon className="w-6 h-6 mb-1" />
                <span className="text-xs font-medium">{item.label}</span>
              </motion.div>
            </button>
          );
        })}
      </div>
    </nav>
  );
}