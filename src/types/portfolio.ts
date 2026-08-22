export type RoleViewMode = 'all' | 'it' | 'va';

export interface ProfileData {
  name: string;
  tagline: string;
  supportingStatement: string;
  primaryRole: string;
  location: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  facebook?: string;
  instagram?: string;
  onlinejobs?: string;
  upwork?: string;
  portfolioUrl: string;
  heroDescription: string;
  aboutIntro: string;
  aboutEducation: string;
  avatarUrl?: string;
  workspaceImageUrl?: string;
  educationDetails: {
    degree: string;
    institution: string;
    period: string;
    highlights: string[];
  };
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  icon: string;
  colorTheme: {
    bg: string;
    text: string;
    border: string;
    badgeBg: string;
    badgeText: string;
    iconBg: string;
    glow: string;
  };
  skills: SkillItem[];
}

export interface SkillItem {
  name: string;
  description: string;
  badge?: string;
  tools?: string[];
  iconName?: string;
}

export interface ProjectCaseStudy {
  id: string;
  title: string;
  category: 'it' | 'va' | 'hybrid';
  categoryLabel: string;
  shortDescription: string;
  problem: string;
  solution: string;
  myRole: string;
  technologies: string[];
  features: string[];
  outcome: string;
  highlights: string[];
  imageUrl?: string;
  liveDemoUrl?: string;
  accentColor?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  category: 'it' | 'va' | 'hybrid';
  icon: string;
  description: string;
  deliverables: string[];
  color: {
    bg: string;
    text: string;
    border: string;
    iconBg: string;
  };
}

export interface WhyWorkWithMeItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: {
    bg: string;
    text: string;
    border: string;
  };
}

export interface WorkflowStep {
  step: string;
  title: string;
  description: string;
  subPoints: string[];
  color: {
    badgeBg: string;
    badgeText: string;
    borderColor: string;
  };
}

export interface ExperienceItem {
  id: string;
  company: string;
  department: string;
  role: string;
  type: string;
  location: string;
  period: string;
  summary: string;
  technicalTasks: string[];
  administrativeTasks: string[];
  technologies: string[];
  outcomes: string[];
}

export interface Certification {
  name: string;
  issuer: string;
  year: string;
  icon?: string;
  imageUrl?: string;
  pdfUrl?: string;
  description?: string;
  featured?: boolean;
}
