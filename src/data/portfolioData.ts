import { 
  ProfileData, 
  SkillCategory, 
  ProjectCaseStudy, 
  ServiceItem, 
  WhyWorkWithMeItem, 
  WorkflowStep, 
  ExperienceItem,
  Certification 
} from '../types/portfolio';
import aiDataAnalysisPdf from '../assets/MY IT CERTIFICATIONS/MY IT CERTIFICATIONS/AI in Data Analysis.pdf';
import aiAbTestingPdf from '../assets/MY IT CERTIFICATIONS/MY IT CERTIFICATIONS/AI-Powered A_B Testing.pdf';
import computerHardwarePdf from '../assets/MY IT CERTIFICATIONS/MY IT CERTIFICATIONS/Computer Hardware Basics.pdf';
import dataAnalyticsPdf from '../assets/MY IT CERTIFICATIONS/MY IT CERTIFICATIONS/Data Analytics Essential.pdf';
import excelPdf from '../assets/MY IT CERTIFICATIONS/MY IT CERTIFICATIONS/Introduction to MS Excel.pdf';
import cybersecurityPdf from '../assets/MY IT CERTIFICATIONS/MY IT CERTIFICATIONS/Introduction to Cybersecurity Cert.pdf';
import dataAnalyticsIntroPdf from '../assets/MY IT CERTIFICATIONS/MY IT CERTIFICATIONS/Introduction to Data Analytics.pdf';
import hardwareUpgradePdf from '../assets/MY IT CERTIFICATIONS/MY IT CERTIFICATIONS/Hardware and Upgrade Support certificate.pdf';
import customerSupportPdf from '../assets/MY IT CERTIFICATIONS/MY IT CERTIFICATIONS/IT Customer Support Cert.pdf';
import powerBiPdf from '../assets/MY IT CERTIFICATIONS/MY IT CERTIFICATIONS/Power BI for Beginners.pdf';
import promptEngineeringPdf from '../assets/MY IT CERTIFICATIONS/MY IT CERTIFICATIONS/prompt engineering.pdf';
import pythonPdf from '../assets/MY IT CERTIFICATIONS/MY IT CERTIFICATIONS/Python Core.pdf';
import salesforcePdf from '../assets/MY IT CERTIFICATIONS/MY IT CERTIFICATIONS/Salesforce.pdf';
import securityConnectivityPdf from '../assets/MY IT CERTIFICATIONS/MY IT CERTIFICATIONS/Security and Connectivity Support.pdf';
import sqlIntermediatePdf from '../assets/MY IT CERTIFICATIONS/MY IT CERTIFICATIONS/SQL Intermediate.pdf';
import sqlIntroductionPdf from '../assets/MY IT CERTIFICATIONS/MY IT CERTIFICATIONS/SQL Introduction.pdf';
import visualizeDataPdf from '../assets/MY IT CERTIFICATIONS/MY IT CERTIFICATIONS/Visualize Your Data.pdf';
import goTeamAiPdf from '../assets/MY IT CERTIFICATIONS/MY IT CERTIFICATIONS/GoTean AI.pdf';
import pcShopProjectImage from '../assets/projects/ecommerce pc shop.png';
import ayudaShProjectImage from '../assets/projects/ayudash.png';
import dsbmsProjectImage from '../assets/projects/dsbms .png';
import sonoraProjectImage from '../assets/projects/sonora.png';
import healthPlusProjectImage from '../assets/projects/health plus.png';
import tixifyProjectImage from '../assets/projects/tixify.png';
import facebookCloneProjectImage from '../assets/projects/facebook clone.png';
import skyFlierProjectImage from '../assets/projects/skyflier.png';
import profilePortraitImage from '../assets/images/profile_portrait_1787113979951.jpg';
import techWorkspaceImage from '../assets/images/tech_workspace_1787114050979.jpg';
import attendanceMockupImage from '../assets/images/attendance_mockup_1787114033915.jpg';
import tesdaBillingMockupImage from '../assets/images/tesda_billing_mockup_1787113995563.jpg';

// Profile Data from Exact Resume
export const profileData: ProfileData = {
  name: 'Geofferson B. Co',
  tagline: 'Software Developer, QA Tester & General Virtual Assistant with an IT Background',
  supportingStatement: 'Developing and testing web applications while providing dependable administrative, e-commerce, and digital operations support.',
  primaryRole: 'Software Developer, QA & Virtual Assistant (IT Background)',
  location: 'Bulacan, Philippines',
  email: 'cogeofferson151@gmail.com',
  phone: '09473478552',
  linkedin: 'https://www.linkedin.com/in/geofferson-co-436381296/',
  github: 'https://github.com/GeoThePro101',
  facebook: 'https://www.facebook.com/George.Co.1020',
  instagram: 'https://www.instagram.com/gffrsn.co/?hl=en',
  onlinejobs: 'https://v2.onlinejobs.ph/jobseekers/info/5284584',
  upwork: 'https://www.upwork.com/freelancers/~geofferson-co',
  portfolioUrl: 'https://geoco-porfolio.vercel.app',
  avatarUrl: profilePortraitImage,
  workspaceImageUrl: techWorkspaceImage,
  heroDescription: "I'm an IT graduate with hands-on experience in software development, QA testing, administrative support, and data management. I combine technical skills with strong organization, attention to detail, and problem-solving to build solutions and support business operations effectively.",
  aboutIntro: 'IT professional with practical experience in software development, QA testing, technical support, UI/UX design, graphic design, and administrative operations. Experienced in developing and testing web-based systems, troubleshooting technical issues, organizing data and documentation, and supporting day-to-day business workflows. Proficient in AI-assisted tools for improving productivity, streamlining tasks, and supporting development and creative workflows. A versatile and detail-oriented professional who combines technical, creative, and administrative skills to deliver efficient, user-focused solutions and reliable business support.',
  aboutEducation: 'Bachelor of Science in Information Technology',
  educationDetails: {
    degree: 'Bachelor of Science in Information Technology',
    institution: 'Polytechnic University of the Philippines',
    period: '2022 - 2026 · Bulacan, Philippines',
    highlights: [
      'Comprehensive coursework in Systems Development, Web Technologies, Database Management, and QA Testing',
      'Software Developer, QA & Administrative Support Assistant at TESDA Bulacan',
      'Operations, e-commerce listings, and content creation at Choi-Co-Lates'
    ]
  }
};

// Credibility Badges (Hero) - 8 Core Capability Areas
export const credibilityBadges = [
  { label: 'Software Development', icon: 'Code2', color: 'indigo' },
  { label: 'QA & System Testing', icon: 'CheckCircle2', color: 'emerald' },
  { label: 'Video & Media Editing', icon: 'Video', color: 'purple' },
  { label: 'Graphic Design & Canva', icon: 'Palette', color: 'pink' },
  { label: 'Admin & Office Support', icon: 'Briefcase', color: 'amber' },
  { label: 'Data Entry & Spreadsheets', icon: 'Database', color: 'blue' },
  { label: 'E-Commerce Store Support', icon: 'ShoppingBag', color: 'rose' },
  { label: 'Workflow & Cloud Tools', icon: 'Sparkles', color: 'cyan' }
];

