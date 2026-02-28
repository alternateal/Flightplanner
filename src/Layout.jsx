import React, { useEffect } from 'react';
import { ThemeProvider } from 'next-themes';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import MobileBottomNav from './components/MobileBottomNav';
import NavigationHeader from './components/NavigationHeader';

export default function Layout({ children, currentPageName }) {
  const location = useLocation();

  useEffect(() => {
    // Sync with system dark mode
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e) => {
      document.documentElement.classList.toggle('dark', e.matches);
    };
    handleChange(mediaQuery);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const pageVariants = {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 }
  };

  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <div 
        className="min-h-screen select-none overscroll-none"
        style={{
          paddingTop: 'env(safe-area-inset-top)',
          paddingLeft: 'env(safe-area-inset-left)',
          paddingRight: 'env(safe-area-inset-right)',
          paddingBottom: 'env(safe-area-inset-bottom)'
        }}
      >
        <NavigationHeader currentPageName={currentPageName} />
        <AnimatePresence mode="wait">
          <motion.main
            key={location.pathname}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="pb-20 md:pb-0"
          >
            {children}
          </motion.main>
        </AnimatePresence>
        <MobileBottomNav currentPageName={currentPageName} />
      </div>
    </ThemeProvider>
  );
}