import { Project, SkillCategory, Certificate, ExperienceItem } from '../types';

export const PERSONAL_INFO = {
  name: 'Tanu Vishwakarma',
  shortName: 'Tanu Vishwakarma',
  initials: 'TKV',
  role: 'Frontend & Full-Stack Web Developer',
  location: 'India (Remote Worldwide)',
  email: 'tanu63867@gmail.com',
  secondaryEmail: 'vishwakarmatanu6@gmail.com',
  web3formsAccessKey: (import.meta as any).env?.VITE_WEB3FORMS_ACCESS_KEY || '',
  github: 'https://github.com/tnuislostq',
  githubUsername: 'tnuislostq',
  linkedin: 'https://www.linkedin.com/in/tanuvishwakarma',
  resumeUrl: '/resume.pdf',
  liveSiteUrl: 'https://tnuislostq.github.io/',
  availableForHire: true,
  statusBadge: 'Open to Frontend & Full-Stack Roles • Available for Select Projects',
  headline: 'Frontend & Full-Stack Web Developer',
  subheadline:
    'I design and build fast, mobile-first websites and web applications—helping companies and growing businesses turn visitors into customers.',
  stats: [
    { label: 'Live Builds', value: '10+', desc: 'Deployed to production' },
    { label: 'Core Frontend', value: 'React', desc: 'Tailwind & ES6+' },
    { label: 'Backend & APIs', value: 'Python', desc: 'FastAPI, Django, Flask' },
    { label: 'Cloud Ready', value: 'AWS', desc: 'Certified Practitioner' },
  ],
};

export interface ServiceOffering {
  id: string;
  title: string;
  description: string;
  inquiryValue: string;
  ctaLabel: string;
}

export const SERVICE_OFFERINGS: ServiceOffering[] = [
  {
    id: 'business-websites',
    title: 'Business & E-Commerce Websites',
    description:
      'Fast, mobile-friendly websites and online storefronts built for customer orders and inquiries.',
    inquiryValue: 'Build a Business / Storefront Website',
    ctaLabel: 'Discuss a Website',
  },
  {
    id: 'web-apps',
    title: 'Web Applications & UI Engineering',
    description:
      'Modern React/Tailwind interfaces, dashboards, and SaaS frontends for startups and product teams.',
    inquiryValue: 'Custom Web App / Freelance Project',
    ctaLabel: 'Start a Web App',
  },
  {
    id: 'fulltime-contract',
    title: 'Full-Time & Contract Roles',
    description:
      'Available for Frontend and Full-Stack Developer positions with engineering-driven teams.',
    inquiryValue: 'Full-Time / Internship Job Opportunity',
    ctaLabel: 'Connect About a Role',
  },
];

export const INQUIRY_OPTIONS = [
  'Full-Time / Internship Job Opportunity',
  'Build a Business / Storefront Website',
  'Custom Web App / Freelance Project',
] as const;

export const CORE_STACK = [
  'React',
  'JavaScript (ES6+)',
  'Tailwind CSS',
  'HTML5 / CSS3',
  'Python (FastAPI, Django, Flask)',
  'SQL',
  'AWS Certified',
];

export const INTERNSHIP_EXPERIENCE = {
  role: 'Web Development Intern',
  meta: 'Remote | Oct 2026 – Present',
  bullets: [
    'Engineered responsive navigation, promotional banners, and mobile-first UI updates across live production pages using React, Tailwind CSS, and JavaScript.',
    'Collaborated via Git/GitHub pull requests to resolve cross-device layout issues and ship clean frontend components.',
  ],
};