// About Me Quick Highlights
export const aboutQuickFacts = [
  {
    title: 'Software Developer, QA & Admin Support (TESDA 2026)',
    description: 'Developed and tested the provincial web management platform while assisting administrative staff with daily reports, records filing, and technical concerns.',
    icon: 'Code2',
    color: 'from-indigo-500/20 to-blue-500/20 text-indigo-700 border-indigo-200'
  },
  {
    title: 'Full-Cycle QA & System Testing',
    description: 'Executed functional test cases, identified and documented edge-case bugs, verified billing data consistency, and created user guides for staff.',
    icon: 'ShieldCheck',
    color: 'from-emerald-500/20 to-teal-500/20 text-emerald-700 border-emerald-200'
  },
  {
    title: 'Administrative & Digital Operations',
    description: 'Provided day-to-day office support, document preparation in MS Office/Google Workspace, data entry, calendar tracking, and records management.',
    icon: 'FileText',
    color: 'from-amber-500/20 to-orange-500/20 text-amber-700 border-amber-200'
  },
  {
    title: 'Choi-Co-Lates Operations (2023 - 2025)',
    description: 'Managed social media content & marketing, created product listings, monitored inventory levels, and performed business data entry.',
    icon: 'Database',
    color: 'from-purple-500/20 to-pink-500/20 text-purple-700 border-purple-200'
  },
  {
    title: 'E-Commerce Store & Platform Support',
    description: 'Experienced in product research, listing optimization, store management, and order processing across Amazon, eBay, and Shopify.',
    icon: 'GraduationCap',
    color: 'from-sky-500/20 to-cyan-500/20 text-sky-700 border-sky-200'
  },
  {
    title: 'AI-Powered Productivity & Workflow Efficiency',
    description: 'Uses AI-assisted tools to speed up research, organize information, draft content, automate repetitive tasks, and support faster, more accurate project delivery.',
    icon: 'Sparkles',
    color: 'from-fuchsia-500/20 to-purple-500/20 text-fuchsia-700 border-fuchsia-200'
  },
  {
    title: 'Graphic Artist & Visual Content Creator',
    description: 'Creates polished graphics, branded layouts, promotional materials, and digital content using Canva, Photoshop, and other creative tools.',
    icon: 'Palette',
    color: 'from-rose-500/20 to-orange-500/20 text-rose-700 border-rose-200'
  }
];

// Categorized Skills from Resume (9 per core category)
export const skillCategories: SkillCategory[] = [
  {
    id: 'dev-qa',
    title: '1. Software Development & QA Testing',
    description: 'Web development, database management, test case execution, bug tracking, and system validation.',
    icon: 'Code2',
    colorTheme: {
      bg: 'bg-indigo-50/70',
      text: 'text-indigo-900',
      border: 'border-indigo-200',
      badgeBg: 'bg-indigo-100',
      badgeText: 'text-indigo-800',
      iconBg: 'bg-indigo-600 text-white',
      glow: 'shadow-indigo-500/10'
    },
    skills: [
      { name: 'Web Application Development', description: 'Building responsive user interfaces, forms, data tables, and application logic.' },
      { name: 'HTML5, CSS3 & JavaScript', description: 'Semantic markup, interactive frontend logic, DOM manipulation, and responsive design.' },
      { name: 'React & Frontend Frameworks', description: 'Component architecture, state management, UI hooks, and clean reusable components.' },
      { name: 'MySQL & Database Management', description: 'Relational database schema design, CRUD queries, data tables, and phpMyAdmin.' },
      { name: 'Functional QA Testing', description: 'Systematic testing of application features against business and audit requirements.' },
      { name: 'Bug Identification & Logging', description: 'Isolating edge cases, writing reproduction steps, and tracking issue resolution.' },
      { name: 'System Testing & Validation', description: 'End-to-end verification ensuring deployed features operate without data discrepancies.' },
      { name: 'User Guides & Documentation', description: 'Creating step-by-step technical manuals, testing logs, and user onboarding guides.' },
      { name: 'Git & Version Control', description: 'Collaborative code repository management, commit tracking, and versioning.' }
    ]
  },
  {
    id: 'ai-tools',
    title: '2. AI Tools & Productivity',
    description: 'AI-assisted research, content creation, problem-solving, and workflow acceleration.',
    icon: 'Sparkles',
    colorTheme: {
      bg: 'bg-fuchsia-50/70',
      text: 'text-fuchsia-900',
      border: 'border-fuchsia-200',
      badgeBg: 'bg-fuchsia-100',
      badgeText: 'text-fuchsia-800',
      iconBg: 'bg-fuchsia-600 text-white',
      glow: 'shadow-fuchsia-500/10'
    },
    skills: [
      { name: 'ChatGPT', description: 'AI-assisted writing, brainstorming, research, coding support, and task planning.' },
      { name: 'Claude', description: 'Long-form analysis, document drafting, code review, and structured problem-solving.' },
      { name: 'DeepSeek', description: 'Technical research, coding assistance, and analytical workflow support.' },
      { name: 'Perplexity', description: 'Web-assisted research, source discovery, and concise information synthesis.' },
      { name: 'Kimi', description: 'Document analysis, research support, and content organization.' },
      { name: 'Qwen', description: 'Multilingual writing, ideation, analysis, and AI-assisted productivity.' },
      { name: 'Blackbox AI', description: 'Code generation, developer assistance, and programming workflow acceleration.' },
      { name: 'Nano Banana', description: 'AI-assisted image creation and visual ideation for digital content.' },
      { name: 'Canva AI', description: 'AI-powered design, image generation, copy support, and social content creation.' }
    ]
  },
  {
    id: 'admin-org',
    title: '3. Administrative & Organizational Skills',
    description: 'Data entry, file organization, calendar management, and day-to-day digital office assistance.',
    icon: 'Briefcase',
    colorTheme: {
      bg: 'bg-amber-50/70',
      text: 'text-amber-900',
      border: 'border-amber-200',
      badgeBg: 'bg-amber-100',
      badgeText: 'text-amber-800',
      iconBg: 'bg-amber-600 text-white',
      glow: 'shadow-amber-500/10'
    },
    skills: [
      { name: 'Data Entry', description: 'Accurate and fast data entry across spreadsheets, CRM software, and administrative portals.' },
      { name: 'Email Management', description: 'Inbox organization, email triage, filtering priority messages, and drafting responses.' },
      { name: 'Calendar & Task Management', description: 'Scheduling appointments, managing calendar invites, and tracking project deadlines.' },
      { name: 'Document Preparation', description: 'Formatting reports, formal correspondence, business letters, and templates.' },
      { name: 'File Organization & Archiving', description: 'Structuring folders in Google Drive, OneDrive, and Dropbox for quick retrieval.' },
      { name: 'Administrative Assistance', description: 'Providing dependable day-to-day administrative support to keep operations running smoothly.' },
      { name: 'Online & Market Research', description: 'Conducting web research, gathering competitor insights, and organizing findings into reports.' },
      { name: 'Microsoft Office Tools', description: 'Proficient in MS Word, Excel (formulas & data tables), and PowerPoint presentation decks.' },
      { name: 'Google Workspace', description: 'Collaborative management in Google Docs, Google Sheets, Google Forms, and Gmail.' }
    ]
  },
  {
    id: 'ecommerce-support',
    title: '4. E-Commerce & Store Support',
    description: 'Product listings, order management, customer support, and online seller hub management.',
    icon: 'Database',
    colorTheme: {
      bg: 'bg-blue-50/70',
      text: 'text-blue-900',
      border: 'border-blue-200',
      badgeBg: 'bg-blue-100',
      badgeText: 'text-blue-800',
      iconBg: 'bg-blue-600 text-white',
      glow: 'shadow-blue-500/10'
    },
    skills: [
      { name: 'Product Research', description: 'Researching winning products, supplier data, pricing benchmarks, and market trends.' },
      { name: 'Product Listings Creation', description: 'Writing descriptions, organizing bullet points, setting pricing, and uploading images.' },
      { name: 'Order Processing', description: 'Managing customer orders, tracking fulfillment statuses, and handling cancellations.' },
      { name: 'Customer Support', description: 'Responding to customer inquiries, handling order status checks, and providing follow-ups.' },
      { name: 'Product & Inventory Management', description: 'Monitoring stock levels, logging inventory updates, and updating product availability.' },
      { name: 'Store Assistance', description: 'Day-to-day maintenance of online storefronts, catalog updates, and listing optimization.' },
      { name: 'Amazon Seller Central & App', description: 'Navigating Amazon inventory, viewing buyer messages, and managing listing attributes.' },
      { name: 'eBay Seller Hub & Tools', description: 'Managing active listings, processing buyer inquiries, and tracking store metrics.' },
      { name: 'Shopify Admin', description: 'Managing Shopify product collections, order tracking, and basic theme content updates.' }
    ]
  },
  {
    id: 'social-media-content',
    title: '5. Social Media & Digital Marketing',
    description: 'Graphics design, short-form video editing, content planning, and social channels management.',
    icon: 'Palette',
    colorTheme: {
      bg: 'bg-purple-50/70',
      text: 'text-purple-900',
      border: 'border-purple-200',
      badgeBg: 'bg-purple-100',
      badgeText: 'text-purple-800',
      iconBg: 'bg-purple-600 text-white',
      glow: 'shadow-purple-500/10'
    },
    skills: [
      { name: 'Canva Design', description: 'Creating eye-catching social media posts, promotional banners, flyers, and announcements.' },
      { name: 'Social Media Graphics', description: 'Designing branded visual assets tailored for Facebook, Instagram, and TikTok feeds.' },
      { name: 'Photo Editing', description: 'Enhancing product images, retouching, cropping, and removing photo backgrounds.' },
      { name: 'Video Editing with CapCut', description: 'Editing short-form video reels, adding captions, transitions, and audio sync.' },
      { name: 'Adobe Photoshop', description: 'Layer adjustments, image sizing, visual asset creation, and brand mockups.' },
      { name: 'Social Media Content Creation', description: 'Drafting captions, promotional copy, hashtags, and product highlight posts.' },
      { name: 'Content Scheduling', description: 'Scheduling and publishing posts across social channels using Meta Business Suite.' },
      { name: 'Meta Business Suite', description: 'Managing Facebook Pages and Instagram accounts, post scheduling, and message inbox.' },
      { name: 'Multi-Platform Management', description: 'Maintaining consistency across Facebook, Instagram, TikTok, and brand channels.' }
    ]
  },
];

