import React, { useState, useEffect } from 'react';
import { 
  X, 
  Printer, 
  Copy, 
  ExternalLink,
  Download
} from 'lucide-react';
import cvPdf from '../assets/CV/Geofferson Co CV.pdf';

interface InteractiveResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const InteractiveResumeModal: React.FC<InteractiveResumeModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.open(cvPdf, '_blank', 'noopener,noreferrer');
  };

  const handleOpenPdf = () => {
    window.open(cvPdf, '_blank', 'noopener,noreferrer');
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-y-auto bg-slate-950/75 backdrop-blur-xs animate-fade-in print:p-0 print:bg-white"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-4xl bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden my-auto max-h-[94vh] flex flex-col print:max-h-none print:shadow-none print:border-none print:my-0 print:rounded-none"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Control Bar (Hidden in Print) */}
        <div className="flex items-center justify-between p-3.5 sm:p-4 md:p-5 border-b border-slate-100 bg-slate-50 shrink-0 print:hidden gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shrink-0" />
            <span className="text-xs font-bold text-slate-800 truncate">
              Curriculum Vitae (CV) & Credentials
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              onClick={handleOpenPdf}
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-bold text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 cursor-pointer shadow-2xs min-h-[36px]"
            >
              {copied ? (
                <>
                  <ExternalLink className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-600 hidden sm:inline">Opened!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-slate-500" />
                  <span className="hidden sm:inline">Open PDF</span>
                </>
              )}
            </button>

            <a
              href={cvPdf}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 cursor-pointer shadow-2xs min-h-[36px]"
              download
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download CV</span>
            </a>

            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors cursor-pointer min-w-[36px] min-h-[36px] flex items-center justify-center"
              aria-label="Close resume modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* CV PDF Display */}
        <div className="p-3 sm:p-4 md:p-5 overflow-hidden print:p-0">
          <iframe
            src={cvPdf}
            title="Geofferson Co CV"
            className="w-full h-[75vh] sm:h-[80vh] rounded-2xl border border-slate-200 bg-white print:h-auto print:min-h-[100vh]"
          />
        </div>

      </div>
    </div>
  );
};
