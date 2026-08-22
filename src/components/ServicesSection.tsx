import React from 'react';
import { 
  Wrench, 
  Code2, 
  ShieldCheck, 
  Database, 
  Layers, 
  FileText, 
  Video, 
  Calendar, 
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Bot
} from 'lucide-react';
import { servicesData } from '../data/portfolioData';

export const ServicesSection: React.FC = () => {
  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code2':
        return <Code2 className="w-6 h-6 text-white" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-6 h-6 text-white" />;
      case 'Database':
        return <Database className="w-6 h-6 text-white" />;
      case 'Layers':
        return <Layers className="w-6 h-6 text-white" />;
      case 'FileText':
        return <FileText className="w-6 h-6 text-white" />;
      case 'Video':
        return <Video className="w-6 h-6 text-white" />;
      case 'Calendar':
        return <Calendar className="w-6 h-6 text-white" />;
      case 'Bot':
        return <Bot className="w-6 h-6 text-white" />;
      default:
        return <Wrench className="w-6 h-6 text-white" />;
    }
  };

  const getServiceGradient = (idx: number) => {
    switch (idx % 6) {
      case 0:
        return 'from-blue-600 to-indigo-600 shadow-blue-500/30';
      case 1:
        return 'from-emerald-500 to-teal-600 shadow-emerald-500/30';
      case 2:
        return 'from-cyan-500 to-blue-600 shadow-cyan-500/30';
      case 3:
        return 'from-purple-600 to-pink-600 shadow-purple-500/30';
      case 4:
        return 'from-amber-500 to-orange-600 shadow-amber-500/30';
      case 5:
        return 'from-pink-500 to-rose-600 shadow-pink-500/30';
      default:
        return 'from-indigo-600 to-purple-600 shadow-indigo-500/30';
    }
  };

  return (
    <section id="services" className="relative py-16 sm:py-20 md:py-24 bg-gradient-to-b from-[#EBF4FF] via-[#F0F9FF] to-[#E0F2FE] border-y border-blue-200/80 overflow-hidden">
      
      {/* 1. LAYER: Subtle Modern Decorative Abstract Lines & Connected Dots */}
      <svg 
        className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden opacity-30" 
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        viewBox="0 0 1440 900"
        fill="none"
        aria-hidden="true"
      >
        {/* Abstract Services Perimeter Curved Lines */}
        <path d="M-60,70 C260,20 600,100 960,40 C1200,10 1380,80 1520,50" stroke="#3b82f6" strokeWidth="1.5" />
        <path d="M-40,800 C320,850 720,760 1100,820 C1320,860 1460,780 1540,830" stroke="#8b5cf6" strokeWidth="1.25" strokeDasharray="6 6" />
        <path d="M-60,860 C360,820 780,880 1180,840 C1380,810 1480,870 1540,850" stroke="#6366f1" strokeWidth="1.5" />

        {/* Top-Right Modular Services Constellation */}
        <g stroke="#3b82f6" strokeWidth="1.25" opacity="0.85">
          <line x1="1220" y1="50" x2="1320" y2="80" />
          <line x1="1320" y1="80" x2="1410" y2="40" />
        </g>
        <circle cx="1220" cy="50" r="3" fill="#3b82f6" />
        <circle cx="1320" cy="80" r="3.5" fill="#8b5cf6" />
        <circle cx="1320" cy="80" r="8" stroke="#8b5cf6" strokeWidth="1" opacity="0.4" />
        <circle cx="1410" cy="40" r="3" fill="#6366f1" />

        {/* Bottom-Left Connected Node Constellation */}
        <g stroke="#8b5cf6" strokeWidth="1.25" opacity="0.85">
          <line x1="80" y1="720" x2="170" y2="670" />
          <line x1="170" y1="670" x2="250" y2="750" />
          <line x1="170" y1="670" x2="130" y2="810" />
        </g>
        <circle cx="80" cy="720" r="3" fill="#8b5cf6" />
        <circle cx="170" cy="670" r="3.5" fill="#3b82f6" />
        <circle cx="170" cy="670" r="8" stroke="#3b82f6" strokeWidth="1" opacity="0.4" />
        <circle cx="250" cy="750" r="3" fill="#6366f1" />
        <circle cx="130" cy="810" r="2.5" fill="#a855f7" />

        {/* Corner Abstract Arcs */}
        <path d="M0,280 A100,100 0 0,1 100,180" stroke="#8b5cf6" strokeWidth="1.25" strokeDasharray="4 6" />
        <path d="M1350,380 A100,100 0 0,1 1440,480" stroke="#3b82f6" strokeWidth="1.25" />
      </svg>

      {/* 2. LAYER: Subtle Tech Grid Texture */}
      <div 
        className="absolute inset-0 pointer-events-none z-0 bg-[linear-gradient(to_right,#e0f2fe_1px,transparent_1px),linear-gradient(to_bottom,#e0f2fe_1px,transparent_1px)] bg-[size:36px_36px] opacity-45" 
        aria-hidden="true" 
      />

      {/* 3. LAYER: Ambient Soft Cyan & Indigo Glows */}
      <div className="absolute top-1/4 -right-10 w-[500px] h-[500px] bg-gradient-to-tr from-cyan-300/40 to-blue-400/35 rounded-full blur-3xl z-0 pointer-events-none" />
      <div className="absolute bottom-1/4 -left-10 w-[500px] h-[500px] bg-gradient-to-bl from-indigo-300/40 to-cyan-300/35 rounded-full blur-3xl z-0 pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header with Frosted Plate */}
        <div className="max-w-3xl space-y-2">
          <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-white border-2 border-slate-200 text-sm font-black text-slate-700 mb-1 shadow-sm hover:scale-105 transition-transform">
            <div className="w-7 h-7 rounded-xl bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center shrink-0 shadow-md shadow-blue-500/30">
              <Wrench className="w-4 h-4 text-white stroke-[2.5]" />
            </div>
            <span>Service Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent tracking-tight leading-tight">
            How I Can Help Your Team & Business
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-slate-600 font-medium leading-relaxed">
            Ready to integrate immediately into your workflow as a Software Developer, QA System Tester, or General Virtual Assistant.
          </p>
        </div>

        {/* Services Grid with Big Card & Content Hover Zoom */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {servicesData.map((service, idx) => (
            <div
              key={service.id}
              className="bg-white rounded-2xl p-4 sm:p-6 border-2 border-blue-200/90 hover:border-indigo-500 shadow-xl shadow-blue-950/5 hover:shadow-2xl hover:shadow-indigo-500/25 hover:scale-[1.04] hover:-translate-y-2 hover:ring-4 hover:ring-indigo-500/20 transition-all duration-300 ease-out flex flex-col justify-between space-y-4 group cursor-default"
            >
              <div className="space-y-3">
                {/* Glowing Squircle Gradient Icon */}
                <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-br ${getServiceGradient(idx)} flex items-center justify-center shrink-0 shadow-lg group-hover:scale-130 group-hover:rotate-12 transition-all duration-300`}>
                  {getServiceIcon(service.icon)}
                </div>

                <div className="space-y-1.5 group-hover:scale-[1.03] group-hover:translate-x-1.5 transition-transform duration-300 origin-left">
                  <h3 className="text-lg sm:text-xl font-black text-slate-950 group-hover:text-blue-700 transition-colors leading-tight">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                    {service.description}
                  </p>
                </div>

                {/* Deliverables List with Zoom */}
                <div className="pt-3 border-t-2 border-slate-100 space-y-2">
                  <span className="text-[11px] font-black uppercase tracking-wider text-blue-950">
                    Key Deliverables:
                  </span>
                  <ul className="space-y-1.5 text-xs text-slate-800 font-medium">
                    {service.deliverables.map((del, i) => (
                      <li key={i} className="flex items-start gap-2 p-1.5 rounded-lg hover:bg-blue-50/70 hover:scale-105 transition-all duration-200">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Button Link with Zoom */}
              <a
                href="#contact"
                className="inline-flex items-center justify-between px-5 py-3 rounded-2xl bg-blue-50/80 hover:bg-indigo-600 hover:text-white border-2 border-blue-200 hover:border-indigo-600 text-xs font-black text-blue-950 transition-all duration-300 group/btn shadow-xs hover:shadow-md hover:scale-105"
              >
                <span>Discuss This Service</span>
                <ArrowRight className="w-4 h-4 text-blue-700 group-hover/btn:text-white group-hover/btn:translate-x-1 transition-all" />
              </a>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