// Professional Experience from Resume
export const experienceData: ExperienceItem[] = [
  {
    id: 'tesda-bulacan',
    company: 'TESDA Bulacan',
    department: 'Provincial Operations & Information Systems',
    role: 'Software Developer, QA & Administrative Support Assistant',
    type: 'Professional Experience',
    location: 'Bulacan, Philippines',
    period: '2026 – Present',
    summary: 'Developed and thoroughly tested the TESDA Digital Scholarship Billing Management System (DSBMS) while actively providing daily administrative and digital support to office staff for provincial operations, records filing, and technical concerns.',
    technicalTasks: [
      'Developed and updated frontend web application modules and forms for scholarship billing management.',
      'Conducted systematic QA testing, identifying and logging bugs to ensure zero calculation and validation errors.',
      'Maintained relational database records and verified billing data accuracy and consistency.',
      'Created comprehensive user guides, reports, and system documentation for staff and end-users.',
      'Assisted office staff with basic computer, software, and technical troubleshooting to minimize downtime.'
    ],
    administrativeTasks: [
      'Provided administrative and digital support for day-to-day provincial office operations.',
      'Handled data entry, file organization, document preparation, and record management.',
      'Checked scholarship billing and attendance information for accuracy, completeness, and consistency.',
      'Prepared formal reports, forms, and digital documents using Microsoft Office and Google Workspace.',
      'Coordinated with staff to gather information and complete assigned tasks on time.'
    ],
    technologies: ['Software Development', 'QA & System Testing', 'MySQL', 'JavaScript', 'HTML/CSS', 'MS Office (Excel/Word)', 'Google Workspace', 'Technical Support'],
    outcomes: [
      'Successfully developed and tested the provincial scholarship billing system, eliminating manual calculation errors.',
      'Maintained high-accuracy document preparation, data verification, and administrative task completion on schedule.'
    ]
  },
  {
    id: 'choi-co-lates',
    company: 'Choi-Co-Lates',
    department: 'Operations & Digital Marketing',
    role: 'Operations Assistant',
    type: 'Professional Experience',
    location: 'Bulacan, Philippines',
    period: '2023 – 2025',
    summary: 'Supported daily administrative, e-commerce, and business operations for Choi-Co-Lates. Created promotional graphics and short-form marketing videos, maintained e-commerce product listings, performed ongoing inventory tracking, and managed business records.',
    technicalTasks: [
      'Created and edited social media content, promotional images, and short-form videos for product marketing.',
      'Created and maintained product listings, including product names, descriptions, pricing, and relevant information.',
      'Monitored stock levels and inventory records to keep product availability updated.',
      'Assisted with social media marketing, campaigns, and product promotions.'
    ],
    administrativeTasks: [
      'Performed data entry to keep product and business information accurate and updated.',
      'Supported daily administrative and business operations as needed.',
      'Managed digital files, promotional assets, customer orders, and sales records.',
      'Maintained organized documentation for product pricing, ingredient inventory, and orders.'
    ],
    technologies: ['Canva', 'CapCut', 'Photoshop', 'Meta Business Suite', 'Inventory Management', 'Product Listings', 'MS Excel'],
    outcomes: [
      'Boosted social media engagement through consistent video reels and promotional graphics.',
      'Maintained 100% accurate product listings and organized inventory tracking for all confection lines.'
    ]
  },
  {
    id: 'it-support-lab',
    company: 'Independent Client and Agency Support',
    department: 'IT, Administrative & Creative Operations',
    role: 'IT, Virtual Assistant & Creative Support',
    type: 'Professional Experience',
    location: 'Bulacan, Philippines',
    period: '2026 – Present',
    summary: 'Provided technical, administrative, and creative support for clients, including document management, data entry, digital content editing, graphic design, and video editing. Assisted with computer and software-related concerns while using digital and AI-assisted tools to streamline tasks, organize information, and produce professional content.',
    technicalTasks: [
      'Assisted clients with computer and software-related concerns using practical troubleshooting and digital tools.',
      'Edited digital content, created graphics, and produced video materials for professional use.',
      'Used AI-assisted tools to streamline tasks, organize information, and support creative workflows.'
    ],
    administrativeTasks: [
      'Managed documents and performed accurate data entry to keep client information organized.',
      'Supported day-to-day administrative workflows and prepared professional digital deliverables.'
    ],
    technologies: ['Virtual Assistance', 'Data Entry', 'Document Management', 'Video Editing', 'Graphic Design', 'Canva', 'CapCut', 'Photoshop', 'AI Tools'],
    outcomes: [
      'Delivered organized, user-focused support across technical, administrative, and creative client needs.',
      'Produced professional content and streamlined recurring workflows with digital and AI-assisted tools.'
    ]
  },
  {
    id: 'freelance-admin-va',
    company: 'Digital Solutions & Virtual Assistance',
    department: 'Client Services & Data Operations',
    role: 'Virtual Assistant & Data Specialist',
    type: 'Freelance & Remote Operations',
    location: 'Remote / Philippines',
    period: '2024 – Present',
    summary: 'Delivered remote administrative support, accurate spreadsheet data entry, web market research, email correspondence management, and e-commerce catalog audits for small business clients.',
    technicalTasks: [
      'Formatted, cleaned, and cross-referenced large spreadsheet datasets in Microsoft Excel and Google Sheets.',
      'Audited online catalog listings for missing metadata, duplicate SKUs, and pricing discrepancies.',
      'Created standardized spreadsheet templates with data validation dropdowns and calculation formulas.'
    ],
    administrativeTasks: [
      'Managed client email correspondence, calendar appointments, and reminders.',
      'Conducted targeted online market research and organized findings into structured slide decks.',
      'Organized multi-tier cloud storage directories in Google Drive for rapid document retrieval.'
    ],
    technologies: ['Google Sheets / Excel', 'Data Cleaning & Verification', 'Calendar Scheduling', 'Market Research', 'Cloud File Management', 'Canva'],
    outcomes: [
      'Maintained a 99.8% data accuracy rate across all client records and catalog listings.',
      'Streamlined digital filing systems for faster retrieval of project assets.'
    ]
  }
];