// Top 4 Flagship Projects (#projects)
export const FLAGSHIP_PROJECTS: Project[] = [
  {
    id: 'vektor-cloud',
    title: 'VektorCloud',
    subtitle: 'SaaS & Tech Startup Platform',
    description:
      'Built an agency-grade SaaS homepage with an interactive hero telemetry preview, Bento region selector, and animated billing toggle. Engineered with React, TypeScript, and Tailwind CSS to impress startup founders and frontend teams.',
    detailedDescription:
      'VektorCloud showcases modern SaaS UI craft—featuring live interactive deployment/latency/log tabs in the hero, an asymmetric Bento grid with copyable CLI commands, animated Monthly/Yearly pricing, and full mobile drawer navigation.',
    category: 'web',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Interactive UI'],
    liveUrl: 'https://vektorcloud.netlify.app/',
    githubUrl: 'https://github.com/tnuislostq/vektor-cloud-platform',
    image: '/vektor-cloud.png',
    fullPageImage: '/vektor-cloud-full.jpg',
    fallbackImage: '/vektor-cloud.png',
    featured: true,
    metrics: 'Interactive hero telemetry, Bento region selector & animated pricing',
    architecture: [
      'Interactive 3-tab hero dashboard (Live Deployments, Edge Latency, API Logs)',
      'Asymmetric Bento grid with live ping selector and 1-click CLI copy',
      'Animated Monthly/Yearly pricing toggle with tabular-nums precision',
      'Mobile-first obsidian depth system and responsive drawer navigation',
    ],
    highlights: [
      'Interactive hero product preview',
      'Asymmetric Bento feature grid',
      'Animated SaaS pricing toggle',
      'Zero-backend responsive architecture',
    ],
  },
  {
    id: 'kinetic-fitness',
    title: 'Kinetic Fitness',
    subtitle: 'Gym & Fitness Studio Platform',
    description:
      'Built a bold, mobile-first fitness studio website featuring tiered membership plans, weekly class schedules, coach profiles, and an instant free-trial booking flow to turn local visitors into walk-in members.',
    detailedDescription:
      'Kinetic Fitness gives gyms and personal training studios a high-converting digital presence—combining high-contrast editorial typography, clear membership comparisons, coach rosters, and one-tap trial booking.',
    category: 'web',
    tags: ['React', 'Tailwind CSS', 'Mobile-First', 'Lead Conversion'],
    liveUrl: 'https://kinetic-fitnesss.netlify.app/',
    githubUrl: 'https://github.com/tnuislostq/kinetic-fitness',
    image: '/kinetic-fitness.png',
    fullPageImage: '/kinetic-fitness-full.jpg',
    fallbackImage: '/kinetic-fitness.png',
    featured: true,
    metrics: 'Membership tier matrix, class schedules & trial booking flow',
    architecture: [
      'High-impact above-the-fold hero with direct trial & plan CTAs',
      'Weekly class schedule and certified coach roster showcase',
      'Clear tiered membership comparison built for quick conversion',
      'Mobile-first navigation with instant Netlify CDN delivery',
    ],
    highlights: [
      'Free trial booking & intake flow',
      'Weekly class schedule & coaches',
      'Tiered membership plan cards',
      'Bold dark fitness brand UI',
    ],
  },
  {
    id: 'aurelia-clinic',
    title: 'Aurelia Derm & Aesthetics',
    subtitle: 'Aesthetic & Skin Clinic Platform',
    description:
      'Designed a luxury dermatology and skin clinic booking experience with filterable treatments, a draggable before-and-after slider, and a 3-step skin quiz. Built to convert high-intent visitors into booked consultations.',
    detailedDescription:
      'Aurelia Derm & Aesthetics blends editorial typography and calm luxury aesthetics with practical conversion flows—helping clinic visitors pick treatments, compare results, and book in-clinic or video consultations effortlessly.',
    category: 'web',
    tags: ['React', 'Vite', 'Tailwind CSS', 'Booking Drawer'],
    liveUrl: 'https://aurelia-derm.vercel.app',
    githubUrl: 'https://github.com/tnuislostq/aurelia-aesthetic-clinic',
    image: '/aurelia-derm.png',
    fullPageImage: '/aurelia-derm-full.jpg',
    fallbackImage: '/aurelia-derm.png',
    featured: true,
    metrics: 'Interactive skin quiz, before/after slider & instant booking drawer',
    architecture: [
      'Category-filtered treatment menu with transparent starting pricing',
      'Synchronized pointer/touch before-and-after clinical comparison slider',
      '3-step skin consultation quiz recommending tailored treatments',
      'Slide-over booking drawer with date/time slots and confirmation summary',
    ],
    highlights: [
      'Interactive treatment menu & booking flow',
      'Touch-friendly before/after slider',
      '3-step personalized skin quiz',
      'Editorial mobile-first clinic UX',
    ],
  },
  {
    id: 'the-daily-bouquet',
    title: 'The Daily Bouquet',
    subtitle: 'Floral & Bakery E-Commerce Storefront',
    description:
      'Created a mobile-first floral, cake, and gifting storefront with a 3-step gift finder, custom bundle builder, pincode delivery checker, and live order tracking. Designed for fast mobile browsing and high-converting retail orders.',
    detailedDescription:
      'The Daily Bouquet delivers a complete D2C storefront experience—letting shoppers filter arrangements, build 3-item gift bundles, verify same-day pincode delivery, preview printed greeting cards, and track active orders.',
    category: 'ecommerce',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'E-Commerce'],
    liveUrl: 'https://the-daily-bouquet.vercel.app',
    githubUrl: 'https://github.com/tnuislostq/the-daily-bouquet',
    image: '/the-daily-bouquet.png',
    fullPageImage: '/the-daily-bouquet-full.jpg',
    fallbackImage: '/the-daily-bouquet.png',
    featured: true,
    metrics: '3-step gift finder, custom bundle builder & live order tracking',
    architecture: [
      'Mobile-first storefront optimized for rapid product discovery and checkout',
      '3-step interactive Gift Finder quiz and Trio bundle pricing calculator',
      '6-digit pincode delivery verification with express dispatch slots',
      'Live order tracking status view and printed greeting card studio',
    ],
    highlights: [
      'Custom floral & cake bundle builder',
      'Pincode delivery availability checker',
      'Printed greeting card studio preview',
      'Live 4-step order tracker',
    ],
  },
];

