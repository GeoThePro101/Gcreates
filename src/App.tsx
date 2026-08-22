import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { CertificationsSection } from './components/CertificationsSection';
import { SkillsMatrix } from './components/SkillsMatrix';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { ProjectShowcase } from './components/ProjectShowcase';
import { ServicesSection } from './components/ServicesSection';
import { WhyWorkWithMeSection } from './components/WhyWorkWithMeSection';
import { WorkflowSection } from './components/WorkflowSection';
import { ResumeCtaSection } from './components/ResumeCtaSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { InteractiveResumeModal } from './components/InteractiveResumeModal';

export default function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-indigo-600 selection:text-white font-sans antialiased">
      {/* 1. Sticky Navigation */}
      <Navbar onOpenResume={() => setIsResumeOpen(true)} />

      {/* Main Content Sections */}
      <main id="main-content" className="pt-16 sm:pt-20">
        {/* 2. Hero Section */}
        <Hero onOpenResume={() => setIsResumeOpen(true)} />

        {/* 3. About Me */}
        <AboutSection />

        {/* 4. Skills Section (Categorized, NO percentages) */}
        <SkillsMatrix />

        {/* 5. Experience Timeline (TESDA Bulacan Provincial Office) */}
        <ExperienceTimeline />

        {/* 6. Featured Projects (Problem → Solution → My Role → Technologies → Outcome) */}
        <ProjectShowcase />

        {/* 7. Certifications & Credentials */}
        <CertificationsSection />

        {/* 8. VA / Professional Services ("How I Can Help") */}
        <ServicesSection />

        {/* 9. Why Work With Me? */}
        <WhyWorkWithMeSection />

        {/* 10. Workflow (5-Step Horizontal Process) */}
        <WorkflowSection />

        {/* 11. Resume CTA Section ("Interested in working with me?") */}
        <ResumeCtaSection onOpenResume={() => setIsResumeOpen(true)} />

        {/* 12. Contact Section & Direct Channels */}
        <ContactSection />
      </main>

      {/* 12. Professional Rich Footer */}
      <Footer onOpenResume={() => setIsResumeOpen(true)} />

      {/* Interactive Printable / ATS Resume Modal */}
      <InteractiveResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
    </div>
  );
}