// Featured Projects & Systems from Resume
const featuredProjectsData: ProjectCaseStudy[] = [
  {
    id: 'tesda-billing-system',
    title: 'TESDA Digital Scholarship Billing Management System (DSBMS)',
    category: 'hybrid',
    categoryLabel: 'Software Development, QA & Admin Operations',
    shortDescription: 'Developed and tested the provincial billing and scholarship web management system while assisting administrative staff with daily billing data validation, reports, and records organization.',
    imageUrl: dsbmsProjectImage,
    liveDemoUrl: 'https://bulacan-dsbms.online',
    accentColor: 'indigo',
    problem: 'Provincial scholarship billing and attendance documentation required a dedicated web solution to eliminate calculation errors and manual transcription bottlenecks across multiple batches.',
    solution: 'Developed and tested a centralized web billing management system with automated calculation formulas, while assisting administrative staff with data entry, records verification, user guides, and technical support.',
    myRole: 'Software Developer, QA Tester & Administrative Support: Developed web application interfaces; conducted systematic QA testing and issue documentation; managed and validated billing, attendance, and scholarship data; created user guides and system documentation; assisted office staff with daily administrative tasks.',
    technologies: ['Web Development', 'QA Testing', 'MySQL', 'JavaScript', 'HTML5/CSS3', 'MS Excel', 'Google Workspace', 'Documentation'],
    features: [
      'Developed core web application forms and automated calculation modules for scholarship disbursements',
      'Conducted end-to-end QA system testing and defect documentation to identify areas for improvement',
      'Managed and validated billing, attendance, and scholarship-related data for accurate digital records',
      'Created user guides, reports, and system documentation for staff and users while helping with daily office tasks'
    ],
    outcome: 'Eliminated manual calculation discrepancies, delivered a tested system, and streamlined provincial office workflow organization.',
    highlights: ['Developed & tested web application', '100% verified billing data & staff user guides']
  },
  {
    id: 'pc-ecommerce-platform',
    title: 'E-Commerce & Digital Content Project — PC Component Sales Platform',
    category: 'it',
    categoryLabel: 'E-Commerce & Digital Content',
    shortDescription: 'A client-focused web-based e-commerce application created as a school capstone project, featuring a chatbot assistant and 3D PC-builder visualization for browsing and customizing computer components.',
    imageUrl: pcShopProjectImage,
    liveDemoUrl: 'https://egie-ecommerce.vercel.app',
    accentColor: 'purple',
    problem: 'Our client needed a web-based computer parts store that could make component selection easier while giving customers helpful guidance during the buying process.',
    solution: 'We developed an e-commerce web application with structured PC component listings, a chatbot assistant, and 3D PC-builder visualization to help customers explore and customize computer builds.',
    myRole: 'Contributed to the client project through product research, content organization, UI/UX planning, chatbot and PC-builder feature support, project documentation, and system quality checks.',
    technologies: ['E-Commerce Web App', '3D PC Builder', 'Chatbot Integration', 'Product Listings', 'UI/UX Planning', 'Quality Checks'],
    features: [
      'Conducted online research and organized product information for an e-commerce platform',
      'Managed project files, requirements, research materials, and digital documentation',
      'Included a chatbot assistant to guide customers through product and build questions',
      'Added 3D PC-builder visualization for interactive component customization',
      'Designed a responsive storefront layout for a smooth browsing and shopping experience',
      'Performed quality checks to ensure accurate information and reliable system features'
    ],
    outcome: 'Delivered a client-focused capstone e-commerce web application with chatbot support, 3D PC-building visualization, and an organized component catalog.',
    highlights: ['Client-focused capstone web application', 'Chatbot and 3D PC builder']
  },
  {
    id: 'attendance-scheduler',
    title: 'Digital Attendance & Scheduling Management System',
    category: 'it',
    categoryLabel: 'Operations & Workflow Automation',
    shortDescription: 'An automated digital attendance tracking and scheduling platform developed to streamline time logging, shift planning, and administrative timesheet compilation.',
    imageUrl: attendanceMockupImage,
    accentColor: 'emerald',
    problem: 'Manual paper logbooks and fragmented spreadsheets caused time-consuming data consolidation and transcription discrepancies during reporting periods.',
    solution: 'Designed a digital attendance logging workflow with structured timestamps, scheduling views, and automated spreadsheet reporting.',
    myRole: 'Tested timestamp logging flows, organized shift records, prepared user guides, and verified data consistency against time records.',
    technologies: ['MS Excel', 'Data Validation', 'System Testing', 'UI Testing', 'Workflow Automation'],
    features: [
      'Accurate daily check-in / check-out time record logging',
      'Automated late arrival and overtime hour compilation',
      'Weekly shift schedule organization and reporting',
      'Exportable timesheets and summary documentation'
    ],
    outcome: 'Saved hours in manual timesheet compilation with structured records and zero transcription errors.',
    highlights: ['Automated timesheet compilation', 'Thoroughly tested data consistency']
  },
  {
    id: 'inventory-stock-portal',
    title: 'Automated Inventory & Stock Tracking Portal',
    category: 'hybrid',
    categoryLabel: 'Database Management & Web Development',
    shortDescription: 'A dynamic inventory control application with low-stock alerts, supplier order generation, and real-time transaction logging.',
    imageUrl: tesdaBillingMockupImage,
    accentColor: 'blue',
    problem: 'Physical retail and supply businesses struggle with stock discrepancies, delayed reorders, and disorganized paper receipts.',
    solution: 'Built a responsive inventory portal featuring relational database tables, automated SKU tracking, low-stock visual flags, and CSV export capabilities.',
    myRole: 'Database schema design, frontend forms, and validation rules testing.',
    technologies: ['MySQL', 'JavaScript', 'HTML5/Tailwind', 'PHP/Backend', 'Data Analytics', 'Excel Export'],
    features: [
      'Real-time SKU lookup and stock quantity updates',
      'Automated low-inventory thresholds and restock alerts',
      'Supplier contact directory and batch purchase order generator',
      'Comprehensive audit log tracking who made inventory adjustments'
    ],
    outcome: 'Eliminated stockouts by 35% and provided instant visibility across all active product categories.',
    highlights: ['Automated restock threshold alerts', 'Zero discrepancy audit logging']
  },
  {
    id: 'support-helpdesk-system',
    title: 'IT Helpdesk & Service Request Dispatcher',
    category: 'it',
    categoryLabel: 'Technical Support & Operations',
    shortDescription: 'A centralized ticketing and issue dispatch portal facilitating rapid triage of hardware, software, and network support requests.',
    imageUrl: attendanceMockupImage,
    accentColor: 'amber',
    problem: 'Unstructured email requests and verbal reports caused delays, untracked ticket resolution times, and miscommunicated IT issues.',
    solution: 'Engineered a clean ticket submission portal with priority labeling (Urgent, High, Medium, Low), SLA countdowns, and resolution logging.',
    myRole: 'Interface design, ticket state machine workflow, and user onboarding guide creation.',
    technologies: ['Web Interface', 'Ticketing Workflows', 'QA Verification', 'User Guides', 'Troubleshooting Logs'],
    features: [
      'Categorized ticket filing (Hardware, Software, Access, Network)',
      'Automated priority assignment and email notification hooks',
      'Staff resolution notes and knowledge-base article links',
      'Monthly resolution statistics and downtime reporting'
    ],
    outcome: 'Streamlined technical support response times and established an indexed knowledge base for recurring issues.',
    highlights: ['Standardized priority dispatch workflow', 'Complete historical ticket audit trails']
  },
  {
    id: 'ayudash-platform',
    title: 'Ayudash Community Assistance UI/UX Design',
    category: 'it',
    categoryLabel: 'Figma UI/UX Design',
    shortDescription: 'A Figma UI/UX design concept for a community assistance experience that makes aid information and support services easier to access.',
    imageUrl: ayudaShProjectImage,
    liveDemoUrl: 'https://www.figma.com/design/cnIPyjmr0qDRSK1U3ZxlLw/AyuDash?node-id=3-12&p=f&t=8Erkz4EORXK32NyH-0',
    accentColor: 'sky',
    problem: 'People seeking assistance needed a clear and approachable interface concept for discovering available programs and requesting support.',
    solution: 'Created a Figma interface concept with clear navigation, service information, and straightforward support actions.',
    myRole: 'UI/UX design, visual hierarchy, screen composition, content organization, and usability-focused design review in Figma.',
    technologies: ['Figma', 'UI/UX Design', 'Wireframing', 'Visual Design', 'User Flow Planning'],
    features: [
      'Accessible landing page concept for community assistance services',
      'Clear service information and support pathways',
      'Organized screen layouts and content hierarchy',
      'User-focused flow for finding and requesting assistance'
    ],
    outcome: 'Produced a welcoming, easy-to-navigate Figma prototype concept for a community assistance experience.',
    highlights: ['Accessible support-focused UI concept', 'Figma user flow and screen design']
  },
  {
    id: 'sonora-music-platform',
    title: 'Sonora Music Streaming Platform',
    category: 'it',
    categoryLabel: 'Frontend Development & Media UI',
    shortDescription: 'A music streaming interface with discovery, library, playlist, and playback experiences organized around fast content browsing.',
    imageUrl: sonoraProjectImage,
    liveDemoUrl: 'https://sonora-music-player.vercel.app',
    accentColor: 'emerald',
    problem: 'Music listeners needed a polished interface for discovering mixes, managing a library, and controlling playback in one place.',
    solution: 'Built a dark media dashboard with structured navigation, featured content, playlists, and persistent playback controls.',
    myRole: 'Interface development, component styling, responsive layout work, and interaction quality testing.',
    technologies: ['React', 'JavaScript', 'CSS', 'Responsive Design', 'UI Testing'],
    features: [
      'Featured mixes and recently played content sections',
      'Library and playlist navigation',
      'Persistent playback control area',
      'Responsive media browsing interface'
    ],
    outcome: 'Delivered an immersive music dashboard with clear content hierarchy and efficient media discovery.',
    highlights: ['Media-focused dashboard UI', 'Organized discovery and playback workflow']
  },
  {
    id: 'health-plus-app',
    title: 'Health Plus Wellness UI/UX Design',
    category: 'it',
    categoryLabel: 'Figma UI/UX Design',
    shortDescription: 'A Figma UI/UX design concept for a wellness dashboard covering health information, exercise, reminders, discovery, and personal settings.',
    imageUrl: healthPlusProjectImage,
    liveDemoUrl: 'https://www.figma.com/design/iMTAdX44f43lrAEJYcPqXy/Tablet?node-id=0-1&p=f&t=EncWtiYntmndAa96-0',
    accentColor: 'blue',
    problem: 'Health activities and personal wellness information needed a simple visual interface concept that users could understand at a glance.',
    solution: 'Designed a clean Figma wellness dashboard concept with daily reminders, health and exercise areas, discovery tools, and key metrics.',
    myRole: 'UI/UX design, dashboard composition, visual hierarchy, component styling, and usability-focused design review in Figma.',
    technologies: ['Figma', 'UI/UX Design', 'Dashboard Design', 'Wireframing', 'Visual Design'],
    features: [
      'Daily reminder area concept for wellness tasks',
      'Health and exercise activity sections',
      'Quick access to discovery and settings',
      'Visible weight and height summary metrics'
    ],
    outcome: 'Produced a calm, scannable Figma dashboard concept that keeps essential health actions and metrics visible.',
    highlights: ['Clear wellness information hierarchy', 'Figma health dashboard concept']
  },
  {
    id: 'tixify-events-platform',
    title: 'Tixify Events & Concert Booking Platform',
    category: 'it',
    categoryLabel: 'Events & Ticketing Platform',
    shortDescription: 'An event discovery and ticket booking platform for browsing concerts, comparing event details, and reserving tickets.',
    imageUrl: tixifyProjectImage,
    liveDemoUrl: 'https://tixify-blush.vercel.app',
    accentColor: 'purple',
    problem: 'Concert fans needed a visually engaging way to discover upcoming shows and quickly understand dates, venues, and pricing.',
    solution: 'Designed an event-first interface with featured concerts, event metadata, booking actions, and performance highlights.',
    myRole: 'Frontend interface development, event content presentation, responsive layout work, and interaction testing.',
    technologies: ['React', 'JavaScript', 'Responsive Design', 'UI/UX Design', 'QA Testing'],
    features: [
      'Featured concert hero section with booking action',
      'Date, venue, location, and pricing information',
      'Upcoming event discovery experience',
      'Event statistics and buyer-facing trust signals'
    ],
    outcome: 'Delivered a modern ticketing experience that makes event discovery and booking details easy to scan.',
    highlights: ['Concert discovery interface', 'Clear event booking information']
  },
  {
    id: 'facebook-clone',
    title: 'Facebook Clone',
    category: 'it',
    categoryLabel: 'HTML, CSS & JavaScript',
    shortDescription: 'A social media interface recreation built with HTML, CSS, and JavaScript to practice layout structure, responsive styling, and interactive UI behavior.',
    imageUrl: facebookCloneProjectImage,
    liveDemoUrl: 'https://geothepro101.github.io/facebook/',
    accentColor: 'blue',
    problem: 'Recreating a familiar social media experience required translating a complex content layout into a clear, responsive interface using core web technologies.',
    solution: 'Built a Facebook-inspired interface with structured navigation, feed content, profile elements, and interactive front-end behavior using vanilla web technologies.',
    myRole: 'Frontend development, responsive layout implementation, visual styling, DOM interaction, and browser-based testing.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design', 'DOM Manipulation'],
    features: [
      'Facebook-inspired navigation and profile layout',
      'Structured social feed content presentation',
      'Responsive styling for different screen sizes',
      'JavaScript-powered front-end interactions'
    ],
    outcome: 'Strengthened practical HTML, CSS, and JavaScript skills through a complete social media interface recreation.',
    highlights: ['Built with HTML, CSS & JavaScript', 'Responsive social media UI recreation']
  },
  {
    id: 'skt-flier',
    title: 'Sky Flier',
    category: 'it',
    categoryLabel: 'React, HTML, CSS & JavaScript Game',
    shortDescription: 'A Flappy Bird-inspired browser game built with React, HTML, CSS, and JavaScript, featuring side-scrolling gameplay and responsive player controls.',
    imageUrl: skyFlierProjectImage,
    liveDemoUrl: 'https://flappy-bird-910718796492.asia-southeast1.run.app',
    accentColor: 'sky',
    problem: 'A simple arcade game needed responsive controls, continuously moving obstacles, collision detection, and an engaging score-based gameplay loop.',
    solution: 'Created a Flappy Bird-inspired game experience with React state management, browser-based controls, animated obstacles, scoring, and restart behavior.',
    myRole: 'Game interface development, gameplay logic integration, responsive styling, interaction testing, and AI-assisted implementation.',
    technologies: ['React', 'HTML5', 'CSS3', 'JavaScript', 'Game Development'],
    features: [
      'Side-scrolling obstacle gameplay inspired by Flappy Bird',
      'Player movement and responsive game controls',
      'Score tracking and collision-based game state',
      'Restart flow for replayable arcade sessions'
    ],
    outcome: 'Delivered a playable browser game that demonstrates React interaction, JavaScript game logic, and responsive front-end development.',
    highlights: ['Playable React browser game', 'Flappy Bird-inspired arcade gameplay']
  }
];

