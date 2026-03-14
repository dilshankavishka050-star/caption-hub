import React from 'react';
import { Link } from 'react-router-dom';

const TopNavBar = () => {
  return (
    <nav className="sticky top-0 z-50 glass-header border-b border-surface-variant/50">
      <div className="max-w-7xl mx-auto px-6 h-18 flex items-center justify-between py-4">
        <div className="flex items-center gap-10">
          <Link to="/" className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-3xl font-bold">auto_awesome</span>
            <span className="font-headline text-xl font-extrabold tracking-tight text-on-surface">CaptionHub</span>
          </Link>
          <div className="hidden lg:flex items-center gap-8">
            <Link to="/" className="text-sm font-semibold text-primary transition-colors">Home</Link>
            <Link to="/instagram" className="text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors">Instagram Captions</Link>
            <Link to="/tiktok" className="text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors">TikTok Captions</Link>
            <Link to="/love-captions" className="text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors">Bio Generator</Link>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-2.5 rounded-full hover:bg-surface-variant/50 text-on-surface-variant transition-colors">
            <span className="material-symbols-outlined">search</span>
          </button>
          <button className="btn-gradient text-on-primary px-6 py-2.5 rounded-full text-sm font-bold shadow-soft transition-transform active:scale-95 hidden lg:block">
            Get Started
          </button>
          <button className="p-2.5 text-on-surface-variant lg:hidden">
            <span className="material-symbols-outlined">menu</span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default TopNavBar;
