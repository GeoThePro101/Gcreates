import React from 'react';
import { FileDown, Mail, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { profileData } from '../data/portfolioData';

interface ResumeCtaSectionProps {
  onOpenResume: () => void;
}

export const ResumeCtaSection: React.FC<ResumeCtaSectionProps> = ({ onOpenResume }) => {
  return (
    <section className="py-20 sm:py-24 bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 text-white relative overflow-hidden border-y border-indigo-900/50">
      
      {/* 1. LAYER: Subtle Modern Decorative Abstract Lines & Connected Dots */}
      <svg 
        className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden opacity-45" 
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        viewBox="0 0 1440 600"
        fill="none"
        aria-hidden="true"
      >
        <path d="M-60,160 C280,70 640,290 1020,150 C1260,70 1420,200 1540,140" stroke="#818cf8" strokeWidth="1.75" />
        <path d="M-40,430 C340,540 740,260 1120,440 C1320,530 1460,370 1540,440" stroke="#c084fc" strokeWidth="1.5" strokeDasharray="6 6" />

        {/* Top-Right Connected Constellation */}
        <g stroke="#818cf8" strokeWidth="1.25" opacity="0.85">
          <line x1="1260" y1="80" x2="1350" y2="120" />
          <line x1="1350" y1="120" x2="1420" y2="60" />
        </g>
        <circle cx="1260" cy="80" r="3" fill="#818cf8" />
        <circle cx="1350" cy="120" r="3.5" fill="#c084fc" />
        <circle cx="1350" cy="120" r="8" stroke="#c084fc" strokeWidth="1" opacity="0.4" />
        <circle cx="1420" cy="60" r="3" fill="#38bdf8" />

        {/* Bottom-Left Connected Constellation */}
        <g stroke="#c084fc" strokeWidth="1.25" opacity="0.85">
          <line x1="90" y1="480" x2="170" y2="430" />
          <line x1="170" y1="430" x2="250" y2="510" />
        </g>
        <circle cx="90" cy="480" r="3" fill="#c084fc" />
        <circle cx="170" cy="430" r="3.5" fill="#818cf8" />
        <circle cx="170" cy="430" r="8" stroke="#818cf8" strokeWidth="1" opacity="0.4" />
        <circle cx="250" cy="510" r="3" fill="#38bdf8" />
      </svg>

      {/* 2. LAYER: Decorative colored glow orbs */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-indigo-500/25 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-purple-500/25 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 relative z-10">
        
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-black text-white shadow-md">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
          <span>Actively Seeking Opportunities & Projects</span>
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-tight">
          Interested in working together?
        </h2>

        <p className="text-sm sm:text-base md:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed font-medium">
          Whether you need technical assistance, software/website QA testing, database management, or organized operational support, I am ready to contribute from day one.
        </p>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 pt-3">
          <button
            onClick={onOpenResume}
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl text-sm font-black text-slate-950 bg-white hover:bg-slate-100 shadow-2xl transition-all hover:scale-105 cursor-pointer min-h-[50px]"
          >
            <FileDown className="w-5 h-5 text-indigo-600 stroke-[2.5]" />
            <span>Download CV</span>
          </button>

          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl text-sm font-black text-white bg-indigo-600 hover:bg-indigo-500 border-2 border-indigo-400 shadow-2xl shadow-indigo-600/40 transition-all hover:scale-105 cursor-pointer min-h-[50px]"
          >
            <Mail className="w-5 h-5 stroke-[2.5]" />
            <span>Contact Me Directly</span>
          </a>
        </div>

      </div>
    </section>
  );
};