const projectDisplayOrder = [
  'tesda-billing-system',
  'pc-ecommerce-platform',
  'sonora-music-platform',
  'tixify-events-platform',
  'facebook-clone',
  'skt-flier',
  'ayudash-platform',
  'health-plus-app',
  'attendance-scheduler',
  'inventory-stock-portal',
  'support-helpdesk-system'
];

const projectsById = new Map(featuredProjectsData.map((project) => [project.id, project]));

export const featuredProjects: ProjectCaseStudy[] = projectDisplayOrder
  .map((projectId) => projectsById.get(projectId))
  .filter((project): project is ProjectCaseStudy => Boolean(project));

// Professional Services ("How I Can Help") - 9 Total Services
export const servicesData: ServiceItem[] = [
  {
    id: 'srv-dev',
    title: 'Web & Software Development',
    category: 'it',
    icon: 'Code2',
    description: 'Developing responsive web interfaces, interactive forms, database integration with MySQL, and building user-friendly digital systems.',
    deliverables: [
      'Responsive web development (HTML, CSS, JavaScript, React)',
      'Database integration & CRUD management in MySQL/phpMyAdmin',
      'Custom form development and automated calculation workflows',
      'Clean code architecture, maintenance, and updates'
    ],
    color: {
      bg: 'bg-indigo-50/60',
      text: 'text-indigo-900',
      border: 'border-indigo-200',
      iconBg: 'bg-indigo-600 text-white'
    }
  },
  {
    id: 'srv-qa-testing',
    title: 'System QA & Website Testing',
    category: 'it',
    icon: 'ShieldCheck',
    description: 'Functional testing, identifying edge-case bugs, writing detailed reproduction steps, and validating system reliability before release.',
    deliverables: [
      'Functional feature testing and UX validation',
      'Detailed bug and issue documentation reports with repro steps',
      'Cross-checking data records for 100% consistency',
      'Comprehensive staff user guides and testing documentation'
    ],
    color: {
      bg: 'bg-emerald-50/60',
      text: 'text-emerald-900',
      border: 'border-emerald-200',
      iconBg: 'bg-emerald-600 text-white'
    }
  },
  {
    id: 'srv-admin',
    title: 'Administrative & Office Support',
    category: 'va',
    icon: 'FileText',
    description: 'Document preparation, email triage, calendar & task management, file organization, and assisting staff with daily office tasks.',
    deliverables: [
      'Document formatting in MS Word & Google Docs',
      'Email triage & inbox management',
      'Calendar & appointment scheduling',
      'Digital filing & cloud drive organization'
    ],
    color: {
      bg: 'bg-amber-50/60',
      text: 'text-amber-900',
      border: 'border-amber-200',
      iconBg: 'bg-amber-500 text-white'
    }
  },
  {
    id: 'srv-data',
    title: 'Data Entry & Record Management',
    category: 'va',
    icon: 'Database',
    description: 'Accurate data entry, spreadsheet cleaning, data organization, record management, and information verification.',
    deliverables: [
      'Excel & Google Sheets data entry',
      'Data verification for accuracy and consistency',
      'Database and spreadsheet record updates',
      'Custom tracking sheets and logs'
    ],
    color: {
      bg: 'bg-blue-50/60',
      text: 'text-blue-900',
      border: 'border-blue-200',
      iconBg: 'bg-blue-600 text-white'
    }
  },
  {
    id: 'srv-ecommerce',
    title: 'E-Commerce & Store Support',
    category: 'hybrid',
    icon: 'ShoppingBag',
    description: 'Product research, creating product listings, order processing, inventory monitoring, and store management on Amazon, eBay, and Shopify.',
    deliverables: [
      'Product listings creation with descriptions & pricing',
      'Inventory stock monitoring and updates',
      'Order processing and customer assistance',
      'Store assistance across Amazon, eBay, and Shopify'
    ],
    color: {
      bg: 'bg-pink-50/60',
      text: 'text-pink-900',
      border: 'border-pink-200',
      iconBg: 'bg-pink-600 text-white'
    }
  },
  {
    id: 'srv-social-media',
    title: 'Social Media & Content Creation',
    category: 'hybrid',
    icon: 'Palette',
    description: 'Canva graphic design, short-form video editing with CapCut, Photoshop editing, and post scheduling on Meta Business Suite.',
    deliverables: [
      'Canva social media graphics and banners',
      'Short-form promotional video editing (CapCut)',
      'Photo editing & background removal (Photoshop)',
      'Content scheduling via Meta Business Suite'
    ],
    color: {
      bg: 'bg-purple-50/60',
      text: 'text-purple-900',
      border: 'border-purple-200',
      iconBg: 'bg-purple-600 text-white'
    }
  },
  {
    id: 'srv-customer-support',
    title: 'Customer Support & Communication',
    category: 'va',
    icon: 'ShieldCheck',
    description: 'Professional email support, chat assistance, inquiry handling, order follow-ups, and courteous customer communication.',
    deliverables: [
      'Email response management & inquiry handling',
      'Live chat support and customer assistance',
      'Order tracking & follow-up communication',
      'Customer issue escalation and resolution'
    ],
    color: {
      bg: 'bg-teal-50/60',
      text: 'text-teal-900',
      border: 'border-teal-200',
      iconBg: 'bg-teal-600 text-white'
    }
  },
  {
    id: 'srv-research',
    title: 'Online Research & Data Organization',
    category: 'va',
    icon: 'Search',
    description: 'Conducting web research, supplier and product research, lead compilation, and structured summary reporting.',
    deliverables: [
      'Detailed web research reports in Docs/Sheets',
      'Product and competitor benchmark research',
      'Lead list compilation with verified data',
      'Synthesized insights and documentation'
    ],
    color: {
      bg: 'bg-cyan-50/60',
      text: 'text-cyan-900',
      border: 'border-cyan-200',
      iconBg: 'bg-cyan-600 text-white'
    }
  },
  {
    id: 'srv-tech-support',
    title: 'Technical Support & Troubleshooting',
    category: 'it',
    icon: 'Wrench',
    description: 'Assisting staff and clients with basic computer, software, tool configuration, and technical troubleshooting.',
    deliverables: [
      'Software setup and configuration assistance',
      'Basic hardware, software, and browser troubleshooting',
      'Step-by-step user onboarding and guides',
      'Assistance with workplace digital tools'
    ],
    color: {
      bg: 'bg-slate-50',
      text: 'text-slate-900',
      border: 'border-slate-300',
      iconBg: 'bg-slate-800 text-white'
    }
  }
];

