import React, { useRef, useState } from 'react';
import { 
  Code2, 
  ShieldCheck, 
  Database, 
  Layers, 
  Wrench, 
  CheckCircle2, 
  Search, 
  Sparkles,
  Cpu,
  X,
  ChevronDown,
  ChevronUp,
  Palette
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { skillCategories } from '../data/portfolioData';

export const SkillsMatrix: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const expandedScrollPosition = useRef<number | null>(null);
  const INITIAL_CATEGORIES = 2;

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code2':
        return <Code2 className="w-6 h-6 text-white" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-6 h-6 text-white" />;
      case 'Database':
        return <Database className="w-6 h-6 text-white" />;
      case 'Layers':
        return <Layers className="w-6 h-6 text-white" />;
      case 'Wrench':
        return <Wrench className="w-6 h-6 text-white" />;
      case 'Palette':
        return <Palette className="w-6 h-6 text-white" />;
      case 'Sparkles':
        return <Sparkles className="w-6 h-6 text-white" />;
      default:
        return <Cpu className="w-6 h-6 text-white" />;
    }
  };

  const getCategoryGradient = (catId: string) => {
    switch (catId) {
      case 'cat-dev':
      case 'it-software-dev':
        return 'from-blue-600 to-indigo-600 shadow-blue-500/30';
      case 'cat-qa':
      case 'qa-system-testing':
        return 'from-emerald-500 to-teal-600 shadow-emerald-500/30';
      case 'cat-db':
      case 'ecommerce-va':
        return 'from-cyan-500 to-blue-600 shadow-cyan-500/30';
      case 'cat-va':
      case 'social-media-content':
        return 'from-purple-600 to-pink-600 shadow-purple-500/30';
      case 'cat-tools':
      case 'workflow-tools':
        return 'from-amber-500 to-orange-600 shadow-amber-500/30';
      case 'cat-ai':
        return 'from-pink-500 to-rose-600 shadow-pink-500/30';
      default:
        return 'from-indigo-600 to-purple-600 shadow-indigo-500/30';
    }
  };

  const filteredCategories = skillCategories.filter((cat) => {
    const matchesCat = selectedCategory === 'all' || cat.id === selectedCategory;
    if (!matchesCat) return false;

    if (!searchQuery.trim()) return true;

    const query = searchQuery.toLowerCase();
    const hasInTitle = cat.title.toLowerCase().includes(query);
    const hasInSkills = cat.skills.some(
      (s) => s.name.toLowerCase().includes(query) || s.description.toLowerCase().includes(query)
    );

    return hasInTitle || hasInSkills;
  });

  // When searching or filtering by a specific category, show all matching results
  const isFilteringOrSearching = selectedCategory !== 'all' || searchQuery.trim().length > 0;
  const displayedCategories = isFilteringOrSearching || isExpanded
    ? filteredCategories
    : filteredCategories.slice(0, INITIAL_CATEGORIES);

  const hasMoreCategories = !isFilteringOrSearching && filteredCategories.length > INITIAL_CATEGORIES;
  const hiddenCount = filteredCategories.length - INITIAL_CATEGORIES;

  // Calculate total competencies
  const totalSkillsCount = filteredCategories.reduce((acc, cat) => acc + cat.skills.length, 0);
  const displayedSkillsCount = displayedCategories.reduce((acc, cat) => acc + cat.skills.length, 0);

  const handleSkillsListToggle = () => {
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
    <section id="skills" className="relative py-16 sm:py-20 md:py-24 bg-gradient-to-b from-[#F3E8FF] via-[#FAF5FF] to-[#EDE9FE] border-y border-purple-200/80 overflow-hidden">
      
      {/* 1. LAYER: Subtle Modern Decorative Abstract Lines & Connected Dots */}
      <svg 
        className="animated-bg-lines absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden opacity-30" 
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        viewBox="0 0 1440 900"
        fill="none"
        aria-hidden="true"
      >
        {/* Circuit & Arc Curved Perimeter Lines */}
        <path d="M-60,70 C320,20 680,110 1060,50 C1280,10 1420,80 1540,50" stroke="#8b5cf6" strokeWidth="1.5" />
        <path d="M-40,780 C340,830 760,740 1140,810 C1360,850 1480,770 1560,820" stroke="#3b82f6" strokeWidth="1.25" strokeDasharray="6 6" />
        <path d="M-80,850 C380,810 820,880 1200,830 C1400,800 1500,870 1560,840" stroke="#6366f1" strokeWidth="1.5" />

        {/* Top-Right Connected Dots Matrix */}
        <g stroke="#8b5cf6" strokeWidth="1.25" opacity="0.85">
          <line x1="1200" y1="50" x2="1310" y2="80" />
          <line x1="1310" y1="80" x2="1400" y2="40" />
        </g>
        <circle cx="1200" cy="50" r="3" fill="#8b5cf6" />
        <circle cx="1310" cy="80" r="3.5" fill="#3b82f6" />
        <circle cx="1310" cy="80" r="8" stroke="#3b82f6" strokeWidth="1" opacity="0.4" />
        <circle cx="1400" cy="40" r="3" fill="#6366f1" />

        {/* Lower-Left Connected Dots Matrix */}
        <g stroke="#3b82f6" strokeWidth="1.25" opacity="0.85">
          <line x1="90" y1="740" x2="190" y2="700" />
          <line x1="190" y1="700" x2="280" y2="770" />
          <line x1="190" y1="700" x2="150" y2="820" />
        </g>
        <circle cx="90" cy="740" r="3" fill="#3b82f6" />
        <circle cx="190" cy="700" r="3.5" fill="#8b5cf6" />
        <circle cx="190" cy="700" r="8" stroke="#8b5cf6" strokeWidth="1" opacity="0.4" />
        <circle cx="280" cy="770" r="3" fill="#6366f1" />
        <circle cx="150" cy="820" r="2.5" fill="#a855f7" />

        {/* Corner Geometric Arcs */}
        <path d="M1360,340 A110,110 0 0,1 1440,450" stroke="#8b5cf6" strokeWidth="1.25" strokeDasharray="4 6" />
        <path d="M0,240 A100,100 0 0,1 100,140" stroke="#3b82f6" strokeWidth="1.25" />
      </svg>

      {/* 2. LAYER: Cyber Micro-Grid Texture */}
      <div 
        className="absolute inset-0 pointer-events-none z-0 bg-[linear-gradient(to_right,#e9d5ff_1px,transparent_1px),linear-gradient(to_bottom,#e9d5ff_1px,transparent_1px)] bg-[size:36px_36px] opacity-45" 
        aria-hidden="true" 
      />

      {/* 3. LAYER: Ultra Violet & Fuchsia Aurora Glows */}
      <div className="absolute top-1/4 -left-10 w-[500px] h-[500px] bg-gradient-to-tr from-purple-300/40 via-pink-400/35 to-indigo-300/35 rounded-full blur-3xl z-0 pointer-events-none" />
      <div className="absolute bottom-1/4 -right-10 w-[500px] h-[500px] bg-gradient-to-bl from-indigo-300/40 via-purple-400/35 to-pink-300/35 rounded-full blur-3xl z-0 pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
        
        {/* Section Header with Frosted Plate */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6">
          <div className="min-w-0 max-w-3xl space-y-2">
            <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-white border-2 border-slate-200 text-sm font-black text-slate-700 mb-1 shadow-sm hover:scale-105 transition-transform">
              <div className="w-7 h-7 rounded-xl bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center shrink-0 shadow-md shadow-purple-500/30">
                <Cpu className="w-4 h-4 text-white stroke-[2.5]" />
              </div>
              <span>Skills & Competencies</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-4xl font-black bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent tracking-tight leading-[1.08] break-words">
              Technical & Operational Toolkit
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-slate-600 font-medium leading-relaxed">
              Categorized toolkit spanning software development, quality assurance testing, administrative workflows, design tools, and AI productivity.
            </p>
          </div>

          {/* Search Input with Hover Zoom */}
          <div className="relative w-full md:w-80 shrink-0 md:self-end">
            <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search skill (e.g. React, MySQL, QA)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-10 py-3 bg-white border-2 border-purple-200 hover:border-purple-500 focus:border-indigo-600 rounded-xl text-xs sm:text-sm text-slate-950 font-bold placeholder-slate-400 focus:outline-none shadow-md shadow-purple-950/5 hover:shadow-xl hover:scale-[1.02] transition-all duration-300"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-1 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Skills Counter & Visibility Status Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5 py-3 rounded-2xl bg-white/90 border-2 border-purple-200/90 shadow-md shadow-purple-950/5 text-xs font-bold text-slate-700">
          <div className="flex min-w-0 items-start gap-2">
            <Layers className="w-4 h-4 text-purple-600" />
            <span className="leading-relaxed">
              Showing <strong className="text-slate-950 font-black">{displayedCategories.length}</strong> of{' '}
              <strong className="text-slate-950 font-black">{filteredCategories.length}</strong> Domains ({displayedSkillsCount} of {totalSkillsCount} Skills)
            </span>
          </div>
          {hasMoreCategories && (
            <span className="shrink-0 text-[11px] font-black uppercase tracking-wider px-2.5 py-1 rounded-lg bg-purple-100 text-purple-900 border border-purple-300">
              {isExpanded ? 'All Domains Expanded' : `+${hiddenCount} Domains Hidden`}
            </span>
          )}
        </div>

        {/* Categorized Skills Grid with Smooth Motion Animation */}
        {filteredCategories.length === 0 ? (
          <div className="bg-white rounded-3xl p-10 text-center border-2 border-purple-200 shadow-xl space-y-3">
            <p className="text-slate-700 font-bold text-sm sm:text-base">No skills found matching "<strong>{searchQuery}</strong>".</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="px-5 py-2.5 rounded-2xl text-xs font-black bg-purple-100 text-purple-950 hover:bg-purple-200 cursor-pointer hover:scale-105 transition-transform"
            >
              Reset Search & Filters
            </button>
          </div>
        ) : (
          <div className="space-y-6 sm:space-y-8">
            <AnimatePresence initial={false} mode="sync">
              {displayedCategories.map((cat) => (
                <motion.div
                  key={cat.id}
                  layout
                  initial={{ opacity: 0, y: 28, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -20, scale: 0.98 }}
                  transition={{ 
                    duration: 0.42,
                    ease: [0.22, 1, 0.36, 1]
                  }}
                  className="bg-white rounded-2xl p-5 sm:p-7 md:p-8 border-2 border-purple-200/90 hover:border-indigo-500 shadow-xl shadow-purple-950/5 hover:shadow-2xl hover:shadow-indigo-500/25 hover:scale-[1.02] hover:-translate-y-1.5 hover:ring-4 hover:ring-indigo-500/20 transition-all duration-300 ease-out space-y-4 relative overflow-hidden group cursor-default"
                >
                  {/* Decorative subtle ambient color corner */}
                  <div className={`absolute top-0 right-0 w-44 h-44 ${cat.colorTheme.bg} rounded-bl-full -z-0 opacity-70 pointer-events-none group-hover:scale-150 transition-transform duration-500`} />

                  {/* Category Header with Icon Pop */}
                  <div className="flex items-start justify-between gap-3 pb-3 border-b-2 border-slate-100 relative z-10">
                    <div className="flex min-w-0 items-start gap-3 sm:gap-4 group-hover:scale-[1.02] group-hover:translate-x-1 transition-transform duration-300 origin-left">
                      <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-br ${getCategoryGradient(cat.id)} flex items-center justify-center shrink-0 shadow-lg group-hover:scale-120 group-hover:rotate-6 transition-all duration-300`}>
                        {getCategoryIcon(cat.icon)}
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-base sm:text-xl md:text-2xl font-black text-slate-950 group-hover:text-indigo-600 transition-colors leading-tight break-words">
                          {cat.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 font-medium mt-1 leading-relaxed">{cat.description}</p>
                      </div>
                    </div>

                    <span className={`hidden sm:inline-block px-4 py-1.5 rounded-full text-xs font-black border ${cat.colorTheme.badgeBg} ${cat.colorTheme.badgeText} shadow-2xs group-hover:scale-105 transition-transform`}>
                      {cat.skills.length} Competencies
                    </span>
                  </div>

                  {/* Individual Skills Card Grid with Big Zoom Animation */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 relative z-10">
                    {cat.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="bg-slate-50 hover:bg-white p-3 sm:p-4 rounded-2xl border-2 border-slate-200/90 hover:border-indigo-500 hover:shadow-xl hover:shadow-indigo-500/20 hover:scale-[1.05] hover:-translate-y-1.5 hover:ring-2 hover:ring-indigo-500/20 transition-all duration-300 ease-out space-y-1.5 cursor-default group/skill"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="font-black text-xs sm:text-sm text-slate-950 group-hover/skill:text-indigo-600 transition-colors group-hover/skill:scale-105 group-hover/skill:translate-x-0.5 duration-300 origin-left inline-block">
                            {skill.name}
                          </span>
                          <div className="w-6 h-6 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0 group-hover/skill:bg-emerald-600 text-emerald-600 group-hover/skill:text-white group-hover/skill:scale-120 transition-all duration-300 shadow-xs">
                            <CheckCircle2 className="w-3.5 h-3.5 stroke-[2.5]" />
                          </div>
                        </div>
                        <p className="text-xs text-slate-700 leading-relaxed font-medium group-hover/skill:text-slate-900 transition-colors">
                          {skill.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        {/* Show More / Show Less Toggle Button for Skills Matrix with Smooth Animation */}
        {hasMoreCategories && (
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              onClick={handleSkillsListToggle}
              className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-white hover:bg-slate-50 text-slate-950 font-black text-sm border-2 border-purple-300 hover:border-indigo-600 shadow-xl hover:shadow-2xl hover:shadow-indigo-500/20 hover:scale-105 hover:-translate-y-1 transition-all duration-300 cursor-pointer min-h-[52px] group"
            >
              {isExpanded ? (
                <>
                  <ChevronUp className="w-5 h-5 text-indigo-600 group-hover:-translate-y-1 transition-transform" />
                  <span>Show Less Skills & Competencies</span>
                </>
              ) : (
                <>
                  <ChevronDown className="w-5 h-5 text-indigo-600 group-hover:translate-y-1 transition-transform" />
                  <span>Show More Skills ({hiddenCount} More Domains & {totalSkillsCount - displayedSkillsCount} Competencies)</span>
                </>
              )}
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
