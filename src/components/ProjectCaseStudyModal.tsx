import React, { useEffect } from 'react';
import { 
  X, 
  CheckCircle2, 
  Layers, 
  ExternalLink, 
  Terminal, 
  Sparkles, 
  ArrowRight,
  ShieldCheck, 
  Cpu,
  Lock
} from 'lucide-react';
import { ProjectCaseStudy } from '../types/portfolio';

interface ProjectCaseStudyModalProps {
  project: ProjectCaseStudy;
  onClose: () => void;
}

export const ProjectCaseStudyModal: React.FC<ProjectCaseStudyModalProps> = ({
  project,
  onClose,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  const getFauxUrl = (id: string) => {
    switch (id) {
      case 'tesda-billing-system':
        return 'https://tesda-billing.gov.ph/dashboard';
      case 'pc-ecommerce-platform':
        return 'https://pc-custom-builder.dev/store';
      case 'attendance-scheduler':
        return 'https://attendance-system.local/portal';
      default:
        return 'https://app-demo.local';
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-y-auto bg-slate-950/75 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-3xl bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between p-4 sm:p-5 md:p-6 border-b border-slate-100 bg-slate-50 shrink-0 gap-3">
          <div className="space-y-0.5 sm:space-y-1 min-w-0">
            <span className="text-[10px] sm:text-[11px] font-bold text-indigo-600 uppercase tracking-wider block">
              {project.categoryLabel}
            </span>
            <h3 className="text-base sm:text-lg md:text-xl font-bold text-slate-900 leading-tight truncate sm:whitespace-normal">
              {project.title}
            </h3>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors cursor-pointer shrink-0 min-w-[36px] min-h-[36px] flex items-center justify-center"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6 md:p-8 overflow-y-auto space-y-5 sm:space-y-6 custom-scrollbar text-slate-800 text-xs sm:text-sm leading-relaxed">
          
          {/* Framed Mockup Image Banner with Browser Header */}
          {project.imageUrl && (
            <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-slate-50">
              <div className="flex items-center justify-between px-3 py-2 bg-slate-100/90 border-b border-slate-200">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                </div>
                <div className="flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-white border border-slate-200 text-[10px] text-slate-500 font-mono truncate max-w-[200px]">
                  <Lock className="w-2.5 h-2.5 text-emerald-600 shrink-0" />
                  <span className="truncate">{getFauxUrl(project.id)}</span>
                </div>
                <span className="text-[10px] font-mono text-slate-400 hidden sm:inline">Preview</span>
              </div>
              <div className="aspect-[16/10] overflow-hidden bg-slate-900">
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          )}

          {/* Overview */}
          <div className="bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-200/80">
            <p className="text-slate-700 font-medium">
              {project.shortDescription}
            </p>
          </div>

          {/* Problem */}
          <div className="space-y-1.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-rose-600">
              01. The Problem & Operational Bottleneck
            </h4>
            <p className="text-slate-700 bg-rose-50/50 p-3.5 sm:p-4 rounded-xl border border-rose-100">
              {project.problem}
            </p>
          </div>

          {/* Solution */}
          <div className="space-y-1.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              02. The Implemented Solution & System Architecture
            </h4>
            <p className="text-slate-700 bg-indigo-50/40 p-3.5 sm:p-4 rounded-xl border border-indigo-100">
              {project.solution}
            </p>
          </div>

          {/* My Role */}
          <div className="space-y-1.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
              03. Specific Responsibilities & Contributions
            </h4>
            <p className="text-slate-700 bg-slate-50 p-3.5 sm:p-4 rounded-xl border border-slate-200">
              {project.myRole}
            </p>
          </div>

          {/* Features List */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Key Features & Capabilities
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {project.features.map((feat, i) => (
                <div key={i} className="flex items-start gap-2 bg-slate-50 p-3 rounded-xl border border-slate-200/80">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="text-slate-800 font-medium">{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Measured Outcome */}
          <div className="space-y-1.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              04. Business & Operational Outcome
            </h4>
            <div className="p-3.5 sm:p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-900 font-medium">
              {project.outcome}
            </div>
          </div>

          {/* Technologies */}
          <div className="space-y-2 pt-2 border-t border-slate-100">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Technologies & Tools
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 sm:px-3 py-1 bg-slate-100 border border-slate-200 text-slate-700 rounded-lg text-xs font-semibold"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="p-3.5 sm:p-4 md:p-5 border-t border-slate-100 bg-slate-50 flex items-center justify-between gap-3 shrink-0">
          <span className="text-xs text-slate-500 font-medium truncate">
            Portfolio Project Case Study
          </span>

          <button
            onClick={onClose}
            className="px-4 sm:px-5 py-2 text-xs font-bold text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-100 cursor-pointer min-h-[38px]"
          >
            Close Details
          </button>
        </div>

      </div>
    </div>
  );
};