// Why Work With Me Data (6 Cards)
export const whyWorkWithMeData: WhyWorkWithMeItem[] = [
  {
    id: 'why-tech',
    title: 'Developer & QA Skillset',
    description: 'Experience developing and testing web systems while maintaining database integrity, enabling seamless handling of technical tools and platforms.',
    icon: 'Cpu',
    color: {
      bg: 'bg-indigo-50/70',
      text: 'text-indigo-900',
      border: 'border-indigo-200'
    }
  },
  {
    id: 'why-detail',
    title: 'Accuracy & Attention to Detail',
    description: 'Experienced in public sector records, QA validation, and e-commerce listings, ensuring every document, record, and feature is 100% accurate.',
    icon: 'CheckCircle2',
    color: {
      bg: 'bg-emerald-50/70',
      text: 'text-emerald-900',
      border: 'border-emerald-200'
    }
  },
  {
    id: 'why-organized',
    title: 'Organized & Systematic',
    description: 'I keep files, product data, task boards, and records meticulously organized, ensuring your business stays structured and efficient.',
    icon: 'Layers',
    color: {
      bg: 'bg-amber-50/70',
      text: 'text-amber-900',
      border: 'border-amber-200'
    }
  },
  {
    id: 'why-adaptable',
    title: 'Willingness to Learn & Adapt',
    description: 'Comfortable adapting to different workflows, client preferences, and emerging digital tools with enthusiasm and proactive independence.',
    icon: 'RefreshCw',
    color: {
      bg: 'bg-blue-50/70',
      text: 'text-blue-900',
      border: 'border-blue-200'
    }
  },
  {
    id: 'why-ai',
    title: 'Practical Problem-Solving',
    description: 'Brings a reliable work ethic and practical problem-solving mindset to every development, testing, administrative, or operational task.',
    icon: 'Sparkles',
    color: {
      bg: 'bg-purple-50/70',
      text: 'text-purple-900',
      border: 'border-purple-200'
    }
  },
  {
    id: 'why-communication',
    title: 'Reliable Communication',
    description: 'Provides prompt updates, clear documentation, courteous communication across email and chat, and completes tasks on time.',
    icon: 'MessageSquareShare',
    color: {
      bg: 'bg-sky-50/70',
      text: 'text-sky-900',
      border: 'border-sky-200'
    }
  }
];

