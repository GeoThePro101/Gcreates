import React, { useState, useEffect } from 'react';
import { FileDown, Menu, X, ArrowRight, Sparkles, Terminal, Code2 } from 'lucide-react';
import { profileData } from '../data/portfolioData';

interface NavbarProps {
  onOpenResume: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sectionIds = ['home', 'about', 'skills', 'experience', 'projects', 'services', 'workflow', 'contact'];

      // If at or near bottom of page, highlight contact
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 120) {
        setActiveSection('contact');
        return;
      }

      // If at the very top, highlight home
      if (window.scrollY < 100) {
        setActiveSection('home');
        return;
      }

      // Check section bounding rects
      let current = 'home';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          // Active when section header/top is near navbar (top <= 240px and bottom >= 120px)
          if (rect.top <= 240 && rect.bottom >= 120) {
            current = id;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent background scrolling when mobile drawer is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Experience', href: '#experience', id: 'experience' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Services', href: '#services', id: 'services' },
    { name: 'Workflow', href: '#workflow', id: 'workflow' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 w-full z-50 transform-gpu transition-all duration-500 ease-out ${
        isScrolled 
          ? 'bg-gradient-to-r from-indigo-950/95 via-purple-900/95 to-indigo-950/95 backdrop-blur-2xl border-b border-purple-500/30 shadow-2xl shadow-slate-950/70 text-white'
          : 'bg-gradient-to-r from-indigo-950/90 via-purple-900/90 to-indigo-950/90 backdrop-blur-xl border-b border-indigo-500/30 shadow-xl text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-6 lg:gap-8 h-16 sm:h-20">
          
          {/* Logo / Brand with Tech Terminal Squircle Icon */}
          <a 
            href="#home" 
            className="flex items-center gap-3 group shrink-0 cursor-pointer"
            aria-label="Go to top"
          >
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 text-white flex items-center justify-center shadow-lg shadow-indigo-500/30 group-hover:scale-110 group-hover:rotate-6 group-hover:shadow-indigo-500/60 transition-all duration-300 shrink-0 border border-white/20">
              <Terminal className="w-5 h-5 sm:w-5.5 sm:h-5.5 text-white stroke-[2.5]" />
            </div>
            <div className="min-w-0 group-hover:scale-105 group-hover:translate-x-1 transition-transform duration-300 origin-left">
              <div className="font-black text-base sm:text-lg text-white group-hover:text-cyan-300 transition-colors leading-tight flex items-center gap-2 truncate">
                <span className="truncate tracking-tight">G<span className="brand-connects">Connects</span></span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="hidden sm:inline">Open to Work</span>
                </span>
              </div>
            </div>
          </a>

          {/* Desktop Navigation Links with Glowing Pill Hover & Active Indicator */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-1.5 bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-2xl border border-white/15 shadow-inner shrink-0">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`transform-gpu px-2.5 xl:px-3 py-1.5 rounded-xl text-[11px] font-bold transition-all duration-300 ease-out whitespace-nowrap ${
                    isActive
                      ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md shadow-indigo-500/40 border border-indigo-400/40 font-black scale-[1.03]'
                      : 'text-slate-200 hover:text-white hover:bg-white/10 hover:scale-[1.04]'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Action CTAs with Hover Zoom (Desktop / Tablet) */}
          <div className="hidden sm:flex items-center gap-3 shrink-0">
            <button
              onClick={onOpenResume}
              className="transform-gpu inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black text-white bg-white/10 hover:bg-white/20 border border-white/20 hover:border-indigo-400 shadow-md hover:scale-[1.04] hover:shadow-lg transition-all duration-300 ease-out cursor-pointer min-h-[40px] whitespace-nowrap group"
            >
              <FileDown className="w-4 h-4 text-cyan-300 group-hover:scale-125 group-hover:rotate-6 transition-all duration-300" />
              <span className="group-hover:scale-105 transition-transform">Download CV</span>
            </button>

            <a
              href="#contact"
              className="transform-gpu inline-flex items-center gap-1.5 px-5 py-2 rounded-xl text-xs font-black text-white bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500 hover:from-indigo-600 hover:to-pink-600 border border-indigo-400/40 shadow-lg shadow-indigo-500/30 hover:scale-[1.04] hover:shadow-indigo-500/50 transition-all duration-300 ease-out cursor-pointer min-h-[40px] whitespace-nowrap group"
            >
              <span className="group-hover:scale-105 transition-transform">Get in Touch</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          {/* Mobile / Tablet Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={onOpenResume}
              className="sm:hidden p-2.5 rounded-xl bg-white/10 text-cyan-300 hover:bg-white/20 border border-white/20"
              title="Download CV"
              aria-label="Download CV"
            >
              <FileDown className="w-4 h-4" />
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl bg-white/10 text-white hover:bg-white/20 border border-white/20 min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer hover:scale-105 transition-transform"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer (Responsive slide-down overlay with Dark Indigo Theme) */}
      {mobileMenuOpen && (
        <div className="nav-drawer-enter lg:hidden fixed inset-0 top-16 sm:top-20 bg-gradient-to-b from-indigo-950/98 via-purple-950/98 to-indigo-950/98 backdrop-blur-2xl border-b border-indigo-500/30 px-4 pt-4 pb-8 space-y-4 shadow-2xl max-h-[calc(100vh-4rem)] overflow-y-auto z-50 text-white">
          
          <div className="flex items-center justify-between pb-3 border-b border-white/10 text-xs font-bold text-indigo-200">
            <span>Navigation Menu</span>
            <span className="flex items-center gap-1.5 text-emerald-400 font-bold text-[11px]">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Open to Work
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5 text-xs font-bold pt-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`transform-gpu p-3.5 rounded-2xl border transition-all duration-300 ease-out flex items-center justify-between min-h-[46px] hover:scale-[1.02] ${
                    isActive
                      ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-indigo-400 shadow-lg shadow-indigo-500/30 font-black'
                      : 'bg-white/5 hover:bg-indigo-600/80 text-slate-200 hover:text-white border-white/10 hover:border-indigo-400'
                  }`}
                >
                  <span>{link.name}</span>
                  <ArrowRight className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-indigo-300'}`} />
                </a>
              );
            })}
          </div>

          <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="w-full py-3.5 px-4 rounded-2xl text-xs font-black bg-white/10 text-white hover:bg-white/20 border border-white/20 flex items-center justify-center gap-2 min-h-[48px] hover:scale-105 transition-all shadow-md cursor-pointer"
            >
              <FileDown className="w-4 h-4 text-cyan-300" />
              <span>Download CV (Resume)</span>
            </button>

            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-3.5 px-4 rounded-2xl text-xs font-black bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500 text-white hover:opacity-95 text-center flex items-center justify-center gap-2 min-h-[48px] shadow-xl shadow-indigo-500/30 hover:scale-105 transition-all cursor-pointer"
            >
              <span>Get in Touch</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

        </div>
      )}
    </header>
  );
};

