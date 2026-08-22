import React from 'react';
import { 
  Workflow, 
  Search, 
  FileText, 
  Code2, 
  ShieldCheck, 
  Send, 
  CheckCircle2, 
  Sparkles,
  ArrowRight,
  Zap,
  Lock,
  MessageSquare
} from 'lucide-react';
import { workflowStepsData } from '../data/portfolioData';

export const WorkflowSection: React.FC = () => {
  const getWorkflowIcon = (iconName: string) => {
    switch (iconName) {
      case 'Search':
        return <Search className="w-5 h-5 text-white" />;
      case 'FileText':
        return <FileText className="w-5 h-5 text-white" />;
      case 'Code2':
        return <Code2 className="w-5 h-5 text-white" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-5 h-5 text-white" />;
      case 'Send':
        return <Send className="w-5 h-5 text-white" />;
      default:
        return <Zap className="w-5 h-5 text-white" />;
    }
  };

  const getWorkflowGradient = (idx: number) => {
    switch (idx) {
      case 0:
        return 'from-blue-600 to-indigo-600 shadow-blue-500/30';
      case 1:
        return 'from-cyan-500 to-blue-600 shadow-cyan-500/30';
      case 2:
        return 'from-purple-600 to-pink-600 shadow-purple-500/30';
      case 3:
        return 'from-emerald-500 to-teal-600 shadow-emerald-500/30';
      case 4:
        return 'from-amber-500 to-orange-600 shadow-amber-500/30';
      default:
        return 'from-indigo-600 to-purple-600 shadow-indigo-500/30';
    }
  };

  return (
    <section id="workflow" className="relative py-16 sm:py-20 md:py-24 bg-gradient-to-b from-[#EBF4FF] via-[#F0F9FF] to-[#E0F2FE] border-y border-blue-200/80 overflow-hidden">
      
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
        <path d="M-60,70 C260,20 580,100 940,40 C1200,10 1380,80 1520,50" stroke="#3b82f6" strokeWidth="1.5" />
        <path d="M-40,800 C320,850 700,760 1080,820 C1300,860 1440,780 1540,830" stroke="#8b5cf6" strokeWidth="1.25" strokeDasharray="6 6" />
        <path d="M-60,860 C360,820 780,880 1180,840 C1380,810 1480,870 1540,850" stroke="#6366f1" strokeWidth="1.5" />

        {/* Top-Right Connected Workflow Stages */}
        <g stroke="#3b82f6" strokeWidth="1.25" opacity="0.85">
          <line x1="1200" y1="50" x2="1290" y2="80" />
          <line x1="1290" y1="80" x2="1380" y2="40" />
        </g>
        <circle cx="1200" cy="50" r="3" fill="#3b82f6" />
        <circle cx="1290" cy="80" r="3.5" fill="#8b5cf6" />
        <circle cx="1290" cy="80" r="8" stroke="#8b5cf6" strokeWidth="1" opacity="0.4" />
        <circle cx="1380" cy="40" r="3" fill="#6366f1" />

        {/* Bottom-Left Connected Nodes */}
        <g stroke="#8b5cf6" strokeWidth="1.25" opacity="0.85">
          <line x1="80" y1="710" x2="170" y2="660" />
          <line x1="170" y1="660" x2="260" y2="740" />
          <line x1="260" y1="740" x2="330" y2="690" />
        </g>
        <circle cx="80" cy="710" r="3" fill="#8b5cf6" />
        <circle cx="170" cy="660" r="3.5" fill="#3b82f6" />
        <circle cx="170" cy="660" r="8" stroke="#3b82f6" strokeWidth="1" opacity="0.4" />
        <circle cx="260" cy="740" r="3" fill="#6366f1" />
        <circle cx="330" cy="690" r="2.5" fill="#a855f7" />

        {/* Corner Abstract Arcs */}
        <path d="M0,290 A110,110 0 0,1 110,180" stroke="#8b5cf6" strokeWidth="1.25" strokeDasharray="4 6" />
        <path d="M1330,370 A110,110 0 0,1 1440,480" stroke="#3b82f6" strokeWidth="1.25" />
      </svg>

      {/* 2. LAYER: Subtle Micro-Dot Grid */}
      <div 
        className="absolute inset-0 pointer-events-none z-0 bg-[radial-gradient(#38bdf8_1.25px,transparent_1.25px)] [background-size:24px_24px] opacity-40" 
        aria-hidden="true" 
      />

      {/* 3. LAYER: Electric Cyan & Blue Aurora Glows */}
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-gradient-to-tr from-cyan-300/40 to-blue-400/35 rounded-full blur-3xl z-0 pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[450px] h-[450px] bg-gradient-to-bl from-indigo-300/40 to-cyan-300/35 rounded-full blur-3xl z-0 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14 relative z-10">
        
        {/* Section Header with Frosted Plate */}
        <div className="text-center max-w-3xl mx-auto bg-white/70 backdrop-blur-md p-6 sm:p-7 rounded-3xl border border-white/90 shadow-sm space-y-2">
          <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-white border-2 border-slate-200 text-sm font-black text-slate-700 mb-1 shadow-sm hover:scale-105 transition-transform">
            <div className="w-7 h-7 rounded-xl bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center shrink-0 shadow-md shadow-blue-500/30">
              <Workflow className="w-4 h-4 text-white stroke-[2.5]" />
            </div>
            <span>Structured 5-Step Methodology</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent tracking-tight leading-tight">
            How I Work & Deliver Results
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-slate-600 font-medium leading-relaxed">
            A disciplined, transparent 5-step process ensuring every task—from code deployment to data operations—is executed with precision and zero guesswork.
          </p>
        </div>

        {/* 5-Step Horizontal Grid */}
        <div className="relative">
          
          {/* Subtle Horizontal Connector Line (Desktop) */}
          <div className="hidden lg:block absolute top-[52px] left-[6%] right-[6%] h-[3px] bg-gradient-to-r from-blue-300 via-indigo-400 to-cyan-300 -z-0" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-4 items-stretch relative z-10">
            {workflowStepsData.map((step, idx) => (
              <div
                key={step.step}
                className="bg-white rounded-2xl p-4 sm:p-6 border-2 border-blue-200/90 hover:border-indigo-500 shadow-xl shadow-blue-950/5 hover:shadow-2xl hover:shadow-indigo-500/25 hover:scale-[1.05] hover:-translate-y-2 hover:ring-4 hover:ring-indigo-500/20 transition-all duration-300 ease-out flex flex-col justify-between space-y-3 group cursor-default"
              >
                {/* Top Row: Twin Badges (Dark Step Number + Vibrant Glowing Squircle Icon) */}
                <div className="flex items-center justify-between gap-3">
                  <div className="w-9 h-9 rounded-2xl bg-slate-950 text-white flex items-center justify-center text-xs font-black shadow-md shrink-0 group-hover:scale-120 group-hover:bg-indigo-600 transition-all duration-300">
                    {step.step}
                  </div>

                  <div className={`w-10 h-10 rounded-2xl bg-gradient-to-br ${getWorkflowGradient(idx)} flex items-center justify-center shrink-0 shadow-lg group-hover:scale-130 group-hover:rotate-12 transition-all duration-300`}>
                    {idx === 0 && <Search className="w-5 h-5 text-white" />}
                    {idx === 1 && <FileText className="w-5 h-5 text-white" />}
                    {idx === 2 && <Code2 className="w-5 h-5 text-white" />}
                    {idx === 3 && <ShieldCheck className="w-5 h-5 text-white" />}
                    {idx === 4 && <Send className="w-5 h-5 text-white" />}
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-2 flex-1 group-hover:scale-[1.03] group-hover:translate-x-1.5 transition-transform duration-300 origin-left">
                  <h3 className="text-base sm:text-lg font-black text-slate-950 group-hover:text-blue-700 transition-colors leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                    {step.description}
                  </p>
                </div>

                {/* Bottom Deliverable Pill */}
                <div className="pt-3 border-t-2 border-slate-100 flex items-center gap-2 text-xs font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 group-hover:scale-125 transition-transform" />
                  <span className="truncate">{step.subPoints?.[0] || 'Quality verified'}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Commitment Banner Card */}
        <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-purple-950 text-white rounded-2xl p-5 sm:p-7 md:p-8 shadow-2xl border-2 border-indigo-400/40 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6 hover:scale-[1.03] hover:-translate-y-1.5 transition-all duration-300">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-black text-indigo-200">
              <Sparkles className="w-3.5 h-3.5 text-indigo-300" />
              <span>Standard of Excellence</span>
            </div>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-black tracking-tight text-white">
              Daily Updates, Prompt Turnarounds & Total Ownership
            </h3>
            <p className="text-xs sm:text-sm text-indigo-200/90 font-medium max-w-xl">
              I believe in transparent communication, quick Slack/email response times, and testing every deliverable before handing it over.
            </p>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-white hover:bg-slate-100 text-slate-950 text-xs sm:text-sm font-black border-2 border-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-108 shrink-0 cursor-pointer min-h-[48px] group"
          >
            <span>Start a Project</span>
            <ArrowRight className="w-4 h-4 text-indigo-600 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

      </div>
    </section>
  );
};