// Workflow Steps (5-Step Process)
export const workflowStepsData: WorkflowStep[] = [
  {
    step: '01',
    title: 'Understand',
    description: 'I first understand your instructions, goals, priorities, and deadlines so I know exactly what needs to be done.',
    subPoints: ['Review the task', 'Clarify expectations', 'Confirm target output'],
    color: {
      badgeBg: 'bg-indigo-600 text-white',
      badgeText: 'text-indigo-600',
      borderColor: 'border-indigo-200'
    }
  },
  {
    step: '02',
    title: 'Organize',
    description: 'I gather the information, files, and resources needed to complete the task and keep everything properly organized.',
    subPoints: ['Prepare everything needed', 'Collect source assets', 'Organize project resources'],
    color: {
      badgeBg: 'bg-blue-600 text-white',
      badgeText: 'text-blue-600',
      borderColor: 'border-blue-200'
    }
  },
  {
    step: '03',
    title: 'Execute',
    description: 'I work on the task carefully, whether it involves administrative support, data entry, research, design, editing, technical work, or other digital tasks.',
    subPoints: ['Complete the task', 'Work carefully', 'Maintain quality'],
    color: {
      badgeBg: 'bg-amber-600 text-white',
      badgeText: 'text-amber-600',
      borderColor: 'border-amber-200'
    }
  },
  {
    step: '04',
    title: 'Review',
    description: 'Before delivering, I double-check the work for accuracy, completeness, consistency, and any possible errors.',
    subPoints: ['Check the details', 'Review for errors', 'Confirm completeness'],
    color: {
      badgeBg: 'bg-emerald-600 text-white',
      badgeText: 'text-emerald-600',
      borderColor: 'border-emerald-200'
    }
  },
  {
    step: '05',
    title: 'Deliver',
    description: 'I provide the completed work on time in a clear and organized format, along with any important notes or instructions you may need.',
    subPoints: ['Deliver with confidence', 'Clear final handoff', 'Include important notes'],
    color: {
      badgeBg: 'bg-purple-600 text-white',
      badgeText: 'text-purple-600',
      borderColor: 'border-purple-200'
    }
  }
];