// Remaining Engineering Projects Row
export const MORE_PROJECTS: Project[] = [
  {
    id: 'sitepulse',
    title: 'SitePulse',
    subtitle: 'Website Audit & SEO Engine',
    description:
      'Production website audit API scanning URLs for SEO tags, speed, and security headers with SSRF defense, caching, and rate limiting.',
    category: 'fullstack',
    tags: ['FastAPI', 'Python', 'SSRF Security'],
    liveUrl: 'https://sitepulse-audit.onrender.com',
    githubUrl: 'https://github.com/tnuislostq/SitePulse',
    featured: false,
  },
  {
    id: 'flow-track',
    title: 'FlowTrack',
    subtitle: 'Full-Stack Cycle & Health Tracker',
    description:
      'Full-stack cycle tracking app with period prediction, ovulation window forecasts, symptom logging, and cycle insights.',
    category: 'fullstack',
    tags: ['Full-Stack', 'Calendar Logic', 'Python / React'],
    liveUrl: 'https://flow-track-w0md.onrender.com',
    githubUrl: 'https://github.com/tnuislostq/flow-track',
    featured: false,
  },
  {
    id: 'asalps',
    title: 'ASALPS',
    subtitle: 'Adaptive Skill Audit & Learning Path',
    description:
      'Django & PostgreSQL assessment platform that evaluates skill gaps and generates personalized learning roadmaps.',
    category: 'fullstack',
    tags: ['Django', 'Python', 'SQL / Bootstrap'],
    liveUrl: 'https://asalps-app.onrender.com',
    githubUrl: 'https://github.com/tnuislostq/ASALPS.app',
    featured: false,
  },
  {
    id: 'expense-splitter',
    title: 'Expense Splitter',
    subtitle: 'Group Bill & Debt Simplifier',
    description:
      'Group tab tracker that computes net balances and simplifies shared trip expenses into the fewest settlements.',
    category: 'fullstack',
    tags: ['Algorithms', 'Full-Stack', 'Graph Minimization'],
    liveUrl: 'https://expense-splitter-group-tab-tracker.onrender.com',
    githubUrl: 'https://github.com/tnuislostq/Expense-Splitter-Group-Tab-Tracker',
    featured: false,
  },
  {
    id: 'rem-desktop-ai',
    title: 'REM-desktop-AI',
    subtitle: 'Voice-Controlled AI Desktop Assistant',
    description:
      'Local voice-controlled AI assistant with persistent memory, Node server orchestration, and a React + Three.js hologram UI.',
    category: 'ai-realtime',
    tags: ['React', 'Three.js', 'Node.js', 'AI Agents'],
    liveUrl: '',
    githubUrl: 'https://github.com/tnuislostq/REM-desktop-AI',
    featured: false,
  },
];

