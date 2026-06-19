import React from 'react';
import { FiGithub, FiLinkedin } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer className="w-full bg-card-custom border-t border-slate-200/50 dark:border-slate-800/80 py-8 px-6 mt-auto">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Developed by credits */}
        <div className="text-center sm:text-left">
          <p className="text-sm font-bold text-text-custom">
            Developed By <span className="text-gradient font-extrabold">Deepak Botla</span>
          </p>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-1.5 font-medium">
            © 2026 TaskFlow. All Rights Reserved.
          </p>
        </div>

        {/* Social Icons */}
        <div className="flex items-center gap-3">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/40 border border-slate-200/60 dark:border-slate-800 text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-primary transition-all duration-200 hover:scale-105 flex items-center justify-center cursor-pointer shadow-2xs"
            aria-label="GitHub Profile"
          >
            <FiGithub className="w-4.5 h-4.5" />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/40 border border-slate-200/60 dark:border-slate-800 text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-primary transition-all duration-200 hover:scale-105 flex items-center justify-center cursor-pointer shadow-2xs"
            aria-label="LinkedIn Profile"
          >
            <FiLinkedin className="w-4.5 h-4.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
