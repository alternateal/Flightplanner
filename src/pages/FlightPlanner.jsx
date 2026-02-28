import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { RefreshCw } from 'lucide-react';

export default function FlightPlanner() {
    const [htmlContent, setHtmlContent] = useState('');
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [pullDistance, setPullDistance] = useState(0);
    const [touchStart, setTouchStart] = useState(0);

    const loadContent = async () => {
        const res = await fetch('https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6990ddb0b18680acdf7d7c08/66e26a5a9_beagle-pup-150-flight-planner_6.html');
        const html = await res.text();
        setHtmlContent(html);
    };

    useEffect(() => {
        loadContent();
    }, []);

    const handleRefresh = async () => {
        setIsRefreshing(true);
        await loadContent();
        setTimeout(() => setIsRefreshing(false), 800);
    };

    const handleTouchStart = (e) => {
        if (window.scrollY === 0) {
            setTouchStart(e.touches[0].clientY);
        }
    };

    const handleTouchMove = (e) => {
        if (touchStart && window.scrollY === 0) {
            const distance = e.touches[0].clientY - touchStart;
            if (distance > 0) {
                setPullDistance(Math.min(distance, 120));
            }
        }
    };

    const handleTouchEnd = () => {
        if (pullDistance > 80) {
            handleRefresh();
        }
        setPullDistance(0);
        setTouchStart(0);
    };

    return (
        <div 
            className="w-full h-screen relative"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
        >
            {/* Pull to refresh indicator */}
            <motion.div
                className="absolute top-0 left-0 right-0 flex justify-center items-center z-50"
                style={{ height: pullDistance }}
                animate={{ opacity: pullDistance > 40 ? 1 : pullDistance / 40 }}
            >
                <motion.div
                    animate={{ rotate: isRefreshing ? 360 : pullDistance * 2 }}
                    transition={isRefreshing ? { duration: 1, repeat: Infinity, ease: 'linear' } : {}}
                >
                    <RefreshCw className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </motion.div>
            </motion.div>

            {htmlContent && (
                <iframe 
                    srcDoc={htmlContent}
                    className="w-full h-full border-0"
                    title="Flight Planner"
                />
            )}
        </div>
    );
}