export const PROJECTS: Project[] = [...FLAGSHIP_PROJECTS, ...MORE_PROJECTS];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: 'Frontend Development',
    description: 'Building responsive, fast, and accessible user interfaces',
    skills: [
      { name: 'React', level: 'Advanced', icon: 'Atom', favorite: true },
      { name: 'JavaScript (ES6+)', level: 'Advanced', icon: 'FileCode', favorite: true },
      { name: 'Tailwind CSS', level: 'Advanced', icon: 'Palette', favorite: true },
      { name: 'HTML5 / CSS3', level: 'Expert', icon: 'Layout', favorite: true },
      { name: 'TypeScript', level: 'Proficient', icon: 'Code2', favorite: true },
    ],
  },
  {
    category: 'Backend & Cloud',
    description: 'Designing resilient APIs, SQL schemas, and cloud deployments',
    skills: [
      { name: 'Python (FastAPI, Django, Flask)', level: 'Advanced', icon: 'Terminal', favorite: true },
      { name: 'SQL / PostgreSQL', level: 'Proficient', icon: 'Database', favorite: true },
      { name: 'AWS Certified', level: 'Certified', icon: 'Cloud', favorite: true },
      { name: 'Git & GitHub', level: 'Advanced', icon: 'GitBranch', favorite: true },
    ],
  },
];

export const CERTIFICATIONS: Certificate[] = [
  {
    id: 'aws-cloud',
    title: 'AWS Cloud Practitioner',
    issuer: 'GeeksforGeeks / Amazon Web Services',
    date: '2025',
    previewUrl: 'https://media.geeksforgeeks.org/courses/certificates/89892c4aba573ffec8583cd5e1a53730.pdf',
    verifyUrl: 'https://media.geeksforgeeks.org/courses/certificates/89892c4aba573ffec8583cd5e1a53730.pdf',
    skills: ['AWS Cloud Core', 'EC2 & S3', 'IAM Security', 'Cloud Architecture'],
  },
  {
    id: 'fullstack-bootcamp',
    title: 'Full Stack Developer Bootcamp',
    issuer: 'GeeksforGeeks',
    date: '2025',
    previewUrl: 'https://media.geeksforgeeks.org/courses/certificates/56e148fadde08a06615b087fc1457364.pdf',
    verifyUrl: 'https://media.geeksforgeeks.org/courses/certificates/56e148fadde08a06615b087fc1457364.pdf',
    skills: ['React', 'Node.js', 'Databases', 'Full Stack Architecture'],
  },
];

export const EXPERIENCE_EDUCATION: ExperienceItem[] = [
  {
    id: 'exp-intern',
    role: 'Web Development Intern',
    company: 'Remote Production Team',
    period: 'Oct 2026 – Present',
    location: 'Remote',
    type: 'experience',
    description:
      'Contributing to live production interfaces with responsive navigation, promotional banners, and mobile-first frontend engineering.',
    achievements: [
      'Engineered responsive navigation, promotional banners, and mobile-first UI updates across live production pages using React, Tailwind CSS, and JavaScript.',
      'Collaborated via Git/GitHub pull requests to resolve cross-device layout issues and ship clean frontend components.',
    ],
    skills: ['React', 'Tailwind CSS', 'JavaScript (ES6+)', 'Git & GitHub', 'Responsive UI'],
  },
];
