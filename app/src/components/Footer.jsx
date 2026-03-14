import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-surface-variant/50 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <span className="material-symbols-outlined text-primary text-2xl font-bold">auto_awesome</span>
              <span className="font-headline text-xl font-extrabold tracking-tight">CaptionHub</span>
            </Link>
            <p className="text-on-surface-variant text-sm leading-relaxed mb-6">
              The world's most advanced AI-powered social media assistant. Creating viral content has never been easier.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-background flex items-center justify-center hover:bg-primary/10 hover:text-primary transition-all">
                <span className="material-symbols-outlined text-lg">share</span>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-background flex items-center justify-center hover:bg-primary/10 hover:text-primary transition-all">
                <span className="material-symbols-outlined text-lg">alternate_email</span>
              </a>
            </div>
          </div>
          <div>
            <h4 className="font-bold text-on-surface mb-6">Tools</h4>
            <ul className="space-y-4">
              <li><Link to="/instagram" className="text-sm text-on-surface-variant hover:text-primary">Instagram Captions</Link></li>
              <li><Link to="/tiktok" className="text-sm text-on-surface-variant hover:text-primary">TikTok Captions</Link></li>
              <li><Link to="/love-captions" className="text-sm text-on-surface-variant hover:text-primary">Bio Generator</Link></li>
              <li><a href="#" className="text-sm text-on-surface-variant hover:text-primary">Hashtag Finder</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-on-surface mb-6">Product</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-sm text-on-surface-variant hover:text-primary">Pricing</a></li>
              <li><a href="#" className="text-sm text-on-surface-variant hover:text-primary">API Documentation</a></li>
              <li><a href="#" className="text-sm text-on-surface-variant hover:text-primary">Success Stories</a></li>
              <li><a href="#" className="text-sm text-on-surface-variant hover:text-primary">About Us</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-on-surface mb-6">Legal</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-sm text-on-surface-variant hover:text-primary">Privacy Policy</a></li>
              <li><a href="#" className="text-sm text-on-surface-variant hover:text-primary">Terms of Service</a></li>
              <li><a href="#" className="text-sm text-on-surface-variant hover:text-primary">Cookie Policy</a></li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-surface-variant/30 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-on-surface-variant font-medium">© 2024 CaptionHub. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="text-xs text-on-surface-variant hover:text-primary">Security</a>
            <a href="#" className="text-xs text-on-surface-variant hover:text-primary">Status</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
