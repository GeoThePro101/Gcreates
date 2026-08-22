import React, { useState, useEffect } from 'react';
import { 
  X, 
  Printer, 
  Copy, 
  Check, 
  ExternalLink, 
  Mail, 
  Phone, 
  MapPin, 
  Linkedin, 
  Github, 
  Building2, 
  GraduationCap, 
  ShieldCheck, 
  Briefcase 
} from 'lucide-react';
import { profileData, experienceData, featuredProjects } from '../data/portfolioData';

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
    window.print();
  };

  const handleCopyText = () => {
    const textResume = `
GEOFFERSON B. CO
SOFTWARE DEVELOPER · QA TESTER · GENERAL VIRTUAL ASSISTANT
Bulacan, Philippines | Phone: ${profileData.phone} | Email: ${profileData.email} | Portfolio: ${profileData.portfolioUrl}

PROFESSIONAL SUMMARY
${profileData.heroDescription}

CORE SKILLS
SOFTWARE DEVELOPMENT & QA TESTING
Web Application Development · HTML5/CSS3 · JavaScript · React · MySQL & phpMyAdmin · Functional QA Testing · Bug Identification & Logging · System Validation · Git & GitHub

ADMINISTRATIVE & ORGANIZATIONAL SKILLS
Data Entry · Email Management · Calendar & Task Management · Document Preparation · File Organization · Administrative Assistance · Office Operations

ECOMMERCE & DIGITAL TOOLS
Product Research · Product Listings · Order Processing · Customer Support · Inventory Management · Amazon Seller Central · eBay Seller Hub · Shopify Admin

SOCIAL MEDIA & CONTENT
Canva Design · Social Media Graphics · Photo Editing · Video Editing (CapCut) · Photoshop · Meta Business Suite

TOOLS & SOFTWARE PROFICIENCY
• Development & QA: HTML/CSS · JavaScript · React · MySQL · phpMyAdmin · Git · QA Testing Tools
• Administrative & Productivity: Microsoft Office Tools (Excel, Word, PowerPoint) · Google Docs · Google Workspace · Gmail
• Project & Workflow Management: Trello · Asana · ClickUp · Notion · Slack
• E-Commerce & Online Selling: Amazon Seller Central · eBay Seller Hub · Shopify Admin · Amazon Seller App · eBay Seller Tools
• Social Media & Content Creation: Canva · CapCut · Adobe Photoshop · Meta Business Suite · Facebook · Instagram · TikTok
• Communication & Collaboration: Zoom · Google Meet · Microsoft Teams · Loom · Discord

PROFESSIONAL EXPERIENCE
Software Developer, QA & Administrative Support Assistant — TESDA Bulacan - 2026
• Developed and tested the provincial scholarship billing management system while assisting administrative staff with daily tasks.
• Built and updated frontend web application modules and forms for scholarship billing management.
• Conducted systematic QA testing, identifying and logging bugs to ensure zero calculation and validation errors.
• Maintained relational database records and verified billing data accuracy and consistency.
• Created comprehensive user guides, reports, and system documentation for staff and users.
• Provided administrative and digital support for day-to-day office operations, data entry, and record management.
• Assisted staff with basic computer, software, and technical concerns.

Operations Assistant — Choi-Co-Lates - 2023 - 2025
• Created and edited social media content, promotional images, and short-form videos for product marketing.
• Assisted with social media marketing and product promotions.
• Created and maintained product listings, including product names, descriptions, pricing, and other relevant information.
• Performed data entry to keep product and business information accurate and updated.
• Monitored stock levels and inventory records to keep product availability updated.
• Supported daily administrative and business operations as needed.

PROJECT EXPERIENCE
TESDA Digital Scholarship Billing Management System (DSBMS) 2025 - 2026
• Developed core web application forms and automated calculation modules for scholarship disbursements.
• Conducted end-to-end QA system testing and defect documentation to identify areas for improvement.
• Managed and validated billing, attendance, and scholarship-related data for accurate digital records.
• Created user guides, reports, and system documentation for staff and users.

E-Commerce & Digital Content Project — PC Component Sales Platform 2024 - 2025
• Conducted online research and organized product information for an e-commerce platform.
• Managed project files, requirements, research materials, and digital documentation.
• Assisted with content organization and UI/UX planning.
• Performed quality checks to ensure accurate information and reliable system features.
    `.trim();

    navigator.clipboard.writeText(textResume);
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
              onClick={handleCopyText}
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-bold text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 cursor-pointer shadow-2xs min-h-[36px]"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-600 hidden sm:inline">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-slate-500" />
                  <span className="hidden sm:inline">Copy Text</span>
                </>
              )}
            </button>

            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 cursor-pointer shadow-2xs min-h-[36px]"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save CV</span>
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors cursor-pointer min-w-[36px] min-h-[36px] flex items-center justify-center"
              aria-label="Close resume modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Resume Document Body */}
        <div className="p-6 sm:p-8 md:p-10 overflow-y-auto space-y-6 custom-scrollbar text-slate-800 text-xs sm:text-sm leading-relaxed print:p-0 print:text-black">
          
          {/* Header */}
          <div className="border-b-2 border-slate-900 pb-4 text-center space-y-1">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight uppercase">
              GEOFFERSON B. CO
            </h1>
            <p className="text-xs sm:text-sm font-bold text-slate-700 uppercase tracking-wider">
              SOFTWARE DEVELOPER · QA TESTER · GENERAL VIRTUAL ASSISTANT
            </p>

            <div className="flex flex-wrap items-center justify-center gap-x-2 sm:gap-x-3 gap-y-1 text-xs text-slate-600 pt-1">
              <span>Bulacan, Philippines</span>
              <span>|</span>
              <span>Phone: {profileData.phone}</span>
              <span>|</span>
              <span>Email: {profileData.email}</span>
              <span>|</span>
              <a href={profileData.portfolioUrl} target="_blank" rel="noreferrer" className="text-indigo-600 font-semibold hover:underline">
                Portfolio: {profileData.portfolioUrl}
              </a>
            </div>
          </div>

          {/* Professional Summary */}
          <div className="space-y-1.5">
            <h2 className="text-xs font-black uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-0.5">
              Professional Summary
            </h2>
            <p className="text-xs text-slate-700 leading-relaxed text-justify">
              {profileData.heroDescription}
            </p>
          </div>

          {/* Core Skills (4 Grid Columns) */}
          <div className="space-y-2">
            <h2 className="text-xs font-black uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-0.5">
              Core Skills
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="space-y-0.5">
                <span className="font-bold text-slate-900 block uppercase text-[11px]">
                  Software Development & QA Testing
                </span>
                <p className="text-slate-600">
                  Web Development · HTML5/CSS3 · JavaScript · React · MySQL & phpMyAdmin · Functional QA Testing · Bug Identification & Logging · System Validation
                </p>
              </div>

              <div className="space-y-0.5">
                <span className="font-bold text-slate-900 block uppercase text-[11px]">
                  Administrative & Organizational Skills
                </span>
                <p className="text-slate-600">
                  Data Entry · Email Management · Calendar & Task Management · Document Preparation · File Organization · Administrative Assistance
                </p>
              </div>

              <div className="space-y-0.5">
                <span className="font-bold text-slate-900 block uppercase text-[11px]">
                  E-Commerce Support
                </span>
                <p className="text-slate-600">
                  Product Research · Product Listings · Order Processing · Customer Support · Product Management · Store Assistance
                </p>
              </div>

              <div className="space-y-0.5">
                <span className="font-bold text-slate-900 block uppercase text-[11px]">
                  Social Media & Content Creation
                </span>
                <p className="text-slate-600">
                  Canva Design · Social Media Graphics · Photo Editing · Video Editing (CapCut) · Photoshop · Content Scheduling
                </p>
              </div>
            </div>
          </div>

          {/* Tools & Software Proficiency */}
          <div className="space-y-1.5">
            <h2 className="text-xs font-black uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-0.5">
              Tools & Software Proficiency
            </h2>
            <ul className="text-xs text-slate-700 space-y-1">
              <li><strong className="text-slate-900">Development & QA:</strong> HTML/CSS · JavaScript · React · MySQL · phpMyAdmin · Git/GitHub · QA Testing Tools</li>
              <li><strong className="text-slate-900">Administrative & Productivity:</strong> Microsoft Office Tools (Excel, Word, PowerPoint) · Google Docs · Google Workspace · Gmail</li>
              <li><strong className="text-slate-900">Project & Workflow Management:</strong> Trello · Asana · ClickUp · Notion · Slack</li>
              <li><strong className="text-slate-900">E-Commerce & Online Selling:</strong> Amazon Seller Central · eBay Seller Hub · Shopify Admin · Amazon Seller App · eBay Seller Tools</li>
              <li><strong className="text-slate-900">Social Media & Content Creation:</strong> Canva · CapCut · Adobe Photoshop · Meta Business Suite · Facebook · Instagram · TikTok</li>
              <li><strong className="text-slate-900">Communication & Collaboration:</strong> Zoom · Google Meet · Microsoft Teams · Loom · Discord</li>
            </ul>
          </div>

          {/* Professional Experience */}
          <div className="space-y-4">
            <h2 className="text-xs font-black uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-0.5">
              Professional Experience
            </h2>

            {/* TESDA Bulacan */}
            <div className="space-y-1.5">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <span className="font-bold text-slate-900 text-xs sm:text-sm">
                  Software Developer, QA & Administrative Support Assistant — <span className="text-indigo-700 font-semibold">TESDA Bulacan</span>
                </span>
                <span className="text-xs font-mono font-bold text-slate-600">
                  2026
                </span>
              </div>
              <ul className="list-disc list-inside text-xs text-slate-700 space-y-1 pl-1">
                <li>Developed and tested the provincial scholarship billing management system while assisting administrative staff with daily tasks.</li>
                <li>Built and updated frontend web application modules and forms for scholarship billing management.</li>
                <li>Conducted systematic QA testing, identifying and logging bugs to ensure zero calculation and validation errors.</li>
                <li>Maintained relational database records and verified billing data accuracy and consistency.</li>
                <li>Created comprehensive user guides, reports, and system documentation for staff and users.</li>
                <li>Provided administrative and digital support for day-to-day office operations, data entry, and record management.</li>
                <li>Assisted staff with basic computer, software, and technical concerns.</li>
              </ul>
            </div>

            {/* Choi-Co-Lates */}
            <div className="space-y-1.5">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <span className="font-bold text-slate-900 text-xs sm:text-sm">
                  Operations Assistant — <span className="text-indigo-700 font-semibold">Choi-Co-Lates</span>
                </span>
                <span className="text-xs font-mono font-bold text-slate-600">
                  2023 – 2025
                </span>
              </div>
              <ul className="list-disc list-inside text-xs text-slate-700 space-y-1 pl-1">
                <li>Created and edited social media content, promotional images, and short-form videos for product marketing.</li>
                <li>Assisted with social media marketing and product promotions.</li>
                <li>Created and maintained product listings, including product names, descriptions, pricing, and other relevant information.</li>
                <li>Performed data entry to keep product and business information accurate and updated.</li>
                <li>Monitored stock levels and inventory records to keep product availability updated.</li>
                <li>Supported daily administrative and business operations as needed.</li>
              </ul>
            </div>
          </div>

          {/* Project Experience */}
          <div className="space-y-4">
            <h2 className="text-xs font-black uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-0.5">
              Project Experience
            </h2>

            {/* Project 1 */}
            <div className="space-y-1.5">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <span className="font-bold text-slate-900 text-xs">
                  TESDA Digital Scholarship Billing Management System (DSBMS)
                </span>
                <span className="text-xs font-mono font-bold text-slate-600">
                  2025 – 2026
                </span>
              </div>
              <ul className="list-disc list-inside text-xs text-slate-700 space-y-1 pl-1">
                <li>Developed core web application forms and automated calculation modules for scholarship disbursements.</li>
                <li>Conducted end-to-end QA system testing and defect documentation to identify areas for improvement.</li>
                <li>Managed and validated billing, attendance, and scholarship-related data for accurate digital records.</li>
                <li>Created user guides, reports, and system documentation for staff and users.</li>
              </ul>
            </div>

            {/* Project 2 */}
            <div className="space-y-1.5">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <span className="font-bold text-slate-900 text-xs">
                  E-Commerce & Digital Content Project — PC Component Sales Platform
                </span>
                <span className="text-xs font-mono font-bold text-slate-600">
                  2024 – 2025
                </span>
              </div>
              <ul className="list-disc list-inside text-xs text-slate-700 space-y-1 pl-1">
                <li>Conducted online research and organized product information for an e-commerce platform.</li>
                <li>Managed project files, requirements, research materials, and digital documentation.</li>
                <li>Assisted with content organization and UI/UX planning.</li>
                <li>Performed quality checks to ensure accurate information and reliable system features.</li>
              </ul>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
