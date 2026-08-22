import React, { useState } from 'react';
import { 
  ArrowUp, 
  Github, 
  Linkedin, 
  Facebook,
  Instagram,
  Briefcase,
  Globe,
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  ShieldCheck, 
  Sparkles, 
  FileText, 
  Check, 
  Copy, 
  ExternalLink,
  Code2,
  Layers,
  Heart,
  Terminal
} from 'lucide-react';
import { profileData } from '../data/portfolioData';

interface FooterProps {
  onOpenResume?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenResume }) => {
  const [copied, setCopied] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText(profileData.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const navigationSections = [
    { label: 'Home Overview', href: '#home' },
    { label: 'About & Credentials', href: '#about' },
    { label: 'Core Skills Matrix', href: '#skills' },
    { label: 'Professional Experience', href: '#experience' },
    { label: 'Featured Case Studies', href: '#projects' },
    { label: 'Services & Support', href: '#services' },
    { label: '5-Step Workflow', href: '#workflow' },
    { label: 'Get in Touch', href: '#contact' },
  ];

  const coreCompetencies = [
    { name: 'Software Development', desc: 'React, TypeScript, PHP & MySQL' },
    { name: 'QA & System Testing', desc: 'Manual, Functional & Test Cases' },
    { name: 'IT Systems & Helpdesk', desc: 'Hardware, Network & Diagnostics' },
    { name: 'Virtual Assistance', desc: 'Google Workspace, Excel & Data' },
    { name: 'Creative Media', desc: 'Canva Design & Video Production' },
  ];

  return (
    <footer className="relative bg-slate-950 text-slate-300 border-t border-indigo-500/20 pt-16 sm:pt-20 pb-12 overflow-hidden">
      
      {/* Subtle Modern Decorative Abstract Lines & Connected Dots */}
      <svg 
        className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden opacity-35" 
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        viewBox="0 0 1440 600"
        fill="none"
        aria-hidden="true"
      >
        <path d="M-60,140 C280,60 640,240 1020,120 C1260,60 1420,180 1540,120" stroke="#818cf8" strokeWidth="1.5" />
        <path d="M-40,420 C340,510 740,270 1120,430 C1320,510 1460,360 1540,420" stroke="#c084fc" strokeWidth="1.25" strokeDasharray="6 6" />

        {/* Top-Right Node Cluster */}
        <g stroke="#818cf8" strokeWidth="1.25" opacity="0.85">
          <line x1="1260" y1="70" x2="1350" y2="110" />
          <line x1="1350" y1="110" x2="1420" y2="50" />
        </g>
        <circle cx="1260" cy="70" r="3" fill="#818cf8" />
        <circle cx="1350" cy="110" r="3.5" fill="#c084fc" />
        <circle cx="1350" cy="110" r="8" stroke="#c084fc" strokeWidth="1" opacity="0.4" />
        <circle cx="1420" cy="50" r="3" fill="#38bdf8" />

        {/* Bottom-Left Node Cluster */}
        <g stroke="#c084fc" strokeWidth="1.25" opacity="0.85">
          <line x1="90" y1="460" x2="170" y2="410" />
          <line x1="170" y1="410" x2="250" y2="490" />
        </g>
        <circle cx="90" cy="460" r="3" fill="#c084fc" />
        <circle cx="170" cy="410" r="3.5" fill="#818cf8" />
        <circle cx="170" cy="410" r="8" stroke="#818cf8" strokeWidth="1" opacity="0.4" />
        <circle cx="250" cy="490" r="3" fill="#38bdf8" />
      </svg>

      {/* Subtle Background Glow Elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12 sm:space-y-16">
        
        {/* Top Professional Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          
          {/* Column 1: Brand & Executive Summary (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Brand Logo & Name with Terminal Icon */}
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 text-white flex items-center justify-center shadow-lg shadow-indigo-500/30 border border-white/20">
                <Terminal className="w-6 h-6 text-white stroke-[2.5]" />
              </div>
              <div>
                <div className="font-black text-xl text-white tracking-tight flex items-center gap-2">
                  <span>{profileData.name}</span>
                </div>
                <div className="text-xs font-black uppercase tracking-wider text-cyan-300">
                  {profileData.primaryRole}
                </div>
              </div>
            </div>

            {/* Executive Bio */}
            <p className="text-sm text-slate-300 leading-relaxed max-w-md font-medium">
              Information Technology professional combining software engineering rigor, systematic QA testing, and dependable virtual assistant operations to support tech teams and growing businesses worldwide.
            </p>

            {/* Availability & Location Badges */}
            <div className="flex flex-wrap gap-2.5 pt-1">
              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-950/80 text-emerald-300 border-2 border-emerald-500/60 text-xs font-black shadow-xs">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                <span>Open for Full-Time & VA Roles</span>
              </div>
              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900 text-slate-200 border-2 border-slate-700 text-xs font-bold">
                <MapPin className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>{profileData.location} (UTC+8)</span>
              </div>
            </div>

            {/* Direct Email One-Click Copy */}
            <div className="pt-1">
              <div className="text-xs font-black uppercase tracking-wider text-slate-300 mb-2 flex items-center gap-1.5">
                <Mail className="w-4 h-4 text-indigo-400" />
                <span>Direct Contact Email</span>
              </div>
              <button
                onClick={handleCopyEmail}
                className="group flex items-center justify-between gap-3 w-full max-w-md px-4 py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-850 border-2 border-indigo-500/50 hover:border-indigo-400 text-xs font-mono text-white transition-all duration-200 cursor-pointer shadow-lg hover:shadow-indigo-500/20 hover:scale-[1.02]"
                title="Click to copy email address"
              >
                <span className="truncate font-bold text-sm text-slate-100">{profileData.email}</span>
                <span className="inline-flex items-center gap-1 text-xs font-black px-3 py-1 rounded-xl bg-indigo-600 text-white border border-indigo-400 group-hover:bg-indigo-500 transition-all shrink-0 shadow-xs">
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-300 stroke-[3]" />
                      <span className="text-emerald-300">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </span>
              </button>
            </div>

          </div>

          {/* Column 2: Quick Navigation Links (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <div className="text-xs font-black uppercase tracking-wider text-cyan-300 flex items-center gap-2">
              <Layers className="w-4 h-4 text-cyan-400" />
              <span>Quick Navigation</span>
            </div>
            <ul className="space-y-2.5 text-xs font-bold">
              {navigationSections.map((item) => (
                <li key={item.label}>
                  <a 
                    href={item.href} 
                    className="inline-flex items-center gap-2 text-slate-200 hover:text-cyan-300 hover:translate-x-1.5 transition-all duration-200"
                  >
                    <span className="w-2 h-2 rounded-full bg-indigo-400" />
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Core Competencies & Direct Channels (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Core Competencies list */}
            <div className="space-y-3">
              <div className="text-xs font-black uppercase tracking-wider text-purple-300 flex items-center gap-2">
                <Code2 className="w-4 h-4 text-purple-400" />
                <span>Specialized Capabilities</span>
              </div>
              <div className="space-y-2">
                {coreCompetencies.map((comp) => (
                  <div key={comp.name} className="p-3 rounded-2xl bg-slate-900 border-2 border-slate-800 hover:border-indigo-500/60 transition-colors shadow-xs">
                    <div className="text-xs font-black text-white">{comp.name}</div>
                    <div className="text-[11px] text-slate-300 font-medium">{comp.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Social Channels, Freelance Platforms & Resume Trigger with Super High Contrast & Vibrant Typography */}
            <div className="space-y-3 pt-2">
              <div className="text-xs font-black uppercase tracking-wider text-slate-200">
                Profiles & Work Platforms
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {/* LinkedIn */}
                <a
                  href={profileData.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-between gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#0077B5] hover:bg-[#005582] text-white border-2 border-blue-300 text-xs font-black transition-all hover:scale-105 shadow-md shadow-blue-500/30"
                  title="LinkedIn Profile"
                >
                  <div className="flex items-center gap-2">
                    <Linkedin className="w-4 h-4 text-white" />
                    <span className="tracking-tight">LinkedIn</span>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-white/90" />
                </a>

                {/* GitHub */}
                <a
                  href={profileData.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-between gap-1.5 px-3.5 py-2.5 rounded-xl bg-slate-900 hover:bg-black text-white border-2 border-slate-500 text-xs font-black transition-all hover:scale-105 shadow-md shadow-slate-950/60"
                  title="GitHub Repositories"
                >
                  <div className="flex items-center gap-2">
                    <Github className="w-4 h-4 text-white" />
                    <span className="tracking-tight">GitHub</span>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-white/90" />
                </a>

                {/* Upwork */}
                <a
                  href={profileData.upwork || 'https://www.upwork.com/freelancers/~geofferson-co'}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-between gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#14A800] hover:bg-[#0f8000] text-white border-2 border-emerald-300 text-xs font-black transition-all hover:scale-105 shadow-md shadow-emerald-500/30"
                  title="Upwork Freelance Profile"
                >
                  <div className="flex items-center gap-2">
                    <span className="w-4 h-4 rounded bg-white text-emerald-700 font-black text-[10px] flex items-center justify-center">Up</span>
                    <span className="tracking-tight">Upwork</span>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-white/90" />
                </a>

                {/* OnlineJobs.ph */}
                <a
                  href={profileData.onlinejobs || 'https://www.onlinejobs.ph/jobseekers/info/geofferson-co'}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-between gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#0088CC] hover:bg-[#006699] text-white border-2 border-cyan-300 text-xs font-black transition-all hover:scale-105 shadow-md shadow-cyan-500/30"
                  title="OnlineJobs.ph Profile"
                >
                  <div className="flex items-center gap-2">
                    <Briefcase className="w-4 h-4 text-white" />
                    <span className="tracking-tight">OnlineJobs</span>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-white/90" />
                </a>

                {/* Facebook */}
                <a
                  href={profileData.facebook || 'https://facebook.com/geofferson.co'}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-between gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#1877F2] hover:bg-[#0d65d9] text-white border-2 border-indigo-300 text-xs font-black transition-all hover:scale-105 shadow-md shadow-indigo-500/30"
                  title="Facebook Profile"
                >
                  <div className="flex items-center gap-2">
                    <Facebook className="w-4 h-4 text-white" />
                    <span className="tracking-tight">Facebook</span>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-white/90" />
                </a>

                {/* Instagram */}
                <a
                  href={profileData.instagram || 'https://instagram.com/geofferson.co'}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-between gap-1.5 px-3.5 py-2.5 rounded-xl bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] hover:opacity-90 text-white border-2 border-pink-300 text-xs font-black transition-all hover:scale-105 shadow-md shadow-pink-500/30"
                  title="Instagram Profile"
                >
                  <div className="flex items-center gap-2">
                    <Instagram className="w-4 h-4 text-white" />
                    <span className="tracking-tight">Instagram</span>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-white/90" />
                </a>
              </div>

              {onOpenResume && (
                <div className="pt-2">
                  <button
                    onClick={onOpenResume}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500 hover:from-indigo-400 hover:to-pink-400 text-white text-xs sm:text-sm font-black uppercase tracking-wider transition-all hover:scale-[1.03] cursor-pointer shadow-xl shadow-indigo-600/40 border-2 border-indigo-300"
                  >
                    <FileText className="w-4 h-4 text-cyan-200" />
                    <span>Open & Print ATS Resume</span>
                  </button>
                </div>
              )}
            </div>

          </div>

        </div>

        {/* Middle Assurance Bar */}
        <div className="p-5 sm:p-6 rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950/80 to-slate-900 border-2 border-indigo-500/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs shadow-lg">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 sm:gap-6 text-slate-200">
            <div className="flex items-center gap-2 font-bold">
              <Clock className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Standard Response: <strong className="text-white">&lt; 24 Business Hours</strong></span>
            </div>
            <div className="flex items-center gap-2 font-bold">
              <ShieldCheck className="w-4 h-4 text-indigo-400 shrink-0" />
              <span className="text-white">Confidentiality & NDA Compliant</span>
            </div>
            <div className="flex items-center gap-2 font-bold">
              <Sparkles className="w-4 h-4 text-purple-400 shrink-0" />
              <span className="text-white">Flexible Timezone Alignment</span>
            </div>
          </div>

          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white border-2 border-indigo-400 text-xs font-black transition-all hover:scale-105 shrink-0 cursor-pointer shadow-md shadow-indigo-600/40"
            title="Scroll to Top"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-4 h-4 text-cyan-300 stroke-[3]" />
          </button>
        </div>

        {/* Bottom Copyright & Tech Stack Info */}
        <div className="pt-4 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left text-xs text-slate-400">
          <div>
            © 2026 <strong className="text-slate-200">{profileData.name}</strong>. All rights reserved. Professional Portfolio & ATS Resume.
          </div>
          <div className="flex items-center gap-1.5 text-slate-400">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline" />
            <span>using React, TypeScript & Tailwind CSS</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
