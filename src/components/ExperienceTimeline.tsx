import React, { useState } from 'react';
import { 
  Briefcase, 
  Calendar, 
  MapPin, 
  CheckCircle2, 
  Code2, 
  FileText, 
  Sparkles, 
  Building2,
  ChevronDown,
  ChevronUp,
  Layers
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { experienceData } from '../data/portfolioData';

export const ExperienceTimeline: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'technical' | 'administrative'>('all');
  const [isExpanded, setIsExpanded] = useState(false);
  const INITIAL_COUNT = 2;

  // Filter experiences based on active tab
  const experienceOrder = ['tesda-bulacan', 'it-support-lab', 'choi-co-lates'];
  const orderedExperiences = [...experienceData].sort((firstExperience, secondExperience) => {
    const firstIndex = experienceOrder.indexOf(firstExperience.id);
    const secondIndex = experienceOrder.indexOf(secondExperience.id);
    const firstPriority = firstIndex === -1 ? experienceOrder.length : firstIndex;
    const secondPriority = secondIndex === -1 ? experienceOrder.length : secondIndex;
    return firstPriority - secondPriority;
  });
  const filteredExperiences = orderedExperiences.filter((exp) => {
    if (activeTab === 'all') return true;
    if (activeTab === 'technical') {
      return exp.technicalTasks && exp.technicalTasks.length > 0;
    }
    if (activeTab === 'administrative') {
      return exp.administrativeTasks && exp.administrativeTasks.length > 0;
    }
    return true;
  });

  const displayedExperiences = isExpanded 
    ? filteredExperiences 
    : filteredExperiences.slice(0, INITIAL_COUNT);

  const hasMore = filteredExperiences.length > INITIAL_COUNT;
  const hiddenCount = filteredExperiences.length - INITIAL_COUNT;

  return (
    <section id="experience" className="relative py-16 sm:py-20 md:py-24 bg-gradient-to-b from-[#EBF4FF] via-[#F0F9FF] to-[#E0F2FE] border-y border-blue-200/80 overflow-hidden">
      
      {/* 1. LAYER: Subtle Modern Decorative Abstract Lines & Connected Dots */}
      <svg 
        className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden opacity-30" 
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        viewBox="0 0 1440 900"
        fill="none"
        aria-hidden="true"
      >
        {/* Timeline Trajectory Perimeter Curved Lines */}
        <path d="M-60,70 C280,20 620,100 980,40 C1220,10 1390,80 1520,50" stroke="#3b82f6" strokeWidth="1.5" />
        <path d="M-40,800 C320,850 700,760 1080,820 C1300,860 1440,780 1540,830" stroke="#8b5cf6" strokeWidth="1.25" strokeDasharray="6 6" />
        <path d="M-50,860 C360,820 770,880 1170,840 C1370,810 1470,870 1530,850" stroke="#6366f1" strokeWidth="1.5" />

        {/* Left Edge Vertical Connected Dots Ribbon */}
        <g stroke="#3b82f6" strokeWidth="1.25" opacity="0.85">
          <line x1="70" y1="240" x2="110" y2="340" />
          <line x1="110" y1="340" x2="60" y2="440" />
          <line x1="60" y1="440" x2="120" y2="540" />
        </g>
        <circle cx="70" cy="240" r="3" fill="#3b82f6" />
        <circle cx="110" cy="340" r="3.5" fill="#8b5cf6" />
        <circle cx="110" cy="340" r="8" stroke="#8b5cf6" strokeWidth="1" opacity="0.4" />
        <circle cx="60" cy="440" r="3" fill="#6366f1" />
        <circle cx="120" cy="540" r="2.5" fill="#a855f7" />

        {/* Top-Right Connected Dots Constellation */}
        <g stroke="#8b5cf6" strokeWidth="1.25" opacity="0.85">
          <line x1="1280" y1="60" x2="1370" y2="30" />
          <line x1="1370" y1="30" x2="1420" y2="90" />
        </g>
        <circle cx="1280" cy="60" r="3" fill="#6366f1" />
        <circle cx="1370" cy="30" r="3.5" fill="#8b5cf6" />
        <circle cx="1370" cy="30" r="8" stroke="#8b5cf6" strokeWidth="1" opacity="0.4" />
        <circle cx="1420" cy="90" r="3" fill="#3b82f6" />

        {/* Corner Abstract Arcs */}
        <path d="M0,180 A90,90 0 0,1 90,90" stroke="#8b5cf6" strokeWidth="1.25" strokeDasharray="4 6" />
        <path d="M1350,420 A100,100 0 0,1 1440,520" stroke="#3b82f6" strokeWidth="1.25" />
      </svg>

      {/* 2. LAYER: Subtle Micro-Dot Grid */}
      <div 
        className="absolute inset-0 pointer-events-none z-0 bg-[radial-gradient(#38bdf8_1.25px,transparent_1.25px)] [background-size:28px_28px] opacity-40" 
        aria-hidden="true" 
      />

      {/* 3. LAYER: Ambient Soft Cyan & Indigo Glows */}
      <div className="absolute top-1/4 -right-10 w-[500px] h-[500px] bg-gradient-to-tr from-cyan-300/40 via-blue-400/35 to-indigo-300/35 rounded-full blur-3xl z-0 pointer-events-none" />
      <div className="absolute bottom-1/4 -left-10 w-[500px] h-[500px] bg-gradient-to-bl from-indigo-300/40 via-cyan-400/35 to-blue-300/35 rounded-full blur-3xl z-0 pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header with Frosted Plate */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-white border-2 border-slate-200 text-sm font-black text-slate-700 mb-1 shadow-sm hover:scale-105 transition-transform">
              <div className="w-7 h-7 rounded-xl bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center shrink-0 shadow-md shadow-blue-500/30">
                <Briefcase className="w-4 h-4 text-white stroke-[2.5]" />
              </div>
              <span>Career & Work History</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent tracking-tight leading-tight">
              Work Experience & Roles
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-slate-600 font-medium leading-relaxed">
              Demonstrated hands-on performance across software engineering, quality testing, database maintenance, and operational business workflows.
            </p>
          </div>

          {/* Filter Tabs with Hover Zoom */}
          <div className="flex items-center gap-1.5 p-1.5 bg-white rounded-2xl border-2 border-blue-200 shadow-md self-start md:self-auto">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-4 py-2 rounded-xl text-xs font-black transition-all duration-300 cursor-pointer min-h-[40px] hover:scale-105 ${
                activeTab === 'all'
                  ? 'bg-slate-950 text-white shadow-md'
                  : 'text-slate-700 hover:text-slate-950 hover:bg-slate-50'
              }`}
            >
              All Roles ({experienceData.length})
            </button>
            <button
              onClick={() => setActiveTab('technical')}
              className={`px-4 py-2 rounded-xl text-xs font-black transition-all duration-300 cursor-pointer min-h-[40px] hover:scale-105 ${
                activeTab === 'technical'
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                  : 'text-slate-700 hover:text-slate-950 hover:bg-slate-50'
              }`}
            >
              Tech / QA
            </button>
            <button
              onClick={() => setActiveTab('administrative')}
              className={`px-4 py-2 rounded-xl text-xs font-black transition-all duration-300 cursor-pointer min-h-[40px] hover:scale-105 ${
                activeTab === 'administrative'
                  ? 'bg-amber-600 text-white shadow-md shadow-amber-600/30'
                  : 'text-slate-700 hover:text-slate-950 hover:bg-slate-50'
              }`}
            >
              Admin / VA
            </button>
          </div>
        </div>

        {/* Experience Counter Bar */}
        <div className="flex items-center justify-between px-5 py-3 rounded-2xl bg-white/80 border-2 border-blue-200/80 shadow-sm text-xs font-bold text-slate-700">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-indigo-600" />
            <span>
              Showing <strong className="text-slate-950 font-black">{displayedExperiences.length}</strong> of{' '}
              <strong className="text-slate-950 font-black">{filteredExperiences.length}</strong> recorded roles
            </span>
          </div>
          {hasMore && (
            <span className="text-[11px] font-black uppercase tracking-wider px-2.5 py-1 rounded-lg bg-blue-100 text-blue-900 border border-blue-300">
              {isExpanded ? 'All Positions Visible' : `+${hiddenCount} More Available`}
            </span>
          )}
        </div>

        {/* Experience Cards Stack with Card & Content Hover Zoom and Smooth Motion Animation */}
        <div className="space-y-6 sm:space-y-8">
          <AnimatePresence initial={false} mode="sync">
            {displayedExperiences.map((exp, idx) => (
              <motion.div
                key={exp.id}
                layout
                initial={{ opacity: 0, y: 28, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.98 }}
                transition={{ 
                  duration: 0.42, 
                  ease: [0.22, 1, 0.36, 1],
                  delay: idx > INITIAL_COUNT - 1 ? 0.06 * (idx - INITIAL_COUNT) : 0 
                }}
                className="bg-white rounded-2xl p-5 sm:p-7 md:p-8 border-2 border-blue-200/90 hover:border-indigo-500 shadow-xl shadow-blue-950/5 hover:shadow-2xl hover:shadow-indigo-500/25 hover:scale-[1.01] hover:-translate-y-1.5 hover:ring-4 hover:ring-indigo-500/20 transition-all duration-300 ease-out space-y-6 group cursor-default"
              >
                {/* Card Header with Glowing Gradient Squircle Icon */}
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-4 border-b-2 border-slate-100">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 text-white flex items-center justify-center shrink-0 shadow-lg shadow-indigo-500/25 group-hover:scale-120 group-hover:rotate-6 transition-all duration-300">
                      <Building2 className="w-6 h-6" />
                    </div>
                    <div className="group-hover:scale-[1.02] group-hover:translate-x-1 transition-transform duration-300 origin-left">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-3 py-1 rounded-full text-xs font-black bg-blue-100 text-blue-950 border border-blue-300">
                          {exp.type}
                        </span>
                        <span className="text-xs font-bold text-slate-500 flex items-center gap-1 whitespace-nowrap shrink-0">
                          <Calendar className="w-3.5 h-3.5" />
                          {exp.period}
                        </span>
                      </div>
                      <h3 className="text-xl sm:text-2xl font-black text-slate-950 mt-1 group-hover:text-blue-700 transition-colors">
                        {exp.role}
                      </h3>
                      <p className="text-sm sm:text-base font-bold text-slate-700">
                        {exp.company} <span className="text-slate-400 font-normal">· {exp.department}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs font-bold text-slate-600 bg-slate-100 px-3.5 py-1.5 rounded-xl border border-slate-300 self-start group-hover:border-indigo-400 group-hover:bg-indigo-50 group-hover:text-indigo-950 group-hover:scale-105 transition-all duration-300">
                    <MapPin className="w-3.5 h-3.5 text-indigo-600" />
                    <span>{exp.location}</span>
                  </div>
                </div>

                {/* Summary */}
                <p className="text-sm sm:text-base text-slate-800 leading-relaxed font-medium">
                  {exp.summary}
                </p>

                {/* 2-Column Task Breakdown with Inner Card Zoom */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  
                  {/* Technical / QA Tasks */}
                  {(activeTab === 'all' || activeTab === 'technical') && exp.technicalTasks && exp.technicalTasks.length > 0 && (
                    <div className="bg-indigo-50/70 p-4 rounded-2xl border-2 border-indigo-200 hover:border-indigo-500 hover:bg-white hover:scale-[1.03] hover:-translate-y-1 hover:shadow-xl transition-all duration-300 space-y-3 group/sub">
                      <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-indigo-950">
                        <div className="w-6 h-6 rounded-lg bg-indigo-600 text-white flex items-center justify-center group-hover/sub:scale-120 group-hover/sub:rotate-6 transition-all duration-300 shadow-xs">
                          <Code2 className="w-3.5 h-3.5" />
                        </div>
                        <span>Technical & QA Responsibilities</span>
                      </div>
                      <ul className="space-y-2 text-xs sm:text-sm text-slate-800 font-medium">
                        {exp.technicalTasks.map((task, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                            <span>{task}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Administrative / VA Tasks */}
                  {(activeTab === 'all' || activeTab === 'administrative') && exp.administrativeTasks && exp.administrativeTasks.length > 0 && (
                    <div className="bg-amber-50/70 p-4 rounded-2xl border-2 border-amber-200 hover:border-amber-500 hover:bg-white hover:scale-[1.03] hover:-translate-y-1 hover:shadow-xl transition-all duration-300 space-y-3 group/sub">
                      <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-amber-950">
                        <div className="w-6 h-6 rounded-lg bg-amber-600 text-white flex items-center justify-center group-hover/sub:scale-120 group-hover/sub:rotate-6 transition-all duration-300 shadow-xs">
                          <FileText className="w-3.5 h-3.5" />
                        </div>
                        <span>Administrative & Operations Support</span>
                      </div>
                      <ul className="space-y-2 text-xs sm:text-sm text-slate-800 font-medium">
                        {exp.administrativeTasks.map((task, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                            <span>{task}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                </div>

                {/* Technologies & Outcomes with Zoom */}
                <div className="pt-4 border-t-2 border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold text-slate-500 mr-1">Tools Used:</span>
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-xl text-xs font-bold bg-slate-100 hover:bg-white text-slate-800 border border-slate-300 hover:border-indigo-500 hover:scale-110 hover:shadow-xs transition-all duration-200 cursor-default"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 text-xs font-bold text-emerald-800 bg-emerald-50 px-3.5 py-1.5 rounded-xl border border-emerald-200 group-hover:scale-105 transition-transform">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Verified Professional Experience</span>
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Show More / Show Less Toggle Button */}
        {hasMore && (
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-white hover:bg-slate-50 text-slate-950 font-black text-sm border-2 border-blue-300 hover:border-indigo-600 shadow-xl hover:shadow-2xl hover:shadow-indigo-500/20 hover:scale-105 hover:-translate-y-1 transition-all duration-300 cursor-pointer min-h-[52px] group"
            >
              {isExpanded ? (
                <>
                  <ChevronUp className="w-5 h-5 text-indigo-600 group-hover:-translate-y-1 transition-transform" />
                  <span>Show Less Roles</span>
                </>
              ) : (
                <>
                  <ChevronDown className="w-5 h-5 text-indigo-600 group-hover:translate-y-1 transition-transform" />
                  <span>Show More Experience ({hiddenCount} More Roles)</span>
                </>
              )}
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
