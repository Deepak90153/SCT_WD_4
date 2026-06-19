import React, { useState, useEffect } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { TaskProvider } from './context/TaskContext';
import AppRoutes from './routes/AppRoutes';
import { motion, AnimatePresence } from 'framer-motion';

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <BrowserRouter>
      <ThemeProvider>
        <TaskProvider>
          <AnimatePresence mode="wait">
            {loading ? (
              <motion.div
                key="loader"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: 'easeInOut' }}
                className="fixed inset-0 bg-[#0F172A] z-50 flex flex-col items-center justify-center gap-6"
              >
                {/* Visual Brand Logo */}
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: [0.8, 1.1, 1], opacity: 1 }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                  className="flex items-center gap-3.5"
                >
                  <svg className="w-16 h-16 rounded-2xl shadow-xl" viewBox="0 0 100 100" fill="none">
                    <defs>
                      <linearGradient id="splash-logo-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#6366F1" />
                        <stop offset="100%" stopColor="#22D3EE" />
                      </linearGradient>
                    </defs>
                    <rect width="100" height="100" rx="26" fill="url(#splash-logo-grad)" />
                    <path d="M30 52 L43 65 L70 34" stroke="white" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span className="font-heading font-extrabold text-4xl tracking-tight text-white select-none">
                    TaskFlow
                  </span>
                </motion.div>
                
                {/* Progress bar loader */}
                <div className="w-48 h-1 rounded-full bg-slate-800 overflow-hidden relative">
                  <motion.div
                    initial={{ left: '-100%' }}
                    animate={{ left: '100%' }}
                    transition={{ repeat: Infinity, duration: 1.3, ease: 'linear' }}
                    className="absolute top-0 bottom-0 w-1/2 bg-gradient-to-r from-[#6366F1] to-[#22D3EE]"
                  />
                </div>
                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1 animate-pulse select-none">
                  Organize Smarter. Achieve Faster.
                </span>
              </motion.div>
            ) : (
              <motion.div
                key="content"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="min-h-screen flex flex-col"
              >
                <AppRoutes />
              </motion.div>
            )}
          </AnimatePresence>
        </TaskProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}
