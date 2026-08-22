import React, { useEffect, useState } from 'react';
import { 
  Award, 
  Shield, 
  Code2, 
  Palette, 
  Briefcase, 
  ShieldCheck,
  Database,
  FileText,
  Sparkles,
  ShoppingBag,
  Layers,
  RefreshCw,
  ChevronDown,
  ChevronUp,
  GraduationCap,
  X,
  CheckCircle2,
  Eye
} from 'lucide-react';
import { certificationsData } from '../data/portfolioData';

const INITIAL_COUNT = 6;

export const CertificationsSection: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [selectedCertification, setSelectedCertification] = useState<typeof certificationsData[number] | null>(null);

  useEffect(() => {
    if (!selectedCertification) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedCertification(null);
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [selectedCertification]);

  const displayedCertifications = isExpanded
    ? certificationsData
    : certificationsData.slice(0, INITIAL_COUNT);

  const hasMore = certificationsData.length > INITIAL_COUNT;
  const hiddenCount = certificationsData.length - INITIAL_COUNT;

  const getCertIcon = (iconName: string) => {
    switch (iconName) {
      case 'Award':
        return <Award className="w-5 h-5" />;
      case 'Shield':
        return <Shield className="w-5 h-5" />;
      case 'Code2':
        return <Code2 className="w-5 h-5" />;
      case 'Palette':
        return <Palette className="w-5 h-5" />;
      case 'Briefcase':
        return <Briefcase className="w-5 h-5" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-5 h-5" />;
      case 'Database':
        return <Database className="w-5 h-5" />;
      case 'FileText':
        return <FileText className="w-5 h-5" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5" />;
      case 'ShoppingBag':
        return <ShoppingBag className="w-5 h-5" />;
      case 'Layers':
        return <Layers className="w-5 h-5" />;
      case 'RefreshCw':
        return <RefreshCw className="w-5 h-5" />;
      default:
        return <Award className="w-5 h-5" />;
    }
  };

  const getIconGradient = (idx: number) => {
    const gradients = [
      'from-blue-500 to-indigo-600',
      'from-emerald-500 to-teal-600',
      'from-purple-500 to-pink-600',
      'from-amber-500 to-orange-600',
      'from-cyan-500 to-blue-600',
      'from-rose-500 to-red-600',
      'from-violet-500 to-purple-600',
      'from-lime-500 to-green-600',
      'from-fuchsia-500 to-pink-600',
      'from-sky-500 to-blue-600'
    ];
    return gradients[idx % gradients.length];
  };

  const getCertificateDescription = (cert: typeof certificationsData[number]) => {
    const description = cert.description || `This certificate from ${cert.issuer} demonstrates completed learning and practical knowledge in ${cert.name.toLowerCase()}.`;
    return `${description} It adds verified evidence of my continued growth and readiness to apply these skills in real-world projects.`;
  };

  return (
    <section id="certifications" className="relative py-16 sm:py-20 md:py-24 bg-gradient-to-b from-[#F0F9FF] via-[#EFF6FF] to-[#EBF4FF] border-y border-blue-200/80 overflow-hidden">
      
      {/* Decorative Background Layers */}
      <svg 
        className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden opacity-30" 
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        viewBox="0 0 1440 900"
        fill="none"
        aria-hidden="true"
      >
        <path d="M-60,70 C260,20 580,110 940,50 C1200,10 1380,90 1520,60" stroke="#8b5cf6" strokeWidth="1.5" />
        <path d="M-40,780 C320,830 720,720 1100,790 C1320,830 1460,750 1540,790" stroke="#3b82f6" strokeWidth="1.25" strokeDasharray="6 6" />
        <g stroke="#8b5cf6" strokeWidth="1.25" opacity="0.85">
          <line x1="100" y1="60" x2="200" y2="90" />
          <line x1="200" y1="90" x2="280" y2="50" />
        </g>
        <circle cx="100" cy="60" r="3" fill="#8b5cf6" />
        <circle cx="200" cy="90" r="3.5" fill="#3b82f6" />
        <circle cx="280" cy="50" r="3" fill="#6366f1" />
        <g stroke="#3b82f6" strokeWidth="1.25" opacity="0.85">
          <line x1="1280" y1="720" x2="1380" y2="660" />
          <line x1="1380" y1="660" x2="1440" y2="740" />
        </g>
        <circle cx="1280" cy="720" r="3" fill="#6366f1" />
        <circle cx="1380" cy="660" r="3.5" fill="#8b5cf6" />
        <circle cx="1440" cy="740" r="3" fill="#3b82f6" />
      </svg>

      <div className="absolute inset-0 pointer-events-none z-0 bg-[linear-gradient(to_right,#e0f2fe_1px,transparent_1px),linear-gradient(to_bottom,#e0f2fe_1px,transparent_1px)] bg-[size:36px_36px] opacity-45" aria-hidden="true" />

      <div className="absolute top-1/3 -right-10 w-[400px] h-[400px] bg-gradient-to-tr from-purple-300/40 via-indigo-400/35 to-blue-300/35 rounded-full blur-3xl z-0 pointer-events-none" />
      <div className="absolute bottom-1/3 -left-10 w-[400px] h-[400px] bg-gradient-to-bl from-blue-300/40 via-purple-400/35 to-indigo-300/35 rounded-full blur-3xl z-0 pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Section Header */}
        <div className="max-w-3xl space-y-2">
          <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-white border-2 border-purple-200 text-sm font-black text-slate-700 mb-1 shadow-sm hover:scale-105 transition-transform">
            <div className="w-7 h-7 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center shrink-0 shadow-md shadow-purple-500/30">
              <Award className="w-4 h-4 text-white stroke-[2.5]" />
            </div>
            <span>Certifications & Credentials</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 bg-clip-text text-transparent tracking-tight leading-tight">
            Professional Certifications
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-slate-600 font-medium leading-relaxed">
            A focused collection of professional certifications spanning data, cybersecurity, hardware, programming, and digital operations.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {displayedCertifications.map((cert, idx) => (
            <div
              key={`${cert.name}-${cert.year}`}
              className={`certification-card relative bg-white rounded-2xl border-2 ${cert.featured ? 'border-fuchsia-400 shadow-xl shadow-fuchsia-500/20 ring-2 ring-fuchsia-200' : 'border-purple-200/80 shadow-lg shadow-purple-950/5'} hover:border-indigo-500 hover:shadow-2xl hover:shadow-indigo-500/25 hover:scale-[1.05] hover:-translate-y-2 hover:ring-4 hover:ring-indigo-500/20 transition-all duration-300 ease-out overflow-hidden group cursor-default`}
            >
              {cert.featured && (
                <div className="absolute left-3 top-3 z-10 rounded-full bg-gradient-to-r from-fuchsia-600 to-purple-600 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-white shadow-lg shadow-fuchsia-500/30">
                  Featured certificate
                </div>
              )}
              {/* Certificate Image */}
              <div className="relative aspect-video overflow-hidden bg-white">
                {cert.pdfUrl ? (
                  <iframe
                    src={`${cert.pdfUrl}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
                    title={`${cert.name} certificate`}
                    scrolling="no"
                    className="absolute inset-0 h-[calc(100%+16px)] w-[calc(100%+16px)] border-0 bg-white pointer-events-none"
                  />
                ) : cert.imageUrl ? (
                  <img
                    src={cert.imageUrl}
                    alt={cert.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain p-3 group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${getIconGradient(idx)} flex items-center justify-center text-white shadow-lg`}>
                      {getCertIcon(cert.icon || 'Award')}
                    </div>
                  </div>
                )}
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Card Content */}
              <div className="p-4 space-y-2">
                <h3 className="text-sm font-black text-slate-950 leading-tight group-hover:text-indigo-600 transition-colors line-clamp-2">
                  {cert.name}
                </h3>
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs text-slate-600 font-medium truncate">
                    {cert.issuer}
                  </p>
                  <span className="px-2 py-0.5 bg-purple-50 text-purple-800 rounded-md text-[10px] font-bold border border-purple-200 shrink-0">
                    {cert.year}
                  </span>
                </div>
                {cert.pdfUrl && (
                  <div className="flex justify-center pt-1">
                    <button
                      type="button"
                      onClick={() => setSelectedCertification(cert)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-black text-indigo-700 shadow-sm transition-all hover:-translate-y-0.5 hover:border-indigo-400 hover:bg-indigo-100 hover:shadow-md"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      View certificate
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Show More/Less Button */}
        {hasMore && (
          <div className="flex justify-center pt-4">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="inline-flex items-center gap-2 px-6 py-3 bg-white border-2 border-purple-200 text-purple-700 rounded-xl font-bold text-sm hover:bg-purple-50 hover:border-purple-400 hover:scale-105 transition-all duration-200 shadow-sm hover:shadow-md"
            >
              {isExpanded ? (
                <>
                  <span>Show Less</span>
                  <ChevronUp className="w-4 h-4" />
                </>
              ) : (
                <>
                  <span>Show More Certifications ({hiddenCount} More)</span>
                  <ChevronDown className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        )}

      </div>

      {selectedCertification?.pdfUrl && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/75 backdrop-blur-sm"
          role="presentation"
          onClick={() => setSelectedCertification(null)}
        >
          <div
            className="relative w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-white/20 animate-fade-in"
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-start justify-between gap-3 px-4 py-4 sm:px-5 bg-white border-b border-slate-200">
              <div className="flex min-w-0 items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 text-white shadow-lg shadow-indigo-500/25">
                  {getCertIcon(selectedCertification.icon || 'Award')}
                </div>
                <div className="min-w-0">
                  <div className="mb-1 flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-emerald-700 ring-1 ring-emerald-200">
                      <CheckCircle2 className="h-3 w-3" />
                      Verified credential
                    </span>
                    <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-[10px] font-black text-indigo-700 ring-1 ring-indigo-200">
                      {selectedCertification.year}
                    </span>
                  </div>
                  <h2 id="certificate-modal-title" className="truncate text-base font-black text-slate-950 sm:text-lg">
                    {selectedCertification.name}
                  </h2>
                  <p className="text-xs font-medium text-slate-500">Issued by {selectedCertification.issuer}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCertification(null)}
                aria-label="Close certificate preview"
                className="shrink-0 rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-3 bg-slate-50 p-3 sm:p-4">
              <div className="relative mx-auto flex aspect-video max-h-[52vh] w-full max-w-xl justify-center overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-lg shadow-slate-900/10">
                <iframe
                  src={`${selectedCertification.pdfUrl}#toolbar=0&navpanes=0&scrollbar=0&view=Fit`}
                  title={`${selectedCertification.name} certificate document`}
                  scrolling="no"
                  className="absolute inset-0 h-full w-full scale-[1.03] border-0 bg-white"
                />
              </div>
              <div className="rounded-2xl border border-indigo-100 bg-white p-3.5 shadow-sm sm:p-4">
                <div className="mb-2 flex items-center gap-2 text-indigo-700">
                  <Sparkles className="h-4 w-4" />
                  <span className="text-xs font-black uppercase tracking-wider">What this credential represents</span>
                </div>
                <p className="text-sm leading-relaxed text-slate-700">
                  {getCertificateDescription(selectedCertification)}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};