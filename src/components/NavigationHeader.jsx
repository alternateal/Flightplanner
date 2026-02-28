import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function NavigationHeader({ currentPageName }) {
  const navigate = useNavigate();
  
  // Don't show back button on main pages
  const mainPages = ['FlightPlanner', 'Settings'];
  const showBackButton = !mainPages.includes(currentPageName);

  if (!showBackButton) return null;

  return (
    <header className="sticky top-0 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
      <div className="flex items-center h-14 px-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigate(-1)}
          className="mr-2"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h1 className="text-lg font-semibold">{currentPageName}</h1>
      </div>
    </header>
  );
}