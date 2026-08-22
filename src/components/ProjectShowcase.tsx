import React, { useRef, useState } from 'react';
import { 
  FolderGit2, 
  ExternalLink, 
  Layers, 
  CheckCircle2, 
  Code2, 
  Sparkles, 
  Database, 
  ShieldCheck, 
  ArrowUpRight,
  Monitor,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { featuredProjects } from '../data/portfolioData';

export const ProjectShowcase: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const expandedScrollPosition = useRef<number | null>(null);
  const INITIAL_PROJECTS = 2;
  const filteredProjects = featuredProjects;

  const displayedProjects = isExpanded 
    ? filteredProjects 
    : filteredProjects.slice(0, INITIAL_PROJECTS);

  const hasMore = filteredProjects.length > INITIAL_PROJECTS;
  const hiddenCount = filteredProjects.length - INITIAL_PROJECTS;

  const handleProjectListToggle = () => {
    if (isExpanded) {
      setIsExpanded(false);
      const previousScrollPosition = expandedScrollPosition.current;

      if (previousScrollPosition !== null) {
        window.setTimeout(() => {
          window.scrollTo({ top: previousScrollPosition, behavior: 'smooth' });
        }, 450);
      }
      return;
    }

    expandedScrollPosition.current = window.scrollY;
    setIsExpanded(true);
  };

  return (
    <section id="projects" className="relative py-16 sm:py-20 md:py-24 bg-gradient-to-b from-[#F3E8FF] via-[#FAF5FF] to-[#EDE9FE] border-y border-purple-200/80 overflow-hidden">
      
      {/* 1. LAYER: Subtle Modern Decorative Abstract Lines & Connected Dots */}
      <svg 
        className="animated-bg-lines absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden opacity-30" 
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        viewBox="0 0 1440 950"
        fill="none"
        aria-hidden="true"
      >
        {/* Abstract Blueprint Perimeter Curved Lines */}
        <path d="M-60,70 C300,20 660,110 1020,50 C1260,10 1420,80 1540,50" stroke="#8b5cf6" strokeWidth="1.5" />
        <path d="M-40,820 C340,860 740,770 1120,830 C1340,870 1460,790 1540,840" stroke="#3b82f6" strokeWidth="1.25" strokeDasharray="6 6" />
        <path d="M-80,880 C380,830 800,900 1190,850 C1380,820 1480,880 1540,860" stroke="#6366f1" strokeWidth="1.5" />

        {/* Top-Left Project Frame & Node Constellation */}
        <g stroke="#3b82f6" strokeWidth="1.25" opacity="0.85">
          <line x1="100" y1="50" x2="220" y2="80" />
          <line x1="220" y1="80" x2="290" y2="40" />
        </g>
        <circle cx="100" cy="50" r="3" fill="#3b82f6" />
        <circle cx="220" cy="80" r="3.5" fill="#8b5cf6" />
        <circle cx="220" cy="80" r="8" stroke="#8b5cf6" strokeWidth="1" opacity="0.4" />
        <circle cx="290" cy="40" r="3" fill="#6366f1" />

        {/* Bottom-Right Connected Node Constellation */}
        <g stroke="#8b5cf6" strokeWidth="1.25" opacity="0.85">
          <line x1="1240" y1="780" x2="1340" y2="720" />
          <line x1="1340" y1="720" x2="1420" y2="810" />
          <line x1="1340" y1="720" x2="1300" y2="870" />
        </g>
        <circle cx="1240" cy="780" r="3" fill="#6366f1" />
        <circle cx="1340" cy="720" r="3.5" fill="#8b5cf6" />
        <circle cx="1340" cy="720" r="8" stroke="#8b5cf6" strokeWidth="1" opacity="0.4" />
        <circle cx="1420" cy="810" r="3" fill="#3b82f6" />
        <circle cx="1300" cy="870" r="2.5" fill="#a855f7" />

        {/* Corner Abstract Arcs */}
        <path d="M0,260 A110,110 0 0,1 110,150" stroke="#8b5cf6" strokeWidth="1.25" strokeDasharray="4 6" />
        <path d="M1320,400 A120,120 0 0,1 1440,520" stroke="#3b82f6" strokeWidth="1.25" />
      </svg>

      {/* 2. LAYER: Cyber Blueprint Grid Texture */}
      <div 
        className="absolute inset-0 pointer-events-none z-0 bg-[linear-gradient(to_right,#e9d5ff_1px,transparent_1px),linear-gradient(to_bottom,#e9d5ff_1px,transparent_1px)] bg-[size:40px_40px] opacity-45" 
        aria-hidden="true" 
      />

      {/* 3. LAYER: Ultra Violet & Magenta Aurora Glows */}
      <div className="absolute top-1/4 -right-10 w-[550px] h-[550px] bg-gradient-to-tr from-purple-300/40 via-pink-400/35 to-indigo-300/35 rounded-full blur-3xl z-0 pointer-events-none" />
      <div className="absolute bottom-1/4 -left-10 w-[550px] h-[550px] bg-gradient-to-bl from-indigo-300/40 via-purple-400/35 to-pink-300/35 rounded-full blur-3xl z-0 pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header with Frosted Plate */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-2">
            <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-white border-2 border-slate-200 text-sm font-black text-slate-700 mb-1 shadow-sm hover:scale-105 transition-transform">
              <div className="w-7 h-7 rounded-xl bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center shrink-0 shadow-md shadow-purple-500/30">
                <FolderGit2 className="w-4 h-4 text-white stroke-[2.5]" />
              </div>
              <span>Demonstrated Projects</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-4xl font-black bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent tracking-tight leading-tight">
              Featured Case Studies & Work
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-slate-600 font-medium leading-relaxed">
              Real-world systems, QA testing workflows, and client solutions demonstrating frontend development, database reliability, and end-to-end execution.
            </p>
          </div>

        </div>

        {/* Project Counter & Status Bar */}
        <div className="flex items-center justify-between px-5 py-3 rounded-2xl bg-white/80 border-2 border-purple-200/80 shadow-sm text-xs font-bold text-slate-700">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-purple-600" />
            <span>
              Displaying <strong className="text-slate-950 font-black">{displayedProjects.length}</strong> of{' '}
              <strong className="text-slate-950 font-black">{filteredProjects.length}</strong> case studies
            </span>
          </div>
          {hasMore && (
            <span className="text-[11px] font-black uppercase tracking-wider px-2.5 py-1 rounded-lg bg-purple-100 text-purple-900 border border-purple-300">
              {isExpanded ? 'All Projects Expanded' : `+${hiddenCount} More Available`}
            </span>
          )}
        </div>

        {/* Projects Stack with Big Card & Content Hover Zoom and Smooth Motion Animation */}
        <div className="space-y-8 sm:space-y-10">
          <AnimatePresence initial={false} mode="sync">
            {displayedProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 28, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.98 }}
                transition={{ 
                  duration: 0.42,
                  ease: [0.22, 1, 0.36, 1]
                }}
                className="bg-white rounded-2xl p-5 sm:p-7 md:p-8 border-2 border-purple-200/90 hover:border-indigo-500 shadow-xl shadow-purple-950/5 hover:shadow-2xl hover:shadow-indigo-500/25 hover:scale-[1.01] hover:-translate-y-1.5 hover:ring-4 hover:ring-indigo-500/20 transition-all duration-300 ease-out space-y-6 group cursor-default"
              >
                {/* Project Card Header with Glowing Squircle Icon */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b-2 border-slate-100">
                  <div className="flex items-center gap-4 group-hover:scale-[1.02] group-hover:translate-x-1 transition-transform duration-300 origin-left">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 text-white flex items-center justify-center shrink-0 shadow-lg shadow-indigo-500/25 group-hover:scale-120 group-hover:rotate-6 transition-all duration-300">
                      <Code2 className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="px-3 py-1 rounded-full text-xs font-black bg-purple-100 text-purple-950 border border-purple-300 group-hover:scale-105 transition-transform">
                          {project.categoryLabel}
                        </span>
                      </div>
                      <h3 className="text-xl sm:text-2xl md:text-3xl font-black text-slate-950 mt-1 group-hover:text-indigo-600 transition-colors">
                        {project.title}
                      </h3>
                    </div>
                  </div>
                </div>

                {/* 2-Column Showcase: Details (Left) + Image Mockup (Right) */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  
                  {/* Left Details Column */}
                  <div className="lg:col-span-7 space-y-6">
                    <p className="text-sm sm:text-base text-slate-800 leading-relaxed font-medium">
                      {project.shortDescription}
                    </p>

                    {/* Highlights / Features List */}
                    <div className="space-y-2.5">
                      <span className="text-xs font-black uppercase tracking-wider text-purple-950">
                        Core Implementation & Deliverables
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {project.features.map((feature, i) => (
                          <div key={i} className="flex items-start gap-2 p-3.5 rounded-xl bg-purple-50/70 border-2 border-purple-200 text-xs sm:text-sm text-slate-800 font-medium hover:scale-[1.04] hover:bg-white hover:border-indigo-400 hover:shadow-md transition-all duration-200">
                            <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Tech Stack Pills */}
                    <div className="space-y-2 pt-2">
                      <span className="text-xs font-bold text-slate-500">Technologies & Tools:</span>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 rounded-xl text-xs font-black bg-slate-100 hover:bg-white text-slate-800 border border-slate-300 hover:border-indigo-500 hover:scale-110 hover:shadow-xs transition-all duration-200 cursor-default"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right Image Mockup Column */}
                  <div className="lg:col-span-5">
                    <div className="rounded-2xl overflow-hidden border-2 border-slate-200 group-hover:border-indigo-400 bg-white shadow-lg transition-all duration-300">
                      
                      {/* Browser Mockup Top Bar */}
                      <div className="flex items-center justify-between px-3.5 py-2 bg-slate-100 border-b border-slate-200">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                          <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                        </div>
                        <span className="text-[10px] font-mono text-slate-500 font-bold">
                          {project.title.toLowerCase().replace(/[^a-z0-9]/g, '-').slice(0, 20)}.app
                        </span>
                        <div className="w-6" />
                      </div>

                      {/* Project Image with Zoom */}
                      <div className="aspect-[16/10] overflow-hidden bg-slate-900">
                        {project.imageUrl ? (
                          <img
                            src={project.imageUrl}
                            alt={project.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500"
                          />
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-blue-700 via-blue-600 to-slate-900 text-white">
                            <Monitor className="w-12 h-12" />
                            <span className="text-sm font-black">Project Preview</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                </div>

                {/* Bottom Outcome & Impact Banner */}
                <div className="bg-emerald-50/70 p-5 rounded-2xl border-2 border-emerald-200 hover:border-emerald-400 group-hover:shadow-md transition-all duration-300 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-sm group-hover:scale-120 group-hover:rotate-6 transition-all duration-300">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-black uppercase tracking-wider text-emerald-950">
                      Verified Impact & Outcome
                    </span>
                    <p className="text-xs sm:text-sm font-bold text-slate-900 mt-0.5">
                      {project.outcome}
                    </p>
                  </div>
                </div>

                <div className="flex justify-end pt-1">
                  {project.liveDemoUrl ? (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open live demo for ${project.title}`}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-black shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Live Demo</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      disabled
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-black cursor-not-allowed"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Live Demo</span>
                    </button>
                  )}
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Show More / Show Less Toggle Button */}
        {hasMore && (
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              onClick={handleProjectListToggle}
              className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-white hover:bg-slate-50 text-slate-950 font-black text-sm border-2 border-purple-300 hover:border-indigo-600 shadow-xl hover:shadow-2xl hover:shadow-indigo-500/20 hover:scale-105 hover:-translate-y-1 transition-all duration-300 cursor-pointer min-h-[52px] group"
            >
              {isExpanded ? (
                <>
                  <ChevronUp className="w-5 h-5 text-indigo-600 group-hover:-translate-y-1 transition-transform" />
                  <span>Show Less Projects</span>
                </>
              ) : (
                <>
                  <ChevronDown className="w-5 h-5 text-indigo-600 group-hover:translate-y-1 transition-transform" />
                  <span>Show More Projects ({hiddenCount} More Case Studies)</span>
                </>
              )}
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