// Certifications
export const certificationsData: Certification[] = [
  { name: 'AI in Data Analysis', issuer: 'Sololearn', year: '2026', icon: 'Sparkles', pdfUrl: aiDataAnalysisPdf, featured: true, description: 'Issued by Sololearn, this certificate demonstrates practical training in using artificial intelligence to explore, interpret, and communicate data insights.' },
  { name: 'AI-Powered A/B Testing', issuer: 'Sololearn', year: '2026', icon: 'ShieldCheck', pdfUrl: aiAbTestingPdf, description: 'Issued by Sololearn, this certificate demonstrates knowledge of using AI-supported A/B testing to compare ideas and make evidence-based improvements.' },
  { name: 'Computer Hardware Basics', issuer: 'Cisco Networking Academy', year: '2026', icon: 'Award', pdfUrl: computerHardwarePdf, description: 'Issued by Cisco Networking Academy, this certificate demonstrates foundational knowledge of computer components, hardware functions, and basic technical support.' },
  { name: 'Data Analytics Essentials', issuer: 'Cisco Networking Academy', year: '2026', icon: 'Database', pdfUrl: dataAnalyticsPdf, description: 'Issued by Cisco Networking Academy, this certificate demonstrates essential skills for understanding data, identifying patterns, and supporting informed decisions.' },
  { name: 'Introduction to MS Excel', issuer: 'Microsoft and Simplilearn SkillUp', year: '2026', icon: 'FileText', pdfUrl: excelPdf, description: 'Issued through Microsoft and Simplilearn SkillUp, this certificate demonstrates foundational ability to organize information and work with spreadsheets in Excel.' },
  { name: 'Introduction to Cybersecurity', issuer: 'Cisco Networking Academy', year: '2026', icon: 'Shield', pdfUrl: cybersecurityPdf, description: 'Issued by Cisco Networking Academy, this certificate demonstrates foundational awareness of cybersecurity threats, protection practices, and digital safety.' },
  { name: 'Introduction to Data Analytics', issuer: 'Sololearn', year: '2026', icon: 'Database', pdfUrl: dataAnalyticsIntroPdf, description: 'Issued by Sololearn, this certificate demonstrates introductory knowledge of the data analytics process, from preparing information to finding useful insights.' },
  { name: 'Hardware and Upgrade Support', issuer: 'Cisco Networking Academy', year: '2026', icon: 'Code2', pdfUrl: hardwareUpgradePdf, description: 'Issued by Cisco Networking Academy, this certificate demonstrates practical understanding of diagnosing hardware needs and supporting safe computer upgrades.' },
  { name: 'IT Customer Support', issuer: 'Cisco Networking Academy', year: '2026', icon: 'Briefcase', pdfUrl: customerSupportPdf, description: 'Issued by Cisco Networking Academy, this certificate demonstrates customer-focused skills for troubleshooting technical issues and providing clear IT support.' },
  { name: 'Power BI for Beginners', issuer: 'Microsoft and Simplilearn SkillUp', year: '2026', icon: 'Layers', pdfUrl: powerBiPdf, description: 'Issued through Microsoft and Simplilearn SkillUp, this certificate demonstrates beginner-level skills in turning data into reports and visual insights with Power BI.' },
  { name: 'Prompt Engineering', issuer: 'Sololearn', year: '2026', icon: 'Sparkles', pdfUrl: promptEngineeringPdf, description: 'Issued by Sololearn, this certificate demonstrates practical knowledge of writing and refining effective prompts for useful and reliable AI-assisted results.' },
  { name: 'Python Core', issuer: 'Sololearn', year: '2026', icon: 'Code2', pdfUrl: pythonPdf, description: 'Issued by Sololearn, this certificate demonstrates core Python programming knowledge, including syntax, logic, data handling, and problem-solving fundamentals.' },
  { name: 'Salesforce', issuer: 'Salesforce', year: '2026', icon: 'Briefcase', pdfUrl: salesforcePdf, description: 'Issued by Salesforce, this certificate demonstrates completed learning in the Salesforce platform and its role in organizing customer and business information.' },
  { name: 'Security and Connectivity Support', issuer: 'Cisco Networking Academy', year: '2026', icon: 'ShieldCheck', pdfUrl: securityConnectivityPdf, description: 'Issued by Cisco Networking Academy, this certificate demonstrates knowledge of secure connectivity, network support, and protecting devices in connected environments.' },
  { name: 'SQL Intermediate', issuer: 'Sololearn', year: '2026', icon: 'Database', pdfUrl: sqlIntermediatePdf, description: 'Issued by Sololearn, this certificate demonstrates intermediate SQL skills for querying, organizing, and analyzing information in relational databases.' },
  { name: 'SQL Introduction', issuer: 'Sololearn', year: '2026', icon: 'Database', pdfUrl: sqlIntroductionPdf, description: 'Issued by Sololearn, this certificate demonstrates foundational SQL skills for retrieving, filtering, and managing data in relational databases.' },
  { name: 'Visualize Your Data', issuer: 'Sololearn', year: '2026', icon: 'Palette', pdfUrl: visualizeDataPdf, description: 'Issued by Sololearn, this certificate demonstrates knowledge of presenting data clearly through visual formats that make patterns and findings easier to understand.' },
  { name: 'GoTeamAI', issuer: 'GoTeamAI', year: '2026', icon: 'Sparkles', pdfUrl: goTeamAiPdf, description: 'Issued by GoTeamAI, this certificate demonstrates completed learning in practical artificial intelligence tools and workflows for modern digital work.' }
];

// Tools grouped by category
export const toolsData = [
  { category: 'AI Tools', tools: ['ChatGPT', 'Claude', 'DeepSeek', 'Perplexity', 'Kimi', 'Qwen', 'Blackbox AI', 'Nano Banana', 'Canva AI'] },
  { category: 'Design', tools: ['Figma', 'Canva', 'Photoshop', 'CapCut'] },
  { category: 'Development', tools: ['VS Code', 'React', 'HTML5', 'CSS3', 'JavaScript', 'Git'] },
  { category: 'Productivity', tools: ['MS Office', 'Google Workspace', 'Trello', 'Notion'] },
  { category: 'Databases', tools: ['MySQL', 'phpMyAdmin'] }
];
