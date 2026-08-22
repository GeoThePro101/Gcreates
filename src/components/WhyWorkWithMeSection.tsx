import React from 'react';
import { 
  HeartHandshake, 
  ShieldCheck, 
  Clock, 
  MessageSquare, 
  Layers, 
  Sparkles,
  Zap,
  CheckCircle2,
  Lock,
  Headphones
} from 'lucide-react';
import { whyWorkWithMeData } from '../data/portfolioData';

export const WhyWorkWithMeSection: React.FC = () => {
  const getWhyIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShieldCheck':
        return <ShieldCheck className="w-6 h-6 text-white" />;
      case 'Layers':
        return <Layers className="w-6 h-6 text-white" />;
      case 'Clock':
        return <Clock className="w-6 h-6 text-white" />;
      case 'MessageSquare':
        return <MessageSquare className="w-6 h-6 text-white" />;
      case 'Zap':
        return <Zap className="w-6 h-6 text-white" />;
      case 'Lock':
        return <Lock className="w-6 h-6 text-white" />;
      default:
        return <Sparkles className="w-6 h-6 text-white" />;
    }
  };

  const getWhyGradient = (idx: number) => {
    switch (idx % 6) {
      case 0:
        return 'from-blue-600 to-indigo-600 shadow-blue-500/30';
      case 1:
        return 'from-purple-600 to-pink-600 shadow-purple-500/30';
      case 2:
        return 'from-emerald-500 to-teal-600 shadow-emerald-500/30';
      case 3:
        return 'from-cyan-500 to-blue-600 shadow-cyan-500/30';
      case 4:
        return 'from-amber-500 to-orange-600 shadow-amber-500/30';
      case 5:
        return 'from-pink-500 to-rose-600 shadow-pink-500/30';
      default:
        return 'from-indigo-600 to-purple-600 shadow-indigo-500/30';
    }
  };

  return (
    <section id="why-me" className="relative py-16 sm:py-20 md:py-24 bg-gradient-to-b from-[#F3E8FF] via-[#FAF5FF] to-[#EDE9FE] border-y border-purple-200/80 overflow-hidden">
      
      {/* 1. LAYER: Subtle Modern Decorative Abstract Lines & Connected Dots */}
      <svg 
        className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden opacity-30" 
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        viewBox="0 0 1440 900"
        fill="none"
        aria-hidden="true"
      >
        {/* Abstract Perimeter Curved Lines */}
        <path d="M-60,70 C280,20 640,110 1000,50 C1240,10 1400,80 1520,50" stroke="#8b5cf6" strokeWidth="1.5" />
        <path d="M-40,800 C340,850 740,760 1100,820 C1320,860 1460,780 1540,830" stroke="#3b82f6" strokeWidth="1.25" strokeDasharray="6 6" />
        <path d="M-80,860 C380,820 800,880 1180,840 C1380,810 1480,870 1540,850" stroke="#6366f1" strokeWidth="1.5" />

        {/* Top-Right Connected Value Nodes */}
        <g stroke="#8b5cf6" strokeWidth="1.25" opacity="0.85">
          <line x1="1240" y1="50" x2="1340" y2="80" />
          <line x1="1340" y1="80" x2="1420" y2="40" />
        </g>
        <circle cx="1240" cy="50" r="3" fill="#8b5cf6" />
        <circle cx="1340" cy="80" r="3.5" fill="#3b82f6" />
        <circle cx="1340" cy="80" r="8" stroke="#3b82f6" strokeWidth="1" opacity="0.4" />
        <circle cx="1420" cy="40" r="3" fill="#6366f1" />

        {/* Bottom-Left Connected Nodes */}
        <g stroke="#3b82f6" strokeWidth="1.25" opacity="0.85">
          <line x1="90" y1="730" x2="180" y2="680" />
          <line x1="180" y1="680" x2="270" y2="760" />
          <line x1="180" y1="680" x2="140" y2="820" />
        </g>
        <circle cx="90" cy="730" r="3" fill="#3b82f6" />
        <circle cx="180" cy="680" r="3.5" fill="#8b5cf6" />
        <circle cx="180" cy="680" r="8" stroke="#8b5cf6" strokeWidth="1" opacity="0.4" />
        <circle cx="270" cy="760" r="3" fill="#6366f1" />
        <circle cx="140" cy="820" r="2.5" fill="#a855f7" />

        {/* Corner Abstract Geometric Arcs */}
        <path d="M1360,350 A100,100 0 0,1 1440,450" stroke="#8b5cf6" strokeWidth="1.25" strokeDasharray="4 6" />
        <path d="M0,250 A100,100 0 0,1 100,150" stroke="#3b82f6" strokeWidth="1.25" />
      </svg>

      {/* 2. LAYER: Cyber Micro-Grid Texture */}
      <div 
        className="absolute inset-0 pointer-events-none z-0 bg-[linear-gradient(to_right,#e9d5ff_1px,transparent_1px),linear-gradient(to_bottom,#e9d5ff_1px,transparent_1px)] bg-[size:36px_36px] opacity-45" 
        aria-hidden="true" 
      />

      {/* 3. LAYER: Ultra Violet & Pink Aurora Glows */}
      <div className="absolute top-1/4 -right-10 w-[500px] h-[500px] bg-gradient-to-tr from-purple-300/40 via-pink-400/35 to-indigo-300/35 rounded-full blur-3xl z-0 pointer-events-none" />
      <div className="absolute bottom-1/4 -left-10 w-[500px] h-[500px] bg-gradient-to-bl from-indigo-300/40 via-purple-400/35 to-pink-300/35 rounded-full blur-3xl z-0 pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header with Frosted Plate */}
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-white border-2 border-slate-200 text-sm font-black text-slate-700 mb-1 shadow-sm hover:scale-105 transition-transform">
            <div className="w-7 h-7 rounded-xl bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center shrink-0 shadow-md shadow-purple-500/30">
              <HeartHandshake className="w-4 h-4 text-white stroke-[2.5]" />
            </div>
            <span>Value & Work Ethic</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent tracking-tight leading-tight">
            Why Work With Me
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-slate-600 font-medium leading-relaxed">
            Combining technical engineering discipline, zero-defect QA rigor, and proactive communication to deliver dependable results every single day.
          </p>
        </div>

        {/* 6 Value Cards Grid with Big Card Zoom */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {whyWorkWithMeData.map((item, idx) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl p-4 sm:p-6 border-2 border-purple-200/90 hover:border-indigo-500 shadow-xl shadow-purple-950/5 hover:shadow-2xl hover:shadow-indigo-500/25 hover:scale-[1.04] hover:-translate-y-2 hover:ring-4 hover:ring-indigo-500/20 transition-all duration-300 ease-out flex flex-col justify-between space-y-3 group cursor-default"
            >
              <div className="space-y-3">
                {/* Glowing Squircle Gradient Icon */}
                <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-br ${getWhyGradient(idx)} flex items-center justify-center shrink-0 shadow-lg group-hover:scale-130 group-hover:rotate-12 transition-all duration-300`}>
                  {getWhyIcon(item.icon)}
                </div>

                <div className="space-y-2 group-hover:scale-[1.03] group-hover:translate-x-1.5 transition-transform duration-300 origin-left">
                  <h3 className="text-lg sm:text-xl font-black text-slate-950 group-hover:text-indigo-600 transition-colors leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                    {item.description}
                  </p>
                </div>
              </div>

              {/* Bottom Feature Pill with Zoom */}
              <div className="pt-3 border-t-2 border-slate-100 flex items-center justify-between text-xs font-bold text-slate-500 group-hover:text-indigo-600 transition-colors">
                <span className="group-hover:scale-105 transition-transform">Value Dimension 0{idx + 1}</span>
                <CheckCircle2 className="w-4 h-4 text-emerald-600 group-hover:scale-125 transition-transform" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
