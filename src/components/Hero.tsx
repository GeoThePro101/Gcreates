import React from 'react';
import { 
  FileDown, 
  ArrowRight, 
  MapPin, 
  GraduationCap, 
  Zap, 
  ShieldCheck, 
  Code2, 
  HeartHandshake, 
  Award,
  Video
} from 'lucide-react';
import { profileData, credibilityBadges } from '../data/portfolioData';

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const getBadgeIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code2':
        return <Code2 className="w-4 h-4 text-indigo-600" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-4 h-4 text-emerald-600" />;
      case 'HeartHandshake':
        return <HeartHandshake className="w-4 h-4 text-rose-600" />;
      case 'GraduationCap':
        return <GraduationCap className="w-4 h-4 text-purple-600" />;
      case 'Award':
        return <Award className="w-4 h-4 text-amber-600" />;
      case 'Video':
        return <Video className="w-4 h-4 text-pink-600" />;
      default:
        return <Zap className="w-4 h-4 text-indigo-600" />;
    }
  };

  const getBadgeStyle = (colorName: string) => {
    switch (colorName) {
      case 'indigo':
        return 'bg-white hover:bg-indigo-50/90 text-indigo-950 border-indigo-200 hover:border-indigo-500 hover:shadow-indigo-500/25';
      case 'emerald':
        return 'bg-white hover:bg-emerald-50/90 text-emerald-950 border-emerald-200 hover:border-emerald-500 hover:shadow-emerald-500/25';
      case 'rose':
        return 'bg-white hover:bg-rose-50/90 text-rose-950 border-rose-200 hover:border-rose-500 hover:shadow-rose-500/25';
      case 'purple':
        return 'bg-white hover:bg-purple-50/90 text-purple-950 border-purple-200 hover:border-purple-500 hover:shadow-purple-500/25';
      case 'amber':
        return 'bg-white hover:bg-amber-50/90 text-amber-950 border-amber-200 hover:border-amber-500 hover:shadow-amber-500/25';
      case 'pink':
        return 'bg-white hover:bg-pink-50/90 text-pink-950 border-pink-200 hover:border-pink-500 hover:shadow-pink-500/25';
      case 'cyan':
        return 'bg-white hover:bg-cyan-50/90 text-cyan-950 border-cyan-200 hover:border-cyan-500 hover:shadow-cyan-500/25';
      default:
        return 'bg-white hover:bg-slate-50 text-slate-900 border-slate-200 hover:border-indigo-500 hover:shadow-indigo-500/25';
    }
  };

  return (
    <section 
      id="home" 
      className="relative pt-8 sm:pt-12 md:pt-16 pb-16 sm:pb-20 md:pb-24 bg-gradient-to-b from-[#F3E8FF] via-[#FAF5FF] to-[#EDE9FE] overflow-hidden border-b border-purple-200/80"
    >
      {/* 1. LAYER: Ambient Soft Color Blurs (Multi-stop Mesh Glows) */}
      <div 
        className="absolute -top-24 -left-20 w-[550px] h-[550px] bg-gradient-to-tr from-cyan-300/40 via-purple-400/35 to-indigo-300/35 rounded-full blur-3xl pointer-events-none -z-20" 
        aria-hidden="true" 
      />
      <div 
        className="absolute top-1/3 -right-24 w-[600px] h-[600px] bg-gradient-to-bl from-purple-300/40 via-pink-400/35 to-indigo-400/35 rounded-full blur-3xl pointer-events-none -z-20" 
        aria-hidden="true" 
      />
      <div 
        className="absolute -bottom-20 left-1/4 w-[500px] h-[500px] bg-gradient-to-tr from-indigo-300/35 via-cyan-300/35 to-purple-300/35 rounded-full blur-3xl pointer-events-none -z-20" 
        aria-hidden="true" 
      />

      {/* 2. LAYER: Primary Texture (Fine Tech Grid & Micro-Dot Matrix) */}
      <div 
        className="absolute inset-0 pointer-events-none -z-19 bg-[linear-gradient(to_right,#e0e7ff_1px,transparent_1px),linear-gradient(to_bottom,#e0e7ff_1px,transparent_1px)] bg-[size:40px_40px] opacity-45 [mask-image:radial-gradient(ellipse_80%_80%_at_50%_40%,#000_60%,transparent_100%)]" 
        aria-hidden="true" 
      />
      
      {/* Fine Digital Dots Pattern with Center Mask */}
      <div 
        className="absolute inset-0 pointer-events-none -z-18 bg-[radial-gradient(#818cf8_1.25px,transparent_1.25px)] [background-size:20px_20px] opacity-40 [mask-image:radial-gradient(ellipse_75%_75%_at_50%_40%,#000_55%,transparent_100%)]"
        aria-hidden="true"
      />

      {/* 3. LAYER: Subtle Modern Decorative Abstract Lines & Connected Dots (Perimeter routed) */}
      <svg 
        className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden opacity-30" 
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        viewBox="0 0 1440 850"
        fill="none"
        aria-hidden="true"
      >
        {/* Flowing Curved Tech Lines - Routed around perimeter/margins */}
        <path d="M-80,90 C260,30 600,120 940,60 C1200,10 1380,110 1520,70" stroke="#3b82f6" strokeWidth="1.5" />
        <path d="M-50,220 C240,110 480,180 620,130 C900,40 1280,180 1560,120" stroke="#8b5cf6" strokeWidth="1.25" strokeDasharray="6 6" />
        <path d="M-70,760 C360,680 740,820 1120,720 C1320,680 1460,780 1540,730" stroke="#6366f1" strokeWidth="1.5" />
        <path d="M-40,820 C280,750 640,840 1000,780 C1260,740 1420,830 1540,790" stroke="#a855f7" strokeWidth="1.25" strokeDasharray="5 7" />

        {/* Top-Right Connected Dots Constellation */}
        <g stroke="#3b82f6" strokeWidth="1.25" opacity="0.85">
          <line x1="1140" y1="80" x2="1260" y2="130" />
          <line x1="1260" y1="130" x2="1360" y2="70" />
          <line x1="1260" y1="130" x2="1330" y2="200" />
          <line x1="1360" y1="70" x2="1420" y2="140" />
        </g>
        <circle cx="1140" cy="80" r="3" fill="#3b82f6" />
        <circle cx="1140" cy="80" r="7" stroke="#3b82f6" strokeWidth="1" opacity="0.4" />
        <circle cx="1260" cy="130" r="3.5" fill="#8b5cf6" />
        <circle cx="1360" cy="70" r="3" fill="#6366f1" />
        <circle cx="1330" cy="200" r="3" fill="#3b82f6" />
        <circle cx="1420" cy="140" r="2.5" fill="#a855f7" />

        {/* Bottom-Left Connected Dots Constellation */}
        <g stroke="#8b5cf6" strokeWidth="1.25" opacity="0.85">
          <line x1="70" y1="720" x2="170" y2="670" />
          <line x1="170" y1="670" x2="260" y2="750" />
          <line x1="170" y1="670" x2="130" y2="800" />
          <line x1="260" y1="750" x2="360" y2="710" />
        </g>
        <circle cx="70" cy="720" r="3" fill="#8b5cf6" />
        <circle cx="170" cy="670" r="3.5" fill="#3b82f6" />
        <circle cx="170" cy="670" r="8" stroke="#3b82f6" strokeWidth="1" opacity="0.4" />
        <circle cx="260" cy="750" r="3" fill="#6366f1" />
        <circle cx="130" cy="800" r="2.5" fill="#a855f7" />
        <circle cx="360" cy="710" r="3" fill="#3b82f6" />

        {/* Corner Abstract Geometric Arcs */}
        <path d="M1300,360 A130,130 0 0,1 1440,490" stroke="#8b5cf6" strokeWidth="1.25" strokeDasharray="4 6" />
        <path d="M0,260 A110,110 0 0,1 110,150" stroke="#3b82f6" strokeWidth="1.25" />
      </svg>

      {/* 4. LAYER: Decorative Minimalist Tech Marks */}
      <div className="absolute top-16 left-12 text-indigo-400 font-mono text-sm select-none pointer-events-none hidden md:block z-0 animate-bounce duration-1000">✦</div>
      <div className="absolute top-36 left-1/3 text-purple-400 font-mono text-xs select-none pointer-events-none hidden md:block z-0">+</div>
      <div className="absolute top-20 right-24 text-indigo-400 font-mono text-base select-none pointer-events-none hidden md:block z-0">✦</div>
      <div className="absolute bottom-28 right-16 text-pink-400 font-mono text-sm select-none pointer-events-none hidden md:block z-0">✦</div>
      <div className="absolute bottom-40 left-16 text-cyan-400 font-mono text-sm select-none pointer-events-none hidden md:block z-0">✦</div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main 2-Column Hero Grid on Desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-8 items-center">
          
          {/* Left Column: Text & Content (Span 6) with Frosted Text Plate Backdrop for maximum readability */}
          <div className="lg:col-span-6 text-center lg:text-left space-y-5 sm:space-y-6">
            
            {/* Top Live Status Pill with Hover Animation */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/95 backdrop-blur-md border-2 border-indigo-200 hover:border-indigo-500 hover:scale-108 hover:shadow-xl hover:shadow-indigo-500/25 transition-all duration-300 text-xs font-bold text-slate-800 shadow-sm cursor-default group">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 ring-4 ring-emerald-100 animate-pulse shrink-0 group-hover:scale-125 transition-transform" />
              <span className="font-bold text-indigo-700 group-hover:scale-105 transition-transform">IT Software Dev · QA · Virtual Assistant</span>
              <span className="text-slate-300">•</span>
              <span className="text-emerald-700 font-bold">Open to Work</span>
            </div>

            {/* Main Name & Colorful Headline */}
            <div className="space-y-2.5 sm:space-y-3">
              <h1 className="text-3.5xl sm:text-4xl md:text-5xl lg:text-5xl font-black text-slate-950 tracking-tight leading-[1.15]">
                Hi, I'm <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">Geofferson Co</span>
              </h1>
            </div>

            {/* Description */}
            <p className="text-xs sm:text-sm md:text-base text-slate-800 leading-relaxed max-w-xl mx-auto lg:mx-0 font-medium">
              {profileData.heroDescription}
            </p>

            {/* Location, Stats & Quick Meta Badges with Punchy Hover Scale */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 sm:gap-2.5 text-xs text-slate-800 font-semibold">
              <div className="flex items-center gap-2 bg-white px-3.5 py-2 rounded-2xl border-2 border-slate-200 hover:border-indigo-500 hover:scale-108 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-indigo-500/20 transition-all duration-300 shadow-xs group cursor-default">
                <div className="w-6 h-6 rounded-xl bg-indigo-50 border border-indigo-200 flex items-center justify-center shrink-0 group-hover:scale-125 group-hover:bg-indigo-600 text-indigo-600 group-hover:text-white transition-all duration-300">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                </div>
                <span className="group-hover:scale-105 transition-transform font-bold">Bulacan, Philippines</span>
              </div>
              
              <div className="flex items-center gap-2 bg-white px-3.5 py-2 rounded-2xl border-2 border-slate-200 hover:border-blue-500 hover:scale-108 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-blue-500/20 transition-all duration-300 shadow-xs group cursor-default">
                <div className="w-6 h-6 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center shrink-0 group-hover:scale-125 group-hover:bg-blue-600 text-blue-600 group-hover:text-white transition-all duration-300">
                  <Code2 className="w-3.5 h-3.5 shrink-0" />
                </div>
                <span className="group-hover:scale-105 transition-transform font-bold">Software Developer</span>
              </div>

              <div className="flex items-center gap-2 bg-white px-3.5 py-2 rounded-2xl border-2 border-slate-200 hover:border-emerald-500 hover:scale-108 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-emerald-500/20 transition-all duration-300 shadow-xs group cursor-default">
                <div className="w-6 h-6 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0 group-hover:scale-125 group-hover:bg-emerald-600 text-emerald-600 group-hover:text-white transition-all duration-300">
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                </div>
                <span className="group-hover:scale-105 transition-transform font-bold">QA & System Tester</span>
              </div>

              <div className="flex items-center gap-2 bg-white px-3.5 py-2 rounded-2xl border-2 border-slate-200 hover:border-purple-500 hover:scale-108 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-purple-500/20 transition-all duration-300 shadow-xs group cursor-default">
                <div className="w-6 h-6 rounded-xl bg-purple-50 border border-purple-200 flex items-center justify-center shrink-0 group-hover:scale-125 group-hover:bg-purple-600 text-purple-600 group-hover:text-white transition-all duration-300">
                  <Video className="w-3.5 h-3.5 shrink-0" />
                </div>
                <span className="group-hover:scale-105 transition-transform font-bold">General VA & Media Editor</span>
              </div>

              <div className="flex items-center gap-2 bg-rose-50/95 text-rose-950 px-3.5 py-2 rounded-2xl border-2 border-rose-300 hover:border-rose-500 hover:scale-108 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-rose-500/25 transition-all duration-300 shadow-xs group cursor-default">
                <div className="w-6 h-6 rounded-xl bg-rose-100 border border-rose-300 flex items-center justify-center shrink-0 group-hover:scale-125 group-hover:bg-rose-600 text-rose-600 group-hover:text-white transition-all duration-300">
                  <HeartHandshake className="w-3.5 h-3.5 shrink-0" />
                </div>
                <span className="font-extrabold group-hover:scale-105 transition-transform">100% Customer Satisfaction</span>
              </div>

              <div className="flex items-center gap-2 bg-amber-50/95 text-amber-950 px-3.5 py-2 rounded-2xl border-2 border-amber-300 hover:border-amber-500 hover:scale-108 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-amber-500/25 transition-all duration-300 shadow-xs group cursor-default">
                <div className="w-6 h-6 rounded-xl bg-amber-100 border border-amber-300 flex items-center justify-center shrink-0 group-hover:scale-125 group-hover:bg-amber-600 text-amber-600 group-hover:text-white transition-all duration-300">
                  <Award className="w-3.5 h-3.5 shrink-0" />
                </div>
                <span className="font-extrabold group-hover:scale-105 transition-transform">4+ Years Tech Experience</span>
              </div>
            </div>

            {/* High-Contrast Action Buttons with Zoom */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-3">
              {/* Primary Button */}
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl text-sm font-black text-white bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 border-2 border-indigo-700 shadow-xl shadow-indigo-600/30 transition-all duration-300 hover:scale-108 hover:translate-y-[-2px] hover:shadow-2xl hover:shadow-indigo-600/50 min-h-[50px] cursor-pointer group"
              >
                <span className="group-hover:scale-105 transition-transform">View My Work</span>
                <ArrowRight className="w-4 h-4 stroke-[3] group-hover:translate-x-1.5 group-hover:scale-115 transition-transform" />
              </a>

              {/* Secondary Button */}
              <button
                onClick={onOpenResume}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl text-sm font-black text-slate-900 bg-white hover:bg-slate-50 active:bg-slate-100 border-2 border-slate-300 hover:border-indigo-500 shadow-lg transition-all duration-300 hover:scale-108 hover:translate-y-[-2px] hover:shadow-2xl cursor-pointer min-h-[50px] group"
              >
                <FileDown className="w-4 h-4 text-indigo-600 stroke-[2.5] group-hover:scale-130 group-hover:rotate-6 transition-all duration-300" />
                <span className="group-hover:scale-105 transition-transform">Download CV</span>
              </button>
            </div>

          </div>

          {/* Right Column: Enlarged Visual Portrait with 3 Floating Badges (Span 6) */}
          <div className="lg:col-span-6 flex justify-center relative py-8 lg:py-4">
            
            {/* Enlarged Photo Frame Container with 3D Hover Scale */}
            <div className="relative w-72 sm:w-84 md:w-96 lg:w-[410px] aspect-[4/4.5] sm:aspect-square max-w-full group">
              
              {/* Vibrant Gradient Ring Background */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 p-2 shadow-2xl shadow-indigo-500/25 group-hover:shadow-indigo-500/40 group-hover:scale-105 transition-all duration-500">
                <div className="w-full h-full rounded-[20px] overflow-hidden bg-white">
                  <img
                    src={profileData.avatarUrl}
                    alt="Geofferson"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
              </div>

              {/* Floating Badge 1 (Top-Left): Education: BS IT Graduate with Big Zoom */}
              <div className="absolute -top-3.5 -left-2 sm:-left-4 bg-white/95 backdrop-blur-md px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-2xl border-2 border-indigo-200 hover:border-indigo-500 hover:scale-[1.14] hover:-translate-y-2 transition-all duration-300 shadow-xl shadow-indigo-500/20 hover:shadow-2xl hover:shadow-indigo-500/40 flex items-center gap-2.5 cursor-default z-10 group/b1">
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white flex items-center justify-center shrink-0 shadow-md group-hover/b1:scale-130 group-hover/b1:rotate-12 transition-all duration-300">
                  <GraduationCap className="w-4 h-4 stroke-[2.5]" />
                </div>
                <div className="text-left group-hover/b1:scale-105 transition-transform">
                  <div className="text-[9px] sm:text-[10px] font-black uppercase tracking-wider text-indigo-600">Education</div>
                  <div className="text-[11px] sm:text-xs font-black text-slate-950">BS IT Graduate</div>
                </div>
              </div>

              {/* Floating Badge 2 (Right-Middle, pointing near laptop): Availability: Open to Work */}
              <div className="absolute top-[52%] -translate-y-1/2 -right-3 sm:-right-6 bg-white/95 backdrop-blur-md px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-2xl border-2 border-emerald-300 hover:border-emerald-500 hover:scale-[1.14] hover:-translate-y-2 transition-all duration-300 shadow-xl shadow-emerald-500/20 hover:shadow-2xl hover:shadow-emerald-500/40 flex items-center gap-2.5 cursor-default z-10 group/b2">
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white flex items-center justify-center shrink-0 relative shadow-md group-hover/b2:scale-130 group-hover/b2:rotate-12 transition-all duration-300">
                  <Zap className="w-4 h-4 text-white stroke-[2.5]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-300 ring-2 ring-white absolute -top-0.5 -right-0.5 animate-ping" />
                </div>
                <div className="text-left group-hover/b2:scale-105 transition-transform">
                  <div className="text-[9px] sm:text-[10px] font-black uppercase tracking-wider text-emerald-700">Availability</div>
                  <div className="text-[11px] sm:text-xs font-black text-emerald-950">Open to Work</div>
                </div>
              </div>

              {/* Floating Badge 3 (Bottom-Center/Span): IT Software Developer · QA Tester · Virtual Assistant */}
              <div className="absolute -bottom-3.5 left-1/2 -translate-x-1/2 w-[94%] sm:w-auto bg-white/95 backdrop-blur-md px-4 sm:px-5 py-2.5 sm:py-3 rounded-2xl border-2 border-indigo-200 hover:border-indigo-500 hover:scale-[1.12] hover:-translate-y-2 transition-all duration-300 shadow-2xl shadow-indigo-500/25 hover:shadow-indigo-500/45 flex items-center justify-center sm:justify-start gap-3 cursor-default z-10 group/b3">
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 text-white flex items-center justify-center shrink-0 shadow-md group-hover/b3:scale-130 group-hover/b3:rotate-12 transition-all duration-300">
                  <Code2 className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.5]" />
                </div>
                <div className="text-left leading-tight group-hover/b3:scale-105 transition-transform">
                  <div className="text-[9px] sm:text-[10px] font-black uppercase tracking-wider text-indigo-600">Core Expertise & Roles</div>
                  <div className="text-[11px] sm:text-xs font-black text-slate-950 whitespace-nowrap">
                    IT Software Developer · QA Tester · Virtual Assistant
                  </div>
                </div>
              </div>

            </div>

          </div>

        </div>

        {/* 8 Core Capability Areas Grid with Big Hover Zoom */}
        <div className="mt-12 sm:mt-16 pt-8 sm:pt-10 border-t-2 border-indigo-200/80">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 sm:mb-5">
            <div>
              <p className="text-xs font-black uppercase tracking-wider text-indigo-600">
                Competency Overview
              </p>
              <h2 className="text-xl sm:text-2xl font-black text-slate-950">
                8 Core Capability Areas
              </h2>
            </div>
            <span className="text-xs sm:text-sm text-slate-600 font-bold">
              Technical, Creative, & Administrative Strengths
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            {credibilityBadges.map((badge) => (
              <div
                key={badge.label}
                className={`flex items-center gap-3 py-3.5 sm:py-4 px-4 sm:px-5 rounded-2xl border-2 shadow-md text-xs font-bold transition-all duration-300 ease-out hover:scale-[1.08] hover:-translate-y-2 hover:shadow-2xl hover:border-indigo-500 hover:ring-4 hover:ring-indigo-500/20 cursor-default group ${getBadgeStyle(badge.color)}`}
              >
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center shadow-xs shrink-0 group-hover:scale-130 group-hover:rotate-12 group-hover:border-indigo-400 group-hover:shadow-md transition-all duration-300">
                  {getBadgeIcon(badge.icon)}
                </div>
                <span className="leading-snug text-xs sm:text-sm font-black group-hover:scale-108 group-hover:translate-x-1 transition-transform duration-300 origin-left">
                  {badge.label}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
