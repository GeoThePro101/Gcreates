import React from 'react';
import { 
  User, 
  GraduationCap, 
  Briefcase, 
  ShieldCheck, 
  CheckCircle2, 
  Sparkles, 
  Monitor, 
  Code2,
  Palette,
  Layers, 
  FileText,
  Clock,
  HeartHandshake,
  Wifi,
  Headphones,
  MapPin,
  ChevronRight,
  ExternalLink
} from 'lucide-react';
import { profileData, aboutQuickFacts, experienceData, whyWorkWithMeData, toolsData } from '../data/portfolioData';
import aboutProfileImage from '../assets/images/pic2.jpg';

export const AboutSection: React.FC = () => {
  const getQuickFactIcon = (iconName: string) => {
    switch (iconName) {
      case 'GraduationCap':
        return <GraduationCap className="w-5 h-5 text-white" />;
      case 'Briefcase':
        return <Briefcase className="w-5 h-5 text-white" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-5 h-5 text-white" />;
      case 'Layers':
        return <Layers className="w-5 h-5 text-white" />;
      case 'HeartHandshake':
        return <HeartHandshake className="w-5 h-5 text-white" />;
      case 'Palette':
        return <Palette className="w-5 h-5 text-white" />;
      default:
        return <Sparkles className="w-5 h-5 text-white" />;
    }
  };

  const getFactGradient = (idx: number) => {
    switch (idx) {
      case 0:
        return 'from-blue-600 to-indigo-600 shadow-blue-500/30';
      case 1:
        return 'from-cyan-500 to-blue-600 shadow-cyan-500/30';
      case 2:
        return 'from-emerald-500 to-teal-600 shadow-emerald-500/30';
      case 3:
        return 'from-purple-600 to-pink-600 shadow-purple-500/30';
      case 4:
        return 'from-amber-500 to-orange-600 shadow-amber-500/30';
      default:
        return 'from-indigo-600 to-purple-600 shadow-indigo-500/30';
    }
  };

  const aboutExperienceOrder = ['tesda-bulacan', 'it-support-lab', 'choi-co-lates'];
  const aboutExperiences = experienceData
    .filter((experience) => aboutExperienceOrder.includes(experience.id))
    .sort((firstExperience, secondExperience) => aboutExperienceOrder.indexOf(firstExperience.id) - aboutExperienceOrder.indexOf(secondExperience.id));

  return (
    <section id="about" className="relative py-16 sm:py-20 md:py-24 bg-gradient-to-b from-[#EBF4FF] via-[#F0F9FF] to-[#E0F2FE] border-y border-blue-200/80 overflow-hidden">
      
      {/* 1. LAYER: Subtle Modern Decorative Abstract Lines & Connected Dots */}
      <svg 
        className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden opacity-30" 
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        viewBox="0 0 1440 900"
        fill="none"
        aria-hidden="true"
      >
        {/* Abstract Curved Perimeter Lines */}
        <path d="M-60,70 C260,20 580,110 940,50 C1200,10 1380,90 1520,60" stroke="#3b82f6" strokeWidth="1.5" />
        <path d="M-40,780 C320,830 720,720 1100,790 C1320,830 1460,750 1540,790" stroke="#8b5cf6" strokeWidth="1.25" strokeDasharray="6 6" />
        <path d="M-50,850 C360,800 780,870 1180,820 C1380,790 1480,850 1540,810" stroke="#6366f1" strokeWidth="1.5" />

        {/* Top-Left Connected Dots Constellation */}
        <g stroke="#3b82f6" strokeWidth="1.25" opacity="0.85">
          <line x1="80" y1="50" x2="190" y2="80" />
          <line x1="190" y1="80" x2="270" y2="40" />
        </g>
        <circle cx="80" cy="50" r="3" fill="#3b82f6" />
        <circle cx="190" cy="80" r="3.5" fill="#8b5cf6" />
        <circle cx="190" cy="80" r="8" stroke="#8b5cf6" strokeWidth="1" opacity="0.4" />
        <circle cx="270" cy="40" r="3" fill="#6366f1" />

        {/* Bottom-Right Connected Dots Constellation */}
        <g stroke="#8b5cf6" strokeWidth="1.25" opacity="0.85">
          <line x1="1260" y1="740" x2="1360" y2="680" />
          <line x1="1360" y1="680" x2="1430" y2="760" />
          <line x1="1360" y1="680" x2="1310" y2="820" />
        </g>
        <circle cx="1260" cy="740" r="3" fill="#6366f1" />
        <circle cx="1360" cy="680" r="3.5" fill="#8b5cf6" />
        <circle cx="1360" cy="680" r="8" stroke="#8b5cf6" strokeWidth="1" opacity="0.4" />
        <circle cx="1430" cy="760" r="3" fill="#3b82f6" />
        <circle cx="1310" cy="820" r="2.5" fill="#a855f7" />

        {/* Corner Abstract Arcs */}
        <path d="M0,320 A120,120 0 0,1 120,200" stroke="#8b5cf6" strokeWidth="1.25" strokeDasharray="4 6" />
        <path d="M1340,360 A100,100 0 0,1 1440,460" stroke="#3b82f6" strokeWidth="1.25" />
      </svg>

      {/* 2. LAYER: Subtle Tech Grid Texture */}
      <div 
        className="absolute inset-0 pointer-events-none z-0 bg-[linear-gradient(to_right,#e0f2fe_1px,transparent_1px),linear-gradient(to_bottom,#e0f2fe_1px,transparent_1px)] bg-[size:36px_36px] opacity-45" 
        aria-hidden="true" 
      />

      {/* 3. LAYER: Ambient Soft Cyan & Indigo Glows */}
      <div className="absolute top-1/4 -right-10 w-[500px] h-[500px] bg-gradient-to-tr from-cyan-300/40 via-blue-400/35 to-indigo-300/35 rounded-full blur-3xl z-0 pointer-events-none" />
      <div className="absolute bottom-1/4 -left-10 w-[500px] h-[500px] bg-gradient-to-bl from-indigo-300/40 via-cyan-400/35 to-blue-300/35 rounded-full blur-3xl z-0 pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">

        <div className="max-w-3xl mx-auto text-center space-y-2">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border-2 border-cyan-200 text-xs font-black uppercase tracking-wider text-slate-700 shadow-sm">
            <span className="w-6 h-6 rounded-lg bg-gradient-to-br from-cyan-400 to-indigo-600 flex items-center justify-center shadow-sm shadow-blue-500/30">
              <User className="w-3.5 h-3.5 text-white" aria-hidden="true" />
            </span>
            About Me
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent tracking-tight leading-tight">
            Professional Summary
          </h2>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-medium">
            A closer look at my experience, strengths, and approach to meaningful digital work.
          </p>
          <div className="mx-auto h-1 w-16 rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-600" />
        </div>
        
        {/* Profile Header Section */}
        <div className="about-card bg-white rounded-2xl p-6 sm:p-8 border-2 border-cyan-200/90 shadow-xl shadow-cyan-950/5 hover:scale-[1.02] hover:border-indigo-300 transition-all duration-300">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
            {/* Profile Photo */}
            <div className="relative shrink-0">
              <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-2xl overflow-hidden border-4 border-cyan-200 shadow-lg shadow-cyan-500/20">
                <img
                  src={aboutProfileImage}
                  alt={profileData.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-emerald-500 rounded-full border-4 border-white flex items-center justify-center">
                <CheckCircle2 className="w-4 h-4 text-white" />
              </div>
            </div>

            {/* Profile Info */}
            <div className="flex-1 text-center md:text-left space-y-3">
              <div className="space-y-1">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-950">
                  {profileData.name}
                </h2>
                <p className="text-base sm:text-lg font-bold text-indigo-600">
                  {profileData.primaryRole}
                </p>
              </div>
              
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 text-sm text-slate-600">
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-cyan-600" />
                  <span className="font-medium">{profileData.location}</span>
                </div>
                <span className="text-slate-300">|</span>
                <a href={`mailto:${profileData.email}`} className="flex items-center gap-1.5 hover:text-indigo-600 transition-colors">
                  <FileText className="w-4 h-4 text-cyan-600" />
                  <span className="font-medium">{profileData.email}</span>
                </a>
              </div>

              {/* Social Links */}
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 pt-2">
                {profileData.linkedin && (
                  <a href={profileData.linkedin} target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 bg-cyan-50 text-cyan-700 rounded-lg text-xs font-bold border border-cyan-200 hover:bg-cyan-100 transition-colors">
                    LinkedIn
                  </a>
                )}
                {profileData.github && (
                  <a href={profileData.github} target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 bg-slate-50 text-slate-700 rounded-lg text-xs font-bold border border-slate-200 hover:bg-slate-100 transition-colors">
                    GitHub
                  </a>
                )}
                {profileData.onlinejobs && (
                  <a href={profileData.onlinejobs} target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 bg-blue-50 text-blue-700 rounded-lg text-xs font-bold border border-blue-200 hover:bg-blue-100 transition-colors">
                    OnlineJobs
                  </a>
                )}
                {profileData.upwork && (
                  <a href={profileData.upwork} target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 bg-green-50 text-green-700 rounded-lg text-xs font-bold border border-green-200 hover:bg-green-100 transition-colors">
                    Upwork
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Two-Column Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Professional Summary */}
            <div className="about-card group bg-white rounded-2xl p-5 sm:p-6 border-2 border-cyan-200/90 shadow-xl shadow-cyan-950/5 hover:scale-[1.02] hover:-translate-y-1 hover:border-indigo-300 hover:shadow-2xl hover:shadow-indigo-500/25 transition-all duration-300 space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-md shadow-indigo-500/30 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                  <User className="w-4 h-4 text-white" />
                </div>
                <h3 className="text-lg font-black text-slate-950">Professional Summary</h3>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed font-medium">
                {profileData.aboutIntro}
              </p>

              <div className="border-t border-slate-200 pt-4 space-y-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-md shadow-amber-500/30 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                    <GraduationCap className="w-4 h-4 text-white" />
                  </div>
                  <h3 className="text-lg font-black text-slate-950">Education</h3>
                </div>
                <div className="p-3 rounded-xl bg-amber-50 border border-amber-200">
                  <h4 className="text-sm font-bold text-slate-900">{profileData.educationDetails.degree}</h4>
                  <p className="text-xs font-bold text-slate-700 mt-1">{profileData.educationDetails.institution}</p>
                  <p className="text-xs text-slate-600 mt-1">{profileData.educationDetails.period}</p>
                  <div className="mt-2 flex items-center gap-1.5 text-emerald-700">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span className="text-xs font-bold">IT Graduate · TESDA On-the-Job Training Completed</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Core Strengths */}
            <div className="about-card group bg-white rounded-2xl p-5 sm:p-6 border-2 border-cyan-200/90 shadow-xl shadow-cyan-950/5 hover:scale-[1.02] hover:border-indigo-300 hover:shadow-2xl hover:shadow-indigo-500/25 transition-all duration-300 space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-md shadow-emerald-500/30">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <h3 className="text-lg font-black text-slate-950">Core Strengths</h3>
              </div>
              <div className="space-y-2.5">
                {whyWorkWithMeData.slice(0, 4).map((item) => (
                  <div key={item.id} className="flex items-start gap-3 p-2.5 rounded-xl bg-slate-50 border border-slate-100 hover:border-cyan-300 transition-colors">
                    <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle2 className="w-3 h-3 text-white" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">{item.title}</h4>
                      <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Tools & Software */}
            <div className="about-card group bg-white rounded-2xl p-5 sm:p-6 border-2 border-cyan-200/90 shadow-xl shadow-cyan-950/5 hover:scale-[1.02] hover:border-indigo-300 hover:shadow-2xl hover:shadow-indigo-500/25 transition-all duration-300 space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center shadow-md shadow-blue-500/30">
                  <Code2 className="w-4 h-4 text-white" />
                </div>
                <h3 className="text-lg font-black text-slate-950">Tools & Software</h3>
              </div>
              <div className="space-y-3">
                {toolsData.map((category) => (
                  <div key={category.category}>
                    <h4 className={`text-xs font-black uppercase tracking-wider mb-2 ${category.category === 'AI Tools' ? 'text-fuchsia-700' : 'text-cyan-700'}`}>
                      {category.category}
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {category.tools.map((tool) => (
                        <span key={tool} className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition-colors cursor-default ${category.category === 'AI Tools' ? 'bg-gradient-to-r from-fuchsia-50 to-purple-50 text-fuchsia-800 border-fuchsia-200 hover:border-fuchsia-400 hover:from-fuchsia-100 hover:to-purple-100' : 'bg-cyan-50 text-cyan-800 border-cyan-200 hover:bg-cyan-100'}`}>
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column - Professional Experience */}
          <div className="lg:col-span-7 space-y-6">
            <div className="about-card group bg-white rounded-2xl p-5 sm:p-6 border-2 border-cyan-200/90 shadow-xl shadow-cyan-950/5 hover:scale-[1.02] hover:border-indigo-300 hover:shadow-2xl hover:shadow-indigo-500/25 transition-all duration-300 space-y-5">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-md shadow-cyan-500/30">
                  <Briefcase className="w-4 h-4 text-white" />
                </div>
                <h3 className="text-lg font-black text-slate-950">Professional Experience</h3>
              </div>

              <div className="space-y-5">
                {aboutExperiences.map((exp, idx) => (
                  <div key={exp.id} className="relative pl-6 border-l-2 border-cyan-200 hover:border-indigo-500 transition-colors">
                    {/* Timeline Dot */}
                    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-gradient-to-br from-cyan-500 to-indigo-600 border-2 border-white shadow-md" />
                    
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <h4 className="text-base font-black text-slate-950">{exp.role}</h4>
                          <p className="text-sm font-bold text-indigo-600">{exp.company}</p>
                        </div>
                        <span className="px-2.5 py-1 bg-cyan-50 text-cyan-800 rounded-lg text-xs font-bold border border-cyan-200 shrink-0">
                          {exp.period}
                        </span>
                      </div>
                      
                      <p className="text-sm text-slate-700 leading-relaxed font-medium">
                        {exp.summary}
                      </p>

                      <div className="flex flex-wrap gap-1.5">
                        {exp.technologies.slice(0, 4).map((tech) => (
                          <span key={tech} className="px-2 py-0.5 bg-slate-100 text-slate-700 rounded text-xs font-medium">
                            {tech}
                          </span>
                        ))}
                        {exp.technologies.length > 4 && (
                          <span className="px-2 py-0.5 bg-slate-100 text-slate-500 rounded text-xs font-medium">
                            +{exp.technologies.length - 4} more
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <a href="#experience" className="inline-flex items-center gap-1.5 text-sm font-bold text-indigo-600 hover:text-indigo-800 transition-colors pt-2">
                <span>View Full Experience</span>
                <ChevronRight className="w-4 h-4" />
              </a>
            </div>

            {/* Quick Highlights */}
            <div className="about-card group bg-white rounded-2xl p-5 sm:p-6 border-2 border-cyan-200/90 shadow-xl shadow-cyan-950/5 hover:scale-[1.02] hover:border-indigo-300 hover:shadow-2xl hover:shadow-indigo-500/25 transition-all duration-300 space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-md shadow-indigo-500/30">
                  <Layers className="w-4 h-4 text-white" />
                </div>
                <h3 className="text-lg font-black text-slate-950">Core Background Highlights</h3>
              </div>

              <div className="space-y-3">
                {aboutQuickFacts.map((fact, idx) => (
                  <div
                    key={fact.title}
                    className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 hover:border-indigo-300 hover:bg-white transition-all duration-200 flex items-start gap-3"
                  >
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${getFactGradient(idx)} flex items-center justify-center shrink-0 shadow-md`}>
                      {getQuickFactIcon(fact.icon)}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h4 className="text-sm font-black text-slate-950 leading-tight">
                        {fact.title}
                      </h4>
                      <p className="text-xs text-slate-700 mt-1 leading-relaxed font-medium">
                        {fact.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Workstation Showcase - Bottom Section */}
        <div className="about-card group bg-white rounded-2xl p-5 sm:p-6 border-2 border-cyan-200/90 shadow-xl shadow-cyan-950/5 hover:scale-[1.02] hover:border-indigo-300 hover:shadow-2xl hover:shadow-indigo-500/25 transition-all duration-300 space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-slate-600 to-slate-800 flex items-center justify-center shadow-md shadow-slate-500/30">
              <Monitor className="w-4 h-4 text-white" />
            </div>
            <h3 className="text-lg font-black text-slate-950">Workstation & Remote Setup</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            {/* Workspace Image */}
            <div className="rounded-2xl overflow-hidden border-2 border-slate-200 hover:border-cyan-400 bg-white shadow-xs transition-colors duration-300">
              {/* Browser Top Window Bar */}
              <div className="flex items-center justify-between px-3.5 py-2 bg-slate-100 border-b border-slate-200">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                </div>
                <span className="text-[10px] font-mono text-slate-500 font-bold">
                  workstation-setup.local
                </span>
                <div className="w-6" />
              </div>

              {/* The Workspace Image */}
              <div className="aspect-[16/10] overflow-hidden bg-slate-900">
                <img
                  src={profileData.workspaceImageUrl}
                  alt="Geofferson Co Development Workstation"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>

            {/* Setup Info */}
            <div className="space-y-4">
              <h4 className="text-base sm:text-lg font-black text-slate-950">Professional Remote Work Setup</h4>
              <p className="text-sm text-slate-700 leading-relaxed font-medium">
                A reliable and productivity-focused workstation designed to support software development, QA testing, virtual assistance, administrative tasks, and creative work. Equipped with a dual-monitor setup, high-speed fiber internet, and professional audio equipment to maintain an efficient workflow for multitasking, client communication, content editing, documentation, and technical projects.
              </p>
              
              <div className="grid grid-cols-3 gap-2">
                <div className="group/setup rounded-xl border border-blue-200 bg-gradient-to-br from-blue-50 to-cyan-50 p-3 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-400 hover:shadow-md hover:shadow-blue-500/15">
                  <div className="mx-auto mb-1 flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500 text-white shadow-md shadow-blue-500/25 transition-transform duration-300 group-hover/setup:scale-110 group-hover/setup:rotate-3">
                    <Monitor className="h-4 w-4" />
                  </div>
                  <span className="text-xs font-bold text-slate-800">Dual Monitors</span>
                </div>
                <div className="group/setup rounded-xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-teal-50 p-3 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400 hover:shadow-md hover:shadow-emerald-500/15">
                  <div className="mx-auto mb-1 flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500 text-white shadow-md shadow-emerald-500/25 transition-transform duration-300 group-hover/setup:scale-110 group-hover/setup:-rotate-3">
                    <Wifi className="h-4 w-4" />
                  </div>
                  <span className="text-xs font-bold text-slate-800">Fiber Internet</span>
                </div>
                <div className="group/setup rounded-xl border border-violet-200 bg-gradient-to-br from-violet-50 to-fuchsia-50 p-3 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-violet-400 hover:shadow-md hover:shadow-violet-500/15">
                  <div className="mx-auto mb-1 flex h-8 w-8 items-center justify-center rounded-lg bg-violet-500 text-white shadow-md shadow-violet-500/25 transition-transform duration-300 group-hover/setup:scale-110 group-hover/setup:rotate-3">
                    <Headphones className="h-4 w-4" />
                  </div>
                  <span className="text-xs font-bold text-slate-800">Noise-Cancel</span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};