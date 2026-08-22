import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import { 
  Mail, 
  MapPin, 
  Send, 
  Linkedin, 
  Github, 
  Facebook,
  Instagram,
  Briefcase,
  Globe,
  ExternalLink,
  Copy, 
  Check, 
  Sparkles, 
  MessageSquare, 
  Phone, 
  Clock,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import { profileData } from '../data/portfolioData';

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_9pd98wj';
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_16vq0ao';
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'kWMq2RRp6diKo4iZH';

export const ContactSection: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profileData.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError('');

    try {
      const serviceId = EMAILJS_SERVICE_ID;
      const templateId = EMAILJS_TEMPLATE_ID;
      const publicKey = EMAILJS_PUBLIC_KEY;

      if (!serviceId || !templateId || !publicKey) {
        throw new Error('MISSING_EMAILJS_CONFIG');
      }

      await emailjs.send(
        serviceId,
        templateId,
        {
          to_email: profileData.email,
          from_name: formData.name,
          reply_to: formData.email,
          subject: formData.subject,
          name: formData.name,
          email: formData.email,
          title: formData.subject,
          time: new Date().toLocaleString(),
          message: formData.message,
        },
        publicKey
      );

      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
      });
    } catch (error) {
      setIsSubmitting(false);

      if (error instanceof Error && error.message === 'MISSING_EMAILJS_CONFIG') {
        setSubmitError('Contact form is not configured for this deployment yet. Add VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY in Vercel Environment Variables and redeploy.');
        return;
      }

      const deliveryError =
        typeof error === 'object' &&
        error !== null &&
        'text' in error &&
        typeof (error as { text?: unknown }).text === 'string'
          ? (error as { text: string }).text
          : '';

      if (deliveryError) {
        setSubmitError(`Unable to send message: ${deliveryError}`);
        return;
      }

      setSubmitError('Unable to send message right now. Verify EmailJS template fields, allowed domains, and your Vercel environment variables.');
    }
  };

  return (
    <section id="contact" className="relative py-16 sm:py-20 md:py-24 bg-gradient-to-b from-[#F3E8FF] via-[#FAF5FF] to-[#EDE9FE] border-y border-purple-200/80 overflow-hidden">
      
      {/* 1. LAYER: Subtle Modern Decorative Abstract Lines & Connected Dots */}
      <svg 
        className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden opacity-30" 
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        viewBox="0 0 1440 900"
        fill="none"
        aria-hidden="true"
      >
        {/* Abstract Perimeter Curved Lines */}
        <path d="M-60,70 C280,20 640,110 1000,50 C1240,10 1400,80 1520,50" stroke="#8b5cf6" strokeWidth="1.5" />
        <path d="M-40,800 C340,850 740,760 1100,820 C1320,860 1460,780 1540,830" stroke="#3b82f6" strokeWidth="1.25" strokeDasharray="6 6" />
        <path d="M-80,860 C380,820 800,880 1180,840 C1380,810 1480,870 1540,850" stroke="#6366f1" strokeWidth="1.5" />

        {/* Top-Left Communication Signal Constellation */}
        <g stroke="#3b82f6" strokeWidth="1.25" opacity="0.85">
          <line x1="90" y1="50" x2="190" y2="80" />
          <line x1="190" y1="80" x2="270" y2="40" />
        </g>
        <circle cx="90" cy="50" r="3" fill="#3b82f6" />
        <circle cx="190" cy="80" r="3.5" fill="#8b5cf6" />
        <circle cx="190" cy="80" r="8" stroke="#8b5cf6" strokeWidth="1" opacity="0.4" />
        <circle cx="270" cy="40" r="3" fill="#6366f1" />

        {/* Bottom-Right Connected Node Constellation */}
        <g stroke="#8b5cf6" strokeWidth="1.25" opacity="0.85">
          <line x1="1240" y1="740" x2="1340" y2="690" />
          <line x1="1340" y1="690" x2="1420" y2="770" />
          <line x1="1340" y1="690" x2="1300" y2="830" />
        </g>
        <circle cx="1240" cy="740" r="3" fill="#6366f1" />
        <circle cx="1340" cy="690" r="3.5" fill="#8b5cf6" />
        <circle cx="1340" cy="690" r="8" stroke="#8b5cf6" strokeWidth="1" opacity="0.4" />
        <circle cx="1420" cy="770" r="3" fill="#3b82f6" />
        <circle cx="1300" cy="830" r="2.5" fill="#a855f7" />

        {/* Corner Abstract Arcs */}
        <path d="M0,270 A100,100 0 0,1 100,170" stroke="#8b5cf6" strokeWidth="1.25" strokeDasharray="4 6" />
        <path d="M1340,360 A110,110 0 0,1 1440,470" stroke="#3b82f6" strokeWidth="1.25" />
      </svg>

      {/* 2. LAYER: Cyber Micro-Grid Texture */}
      <div 
        className="absolute inset-0 pointer-events-none z-0 bg-[linear-gradient(to_right,#e9d5ff_1px,transparent_1px),linear-gradient(to_bottom,#e9d5ff_1px,transparent_1px)] bg-[size:36px_36px] opacity-45" 
        aria-hidden="true" 
      />

      {/* 3. LAYER: Ultra Violet & Pink Aurora Glows */}
      <div className="absolute top-1/4 -left-10 w-[500px] h-[500px] bg-gradient-to-tr from-purple-300/40 via-pink-400/35 to-indigo-300/35 rounded-full blur-3xl z-0 pointer-events-none" />
      <div className="absolute bottom-1/4 -right-10 w-[500px] h-[500px] bg-gradient-to-bl from-indigo-300/40 via-purple-400/35 to-pink-300/35 rounded-full blur-3xl z-0 pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="max-w-3xl space-y-2">
          <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-white border-2 border-slate-200 text-sm font-black text-slate-700 mb-1 shadow-sm hover:scale-105 transition-transform">
            <div className="w-7 h-7 rounded-xl bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center shrink-0 shadow-md shadow-purple-500/30">
              <Mail className="w-4 h-4 text-white stroke-[2.5]" />
            </div>
            <span>Contact & Opportunities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent tracking-tight leading-tight">
            Get In Touch
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-slate-600 font-medium leading-relaxed">
            Have an open technical position, need support with software testing/data workflows, or have project questions? Reach out directly anytime.
          </p>
        </div>

        {/* 2-Column Contact Layout with Equal Stretched Heights */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-stretch">
          
          {/* Left Column: Direct Contact Channels (Span 5) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-3 sm:gap-4">
            
            {/* Email Card with Copy button & Big Hover Zoom */}
            <div className="bg-white p-4 sm:p-6 rounded-2xl border-2 border-purple-200/90 hover:border-indigo-500 shadow-xl shadow-purple-950/5 hover:shadow-2xl hover:shadow-indigo-500/25 hover:scale-[1.03] hover:-translate-y-1.5 hover:ring-4 hover:ring-indigo-500/20 transition-all duration-300 ease-out space-y-3 group cursor-default">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 group-hover:scale-[1.03] group-hover:translate-x-1.5 transition-transform duration-300 origin-left">
                  <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white flex items-center justify-center shrink-0 shadow-lg shadow-indigo-500/25 group-hover:scale-130 group-hover:rotate-12 transition-all duration-300">
                    <Mail className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-black uppercase tracking-wider text-slate-700 group-hover:text-indigo-600 transition-colors">
                    Primary Email
                  </span>
                </div>

                <button
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-purple-50 hover:bg-purple-100 border border-purple-200 text-xs font-black text-purple-950 transition-all cursor-pointer min-h-[36px] hover:scale-110 shadow-xs"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-600 stroke-[3]" />
                      <span className="text-emerald-700">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-purple-600" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={`mailto:${profileData.email}`}
                className="text-base sm:text-lg font-black text-slate-950 group-hover:text-indigo-600 transition-colors block break-all pt-1"
              >
                {profileData.email}
              </a>
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-600 font-medium">
                <Clock className="w-4 h-4 text-purple-600 shrink-0" />
                <span>Responses typically sent within 24 hours</span>
              </div>
            </div>

            {/* Professional Networks & Direct Channels with Hover Zoom */}
            <div className="bg-white p-4 sm:p-6 rounded-2xl border-2 border-purple-200/90 hover:border-indigo-500 hover:shadow-2xl hover:shadow-indigo-500/25 hover:scale-[1.02] hover:-translate-y-1.5 hover:ring-4 hover:ring-indigo-500/20 transition-all duration-300 ease-out shadow-xl shadow-purple-950/5 space-y-4 cursor-default group flex-1 flex flex-col justify-center">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase tracking-wider text-slate-700 group-hover:text-indigo-600 transition-colors">
                  Profiles & Work Platforms
                </span>
                <span className="text-[11px] font-bold text-slate-500">
                  Connect & Hire
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm">
                {/* LinkedIn */}
                <a
                  href={profileData.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-blue-50/90 hover:bg-blue-600 hover:text-white border-2 border-blue-200 hover:border-blue-600 hover:shadow-lg hover:scale-[1.04] hover:-translate-y-0.5 text-slate-900 font-bold transition-all duration-300 group/link min-h-[48px]"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-blue-600 text-white group-hover/link:bg-white group-hover/link:text-blue-600 flex items-center justify-center shadow-xs shrink-0 transition-colors">
                      <Linkedin className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-black text-xs text-slate-950 group-hover/link:text-white transition-colors">LinkedIn</div>
                      <div className="text-[10px] text-slate-500 group-hover/link:text-blue-100 font-medium">Professional Network</div>
                    </div>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-blue-500 group-hover/link:text-white transition-colors shrink-0" />
                </a>

                {/* GitHub */}
                <a
                  href={profileData.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-100/90 hover:bg-slate-950 hover:text-white border-2 border-slate-300 hover:border-slate-950 hover:shadow-lg hover:scale-[1.04] hover:-translate-y-0.5 text-slate-900 font-bold transition-all duration-300 group/link min-h-[48px]"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-slate-950 text-white group-hover/link:bg-white group-hover/link:text-slate-950 flex items-center justify-center shadow-xs shrink-0 transition-colors">
                      <Github className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-black text-xs text-slate-950 group-hover/link:text-white transition-colors">GitHub</div>
                      <div className="text-[10px] text-slate-500 group-hover/link:text-slate-200 font-medium">Code & Projects</div>
                    </div>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover/link:text-white transition-colors shrink-0" />
                </a>

                {/* Upwork */}
                <a
                  href={profileData.upwork || 'https://www.upwork.com/freelancers/~geofferson-co'}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-emerald-50/90 hover:bg-emerald-600 hover:text-white border-2 border-emerald-200 hover:border-emerald-600 hover:shadow-lg hover:scale-[1.04] hover:-translate-y-0.5 text-slate-900 font-bold transition-all duration-300 group/link min-h-[48px]"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white group-hover/link:bg-white group-hover/link:text-emerald-700 flex items-center justify-center shadow-xs shrink-0 transition-colors font-black text-xs">
                      Up
                    </div>
                    <div>
                      <div className="font-black text-xs text-slate-950 group-hover/link:text-white transition-colors">Upwork</div>
                      <div className="text-[10px] text-slate-500 group-hover/link:text-emerald-100 font-medium">Freelance Contracts</div>
                    </div>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-emerald-600 group-hover/link:text-white transition-colors shrink-0" />
                </a>

                {/* OnlineJobs.ph */}
                <a
                  href={profileData.onlinejobs || 'https://www.onlinejobs.ph/jobseekers/info/geofferson-co'}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-cyan-50/90 hover:bg-cyan-700 hover:text-white border-2 border-cyan-200 hover:border-cyan-700 hover:shadow-lg hover:scale-[1.04] hover:-translate-y-0.5 text-slate-900 font-bold transition-all duration-300 group/link min-h-[48px]"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-cyan-700 text-white group-hover/link:bg-white group-hover/link:text-cyan-700 flex items-center justify-center shadow-xs shrink-0 transition-colors">
                      <Briefcase className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-black text-xs text-slate-950 group-hover/link:text-white transition-colors">OnlineJobs.ph</div>
                      <div className="text-[10px] text-slate-500 group-hover/link:text-cyan-100 font-medium">VA Profile & Ratings</div>
                    </div>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-cyan-600 group-hover/link:text-white transition-colors shrink-0" />
                </a>

                {/* Facebook */}
                <a
                  href={profileData.facebook || 'https://facebook.com/geofferson.co'}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-indigo-50/90 hover:bg-blue-600 hover:text-white border-2 border-indigo-200 hover:border-blue-600 hover:shadow-lg hover:scale-[1.04] hover:-translate-y-0.5 text-slate-900 font-bold transition-all duration-300 group/link min-h-[48px]"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-blue-600 text-white group-hover/link:bg-white group-hover/link:text-blue-600 flex items-center justify-center shadow-xs shrink-0 transition-colors">
                      <Facebook className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-black text-xs text-slate-950 group-hover/link:text-white transition-colors">Facebook</div>
                      <div className="text-[10px] text-slate-500 group-hover/link:text-blue-100 font-medium">Direct Messenger</div>
                    </div>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-indigo-500 group-hover/link:text-white transition-colors shrink-0" />
                </a>

                {/* Instagram */}
                <a
                  href={profileData.instagram || 'https://instagram.com/geofferson.co'}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-pink-50/90 hover:bg-gradient-to-tr hover:from-amber-600 hover:via-rose-600 hover:to-purple-600 hover:text-white border-2 border-pink-200 hover:border-pink-500 hover:shadow-lg hover:scale-[1.04] hover:-translate-y-0.5 text-slate-900 font-bold transition-all duration-300 group/link min-h-[48px]"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 text-white group-hover/link:bg-white group-hover/link:text-rose-600 flex items-center justify-center shadow-xs shrink-0 transition-colors">
                      <Instagram className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-black text-xs text-slate-950 group-hover/link:text-white transition-colors">Instagram</div>
                      <div className="text-[10px] text-slate-500 group-hover/link:text-pink-100 font-medium">Social & Direct</div>
                    </div>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-pink-500 group-hover/link:text-white transition-colors shrink-0" />
                </a>
              </div>
            </div>

            {/* Location & Availability Card with Hover Zoom */}
            <div className="bg-white p-3.5 sm:p-5 rounded-2xl border-2 border-emerald-300 hover:border-emerald-500 hover:scale-[1.03] hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-emerald-500/25 hover:ring-4 hover:ring-emerald-500/20 shadow-xl shadow-emerald-950/5 space-y-1.5 text-xs sm:text-sm transition-all duration-300 cursor-default group">
              <div className="flex items-center gap-2 font-black text-emerald-950 text-sm group-hover:scale-105 transition-transform origin-left">
                <div className="w-7 h-7 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 group-hover:scale-125 group-hover:bg-emerald-600 group-hover:text-white transition-all duration-300">
                  <MapPin className="w-4 h-4" />
                </div>
                <span>{profileData.location}</span>
              </div>
              <p className="text-slate-700 leading-relaxed font-medium">
                Open to Full-time, Part-time, Contract, and Freelance remote/hybrid opportunities.
              </p>
            </div>

          </div>

          {/* Right Column: Interactive Form Container matching Left Cards Height */}
          <div className="lg:col-span-7 bg-white p-5 sm:p-7 md:p-8 rounded-2xl border-2 border-purple-200/90 hover:border-indigo-500 shadow-2xl shadow-purple-950/5 hover:shadow-indigo-500/20 hover:scale-[1.01] transition-all duration-300 ease-out flex flex-col justify-between h-full">
            
            {isSubmitted ? (
              <div className="py-12 my-auto text-center space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-md animate-bounce">
                  <Check className="w-8 h-8 stroke-[3]" />
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-slate-950">
                  Message Sent Successfully!
                </h3>
                <p className="text-sm sm:text-base text-slate-700 max-w-md mx-auto font-medium">
                  Thank you for reaching out. I have received your message and will reply to <strong className="text-slate-950">{formData.email || 'your email'}</strong> promptly.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="px-6 py-3 rounded-2xl text-xs sm:text-sm font-black bg-purple-100 hover:bg-purple-200 border-2 border-purple-300 text-purple-950 cursor-pointer min-h-[44px] hover:scale-105 transition-all shadow-xs"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex-1 flex flex-col justify-between gap-5">
                <div className="space-y-4 sm:space-y-4.5">
                  <div className="space-y-1">
                    <h3 className="text-xl sm:text-2xl font-black text-slate-950">
                      Send a Direct Message
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 font-medium">
                      Fill out the form below and I will get back to you promptly.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div className="space-y-1.5">
                      <label className="text-xs sm:text-sm font-black text-slate-900">
                        Your Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Alex Morgan"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 hover:border-indigo-300 focus:border-indigo-600 focus:bg-white rounded-2xl text-xs sm:text-sm text-slate-950 font-bold placeholder-slate-400 focus:outline-none transition-all min-h-[48px]"
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5">
                      <label className="text-xs sm:text-sm font-black text-slate-900">
                        Your Email Address
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="e.g. alex@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 hover:border-indigo-300 focus:border-indigo-600 focus:bg-white rounded-2xl text-xs sm:text-sm text-slate-950 font-bold placeholder-slate-400 focus:outline-none transition-all min-h-[48px]"
                      />
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="space-y-1.5">
                    <label className="text-xs sm:text-sm font-black text-slate-900">
                      Subject
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Website project inquiry"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 hover:border-indigo-300 focus:border-indigo-600 focus:bg-white rounded-2xl text-xs sm:text-sm text-slate-950 font-bold placeholder-slate-400 focus:outline-none transition-all min-h-[48px]"
                    />
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5 flex-1 flex flex-col">
                    <label className="text-xs sm:text-sm font-black text-slate-900">
                      Message
                    </label>
                    <textarea
                      required
                      rows={5}
                      placeholder="Describe your role requirements, tasks, or inquiry..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full flex-1 px-4 py-3.5 bg-slate-50 border-2 border-slate-200 hover:border-indigo-300 focus:border-indigo-600 focus:bg-white rounded-2xl text-xs sm:text-sm text-slate-950 font-bold placeholder-slate-400 focus:outline-none transition-all resize-none min-h-[140px]"
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 px-6 rounded-2xl text-sm font-black text-white bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 border-2 border-indigo-700 shadow-xl shadow-indigo-600/30 hover:shadow-2xl hover:shadow-indigo-600/50 hover:scale-105 hover:translate-y-[-2px] transition-all duration-300 flex items-center justify-center gap-2.5 cursor-pointer min-h-[52px] group mt-2"
                >
                  {isSubmitting ? (
                    <span>Sending message...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4 stroke-[3] group-hover:translate-x-1 transition-transform" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
                {submitError && (
                  <p role="alert" className="text-center text-xs font-bold text-rose-600">
                    {submitError}
                  </p>
                )}
              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
