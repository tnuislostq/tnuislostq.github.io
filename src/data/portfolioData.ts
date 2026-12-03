import { Project, SkillCategory, Certificate, ExperienceItem } from '../types';

export const PERSONAL_INFO = {
  name: 'Tanu Vishwakarma',
  shortName: 'Tanu Vishwakarma',
  initials: 'TKV',
  role: 'Web Designer & Full-Stack Builder',
  location: 'India (Serving Businesses Worldwide)',
  email: 'tanu63867@gmail.com',
  secondaryEmail: 'vishwakarmatanu6@gmail.com',
  web3formsAccessKey: (import.meta as any).env?.VITE_WEB3FORMS_ACCESS_KEY || '',
  phone: '+91 97495 59370',
  whatsappUrl: 'https://wa.me/919749559370?text=Hi%20Tanu%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20a%20website%20for%20my%20business%21',
  github: 'https://github.com/tnuislostq',
  githubUsername: 'tnuislostq',
  linkedin: 'https://www.linkedin.com/in/tanuvishwakarma',
  resumeUrl: '/resume.pdf',
  liveSiteUrl: 'https://tnuislostq.github.io/',
  availableForHire: true,
  statusText: 'Building Fast, High-Converting Websites & Storefronts · Delivered in 3–5 Days',
  bio: 'I design and build high-converting websites and online storefronts that help growing brands, e-commerce shops, and service businesses turn visitors into paying customers—delivered in 3–5 days with clear pricing and zero tech headaches.',
  aboutDetailed: [
    'Currently building live production web interfaces for an active e-commerce platform while helping brands and businesses launch clean, high-converting websites.',
    'Every website I deliver is built for phones first, loads fast, works smoothly on Google search, and makes it effortless for customers to message or order from you.',
    'From flower shops and bakeries to fitness studios and service brands, you get a real working preview link in 2–3 days and free revisions before launch.'
  ],
  photos: [
    'https://tnuislostq.github.io/assets/photos/slide-2.jpg',
    'https://tnuislostq.github.io/assets/photos/slide-3.jpg'
  ],
  stats: [
    { label: 'Live Websites', value: '11', desc: '100% live & working' },
    { label: 'Delivery Time', value: '3–5 Days', desc: 'Fast turnaround' },
    { label: 'Mobile-Friendly', value: '100%', desc: 'Built for phone visitors' },
    { label: 'Packages From', value: '₹3,000', desc: 'Transparent pricing' }
  ]
};

export interface WebsitePackage {
  id: string;
  name: string;
  price: string;
  timeline: string;
  badge?: string;
  popular?: boolean;
  description: string;
  features: string[];
  selectValue: string;
}

export const WEBSITE_PACKAGES: WebsitePackage[] = [
  {
    id: 'starter',
    name: 'Starter Landing Page',
    price: '₹3,000',
    timeline: '3 Days',
    badge: 'Best for Quick Launch',
    description: 'Everything a local shop, salon, cafe, or freelancer needs to look trustworthy online.',
    features: [
      '1-page mobile-responsive website',
      'Services or menu showcase',
      'Direct contact & inquiry form',
      'Instagram, WhatsApp & social links'
    ],
    selectValue: 'Starter Landing Page (₹3,000 | 3 Days)'
  },
  {
    id: 'business',
    name: 'Business / Storefront Website',
    price: '₹4,500',
    timeline: '4–5 Days',
    badge: 'Most Popular',
    popular: true,
    description: 'Built for growing shops, bakeries, studios, and boutiques ready for daily orders.',
    features: [
      'Up to 4 custom-designed pages',
      'Product or photo gallery showcase',
      'Direct order & customer inquiry flow',
      'Google Maps & search-ready setup'
    ],
    selectValue: 'Business / Storefront Website (₹4,500 | 4–5 Days)'
  },
  {
    id: 'custom',
    name: 'Custom Brand Website',
    price: '₹6,500+',
    timeline: '5–7 Days',
    badge: 'Tailored Experience',
    description: 'A standout, multi-page brand experience tailored around your exact business workflow.',
    features: [
      'Tailored multi-page design',
      'Custom animations & interactive sections',
      'Custom booking, catalog, or order tools',
      'Full domain & launch setup support'
    ],
    selectValue: 'Custom Brand Website (₹6,500+ | 5–7 Days)'
  }
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    timing: 'Day 1',
    title: 'Pick a Style & Share Details',
    description: 'Send your logo, photos, prices, and text—no technical knowledge needed.'
  },
  {
    step: '02',
    timing: 'Days 2–3',
    title: 'Preview Your Live Site',
    description: 'Review a working test link on your phone and request any tweaks.'
  },
  {
    step: '03',
    timing: 'Days 4–5',
    title: 'Launch & Go Live',
    description: 'Approve the final site, and your business is live online.'
  }
];

export const PROJECTS: Project[] = [
  // --- TOP 5 LIVE SAMPLES (Business-Outcome Focused) ---

  // #1: Interactive Coaching Web App
  {
    id: 'ai-monk',
    title: 'ZenMonk AI',
    subtitle: 'Interactive Coaching & Practice Web App',
    description: 'Built an interactive practice platform with instant feedback and a 60-second calming guide so visitors stay focused, engaged, and confident.',
    detailedDescription: 'ZenMonk transforms practice sessions into a calm, guided online experience. Visitors receive instant, structured feedback on their responses alongside an integrated 60-second breathing guide.',
    category: 'ai-realtime',
    tags: ['Interactive Web App', 'Instant Feedback', 'Guided Timer', 'Mobile-Friendly', 'Live Website'],
    liveUrl: 'https://ai-monk-interview-app.onrender.com/',
    githubUrl: 'https://github.com/tnuislostq/ZenMonk-Mindful-AI-Interview-Mentor',
    image: '/ai-monk.png',
    fallbackImage: '/ai-monk.png',
    demoGif: '/zenmonk-interview-demo.gif',
    demoGifCaption: 'Live Preview: Interactive coaching room, instant feedback & 60-second calming timer.',
    featured: true,
    metrics: 'Instant visitor feedback & guided 60-second calming timer',
    architecture: [
      'Guided interactive practice flow built for clarity and ease of use',
      'Saves session progress across steps so visitors never lose their place',
      'Instant response check highlighting clear, actionable improvements',
      'Clean mobile-friendly layout with light and dark reading modes'
    ],
    highlights: [
      'Interactive guided practice room for visitors',
      'Instant, easy-to-read response feedback',
      'Built-in 60-second calming breathing timer',
      'Fast, live cloud-hosted web experience'
    ]
  },

  // #2: Modern B2B & Service Brand Website
  {
    id: 'vektor-cloud',
    title: 'Vektor Cloud',
    subtitle: 'Modern Service & Brand Showcase Website',
    description: 'Crafted a high-trust business website with live status cards and interactive previews to help service companies look credible and win bigger clients.',
    detailedDescription: 'Vektor Cloud gives modern businesses a sharp, trustworthy online presence. Visitors can explore service capabilities, view live performance cards, and understand complex offerings at a glance.',
    category: 'web',
    tags: ['Business Website', 'Interactive Previews', 'Modern Design', 'Fast Loading', 'Mobile-Ready'],
    liveUrl: 'https://vektorcloud.netlify.app/',
    githubUrl: 'https://github.com/tnuislostq/vektor-cloud-platform',
    image: '/vektor-cloud.png',
    fallbackImage: '/vektor-cloud.png',
    featured: true,
    metrics: 'High-trust visual presentation & interactive service previews',
    architecture: [
      'Clean, modern layout designed to build instant visitor trust',
      'Interactive preview cards that highlight key business benefits',
      'Responsive design tailored for desktop and mobile decision-makers',
      'Fast global hosting for instant page loads'
    ],
    highlights: [
      'Interactive service and status showcase',
      'Clear, structured layout for business buyers',
      'Sleek modern dark aesthetic',
      'Fast loading on every device'
    ]
  },

  // #3: Online Flower, Cake & Gift Storefront
  {
    id: 'the-daily-bouquet',
    title: 'The Daily Bouquet',
    subtitle: 'Online Flower, Cake & Gift Shop',
    description: 'Designed a complete online flower and gift storefront with a 3-step gift finder, custom bundle builder, pincode delivery checker, and live order tracking.',
    detailedDescription: 'The Daily Bouquet makes online gifting effortless on any phone or laptop. Customers can pick arrangement sizes, add custom printed greeting cards, check same-day pincode delivery, build 3-item gift bundles, and track their order status live.',
    category: 'ecommerce',
    tags: ['Online Storefront', 'Mobile-First', 'Gift Finder', 'Bundle Builder', 'Order Tracking'],
    liveUrl: 'https://the-daily-bouquet.vercel.app',
    githubUrl: 'https://github.com/tnuislostq/the-daily-bouquet',
    image: '/the-daily-bouquet.png',
    fallbackImage: '/the-daily-bouquet.png',
    featured: true,
    metrics: '3-step gift finder, custom bundles, pincode check & live order tracker',
    architecture: [
      'Mobile-first storefront designed for fast browsing and quick checkout',
      'Instant search, category filters, and delivery pincode checker',
      'Interactive custom bundle builder and printed greeting card preview',
      'Live 4-step order tracking page and printable customer receipts'
    ],
    highlights: [
      '3-step Gift Finder quiz & custom bundle builder with live totals',
      'Printed greeting card studio with Linen, Blush & Velvet themes',
      '6-digit pincode delivery checker with express dispatch countdown',
      'Live order tracking page & easy store management console'
    ]
  },

  // #4: Online Assessment & Learning Portal
  {
    id: 'asalps',
    title: 'ASALPS',
    subtitle: 'Online Skill Quiz & Learning Portal',
    description: 'Created an interactive quiz and learning portal that evaluates visitor answers and generates a personalized step-by-step improvement plan.',
    detailedDescription: 'ASALPS helps learners figure out what to study next without guesswork. Users take a quick interactive test and automatically receive a tailored roadmap matched to their strengths and gaps.',
    category: 'fullstack',
    tags: ['Custom Portal', 'Interactive Quiz', 'Personalized Plans', 'Mobile-Responsive', 'Live Hosted'],
    liveUrl: 'https://asalps-app.onrender.com',
    githubUrl: 'https://github.com/tnuislostq/ASALPS.app',
    image: '/asalps.png',
    fallbackImage: '/asalps.png',
    featured: true,
    metrics: 'Automated skill quiz & custom step-by-step plans',
    architecture: [
      'Organized question bank and user progress tracking',
      'Smart scoring that adapts to each user’s answers',
      'Clear progress summary with personalized next steps',
      'Mobile-friendly pages for studying on any screen'
    ],
    highlights: [
      'Interactive quiz flow that adapts to user answers',
      'Personalized step-by-step recommendation plan',
      'Easy question and topic management',
      'Clean, mobile-friendly interface'
    ]
  },

  // #5: Online Bakery Storefront
  {
    id: 'cake-and-crumb',
    title: 'Cake & Crumb',
    subtitle: 'Online Bakery Storefront',
    description: 'Designed a mobile-first cake catalog with custom flavor options and a 1-click order flow so customers can order straight from their phone.',
    detailedDescription: 'Cake & Crumb turns social media and local browsers into paying bakery customers. Shoppers pick cake flavors, frosting, toppings, and a custom message with instant price updates, then send their ready-to-confirm order in one tap.',
    category: 'ecommerce',
    tags: ['Online Storefront', 'Custom Cake Builder', '1-Click Order Flow', 'Mobile-First', 'Fast Checkout'],
    liveUrl: 'https://cake-and-crumbs.netlify.app',
    githubUrl: 'https://github.com/tnuislostq/bakery-website',
    image: '/cake-and-crumb.webp',
    fallbackImage: '/cake-and-crumb.png',
    demoGif: '/cake-customizer-demo.gif',
    demoGifCaption: 'Live Preview: Custom cake flavor picker, live price updates & 1-click phone order flow.',
    featured: true,
    metrics: '1-click phone order flow & live custom cake pricing',
    architecture: [
      'Visual cake customizer with instant total price calculation',
      'Shopping bag that remembers customer choices on refresh',
      '1-click order summary sent straight to WhatsApp with all details',
      'Fast-loading mobile gallery built for hungry shoppers'
    ],
    highlights: [
      'Interactive cake flavor, frosting & topping selector',
      '1-tap order button sending formatted details to WhatsApp',
      'Saved shopping bag across page refreshes',
      'Fast, appetizing mobile layout'
    ]
  },

  // --- ADDITIONAL LIVE SAMPLES ---
  {
    id: 'kinetic-fitness',
    title: 'Kinetic Fitness',
    subtitle: 'Gym & Studio Website',
    description: 'Built a high-energy landing page with membership plans, class schedules, and a trial-booking form to turn local visitors into walk-in members.',
    detailedDescription: 'Kinetic Fitness gives local gyms and fitness studios a bold, persuasive website. Visitors can compare membership tiers, check weekly class timings, meet trainers, and book a trial visit directly from their phone.',
    category: 'web',
    tags: ['Gym Website', 'Membership Plans', 'Class Schedules', 'Trial Booking Form', 'Mobile-Friendly'],
    liveUrl: 'https://kinetic-fitnesss.netlify.app',
    githubUrl: 'https://github.com/tnuislostq/kinetic-fitness',
    image: '/kinetic-fitness.webp',
    fallbackImage: '/kinetic-fitness.png',
    featured: false,
    metrics: 'Membership pricing cards, weekly schedule & trial booking form',
    architecture: [
      'Clear membership pricing matrix built for quick comparison',
      'Mobile-first navigation for visitors searching on the go',
      'Simple trial-booking form that captures new walk-in leads',
      'Fast static hosting with instant page load'
    ],
    highlights: [
      'Weekly class schedule overview',
      'Trainer profiles and specialties',
      'Clear tiered membership pricing cards',
      'High-energy dark visual style'
    ]
  },
  {
    id: 'flow-track',
    title: 'FlowTrack',
    subtitle: 'Personal Health & Cycle Calendar App',
    description: 'Built a clean, private wellness tracking web app with smart calendar forecasts, daily symptom notes, and easy-to-read health summaries.',
    detailedDescription: 'FlowTrack gives users a calm, private space to log daily wellness notes and view upcoming calendar forecasts in a clean mobile-friendly layout.',
    category: 'fullstack',
    tags: ['Wellness App', 'Smart Calendar', 'Daily Notes', 'Mobile-Friendly'],
    liveUrl: 'https://flow-track-w0md.onrender.com',
    githubUrl: 'https://github.com/tnuislostq/flow-track',
    image: '/flow-track.png',
    fallbackImage: '/flow-track.png',
    featured: false,
    metrics: 'Smart calendar predictions & daily wellness logging',
    architecture: [
      'Clear monthly calendar highlighting upcoming dates',
      'Simple daily check-in for mood and symptoms',
      'Fast, private, mobile-friendly interface'
    ],
    highlights: [
      'Automatic date forecasting from past entries',
      'Color-coded monthly calendar view',
      'Quick daily mood & symptom tracking',
      'Clean, calm, responsive design'
    ]
  },
  {
    id: 'tuko',
    title: 'TUKO',
    subtitle: 'Live Messaging & Smart Assistant App',
    description: 'Created a fast live chat web app with instant message delivery and a built-in smart helper that answers questions right inside the conversation.',
    detailedDescription: 'TUKO lets groups message each other in real time with zero page reloads, plus summon a built-in assistant directly inside the chat whenever they need quick answers.',
    category: 'ai-realtime',
    tags: ['Live Chat', 'Instant Messaging', 'Smart Helper', 'Fast Updates'],
    liveUrl: 'https://tuko-chat.onrender.com',
    githubUrl: 'https://github.com/tnuislostq/TUKO-chat-application',
    image: '/tuko.png',
    fallbackImage: '/tuko.png',
    featured: false,
    metrics: 'Instant message delivery & built-in chat assistant',
    architecture: [
      'Instant live message delivery without refreshing the page',
      'Built-in smart assistant inside chat rooms',
      'Online user status and automatic reconnect'
    ],
    highlights: [
      'Instant two-way live messaging',
      'In-chat smart assistant for quick answers',
      'Active user status indicators',
      'Smooth experience even on slower connections'
    ]
  },
  {
    id: 'sitepulse',
    title: 'SitePulse',
    subtitle: 'Website Speed & SEO Checkup Tool',
    description: 'Built an automated website checkup tool that scans any business URL and flags Google search (SEO), speed, and security improvements in seconds.',
    detailedDescription: 'SitePulse helps site owners quickly check if their pages are search-friendly, fast, and properly configured before launching or running ads.',
    category: 'fullstack',
    tags: ['SEO Checkup', 'Website Audit', 'Fast Scan', 'Google Search Ready'],
    liveUrl: 'https://sitepulse-audit.onrender.com',
    githubUrl: 'https://github.com/tnuislostq/SitePulse',
    image: '/sitepulse.png',
    fallbackImage: '/sitepulse.png',
    featured: false,
    metrics: 'Instant SEO, speed & security checkup report',
    architecture: [
      'Automated page scanner checking Google search tags and headers',
      'Built-in safeguards for reliable public scanning',
      'Clear, actionable checkup summary'
    ],
    highlights: [
      'Checks SEO tags and page readiness in seconds',
      'Verifies site security headers',
      'Fast, easy-to-read results',
      'Live cloud-hosted checkup tool'
    ]
  },
  {
    id: 'expense-splitter',
    title: 'TabMate (Expense Splitter)',
    subtitle: 'Group Bill & Trip Expense Calculator',
    description: 'Built a simple group bill-splitting tool that calculates who owes whom in seconds and reduces group payments down to the fewest transfers.',
    detailedDescription: 'TabMate takes the awkward math out of shared trips, dinners, and roommate bills by automatically simplifying payments into a clear settlement list.',
    category: 'fullstack',
    tags: ['Bill Splitter', 'Smart Math', 'Trip Planner', 'Clean UI'],
    liveUrl: 'https://expense-splitter-group-tab-tracker.onrender.com',
    githubUrl: 'https://github.com/tnuislostq/Expense-Splitter-Group-Tab-Tracker',
    image: '/expense-splitter.png',
    fallbackImage: '/expense-splitter.png',
    featured: false,
    metrics: 'Simplifies group bills into the fewest possible payments',
    architecture: [
      'Instant net balance calculation across group members',
      'Supports custom and uneven bill splits',
      'Clean, easy-to-share settlement summary'
    ],
    highlights: [
      'Automatic balance calculations',
      'Minimal payment step solver',
      'Simple transaction ledger',
      'Works cleanly on mobile phones'
    ]
  },
  {
    id: 'portfolio-html-css-js',
    title: 'DevPortfolio 1.0',
    subtitle: 'Clean Personal Landing Page',
    description: 'Designed a lightweight, ultra-fast personal showcase page with dark/light mode, smooth scroll animations, and an instant inquiry form.',
    detailedDescription: 'A clean, fast-loading single-page showcase built for instant loading on mobile connections, complete with smooth section reveals and an easy contact form.',
    category: 'web',
    tags: ['Landing Page', 'Fast Loading', 'Dark & Light Mode', 'Mobile-Friendly'],
    liveUrl: 'https://tnuislostq.github.io/portfolio-html-css-js/',
    githubUrl: 'https://github.com/tnuislostq/portfolio-html-css-js',
    featured: false,
    metrics: 'Ultra-fast page load & clean mobile presentation',
    architecture: [
      'Lightweight page structure for instant mobile loading',
      'Saved dark/light theme preference',
      'Validated inquiry form for clean leads'
    ],
    highlights: [
      'Zero bloat for instant loading on mobile data',
      'Dark and light mode toggle',
      'Responsive across phones and desktops',
      'Live hosted online'
    ]
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: 'Frontend Development',
    description: 'Building responsive, fast, and accessible user interfaces',
    skills: [
      { name: 'React', level: 'Advanced', icon: 'Atom', favorite: true },
      { name: 'Next.js', level: 'Proficient', icon: 'Layers', favorite: true },
      { name: 'Tailwind CSS', level: 'Advanced', icon: 'Palette', favorite: true },
      { name: 'JavaScript (ES6+)', level: 'Advanced', icon: 'FileCode', favorite: true },
      { name: 'TypeScript', level: 'Intermediate', icon: 'Code2', favorite: true },
      { name: 'HTML5 & CSS3', level: 'Expert', icon: 'Layout', favorite: false },
      { name: 'Bootstrap', level: 'Advanced', icon: 'Boxes', favorite: false }
    ]
  },
  {
    category: 'Backend & APIs',
    description: 'Designing resilient servers, schemas, and real-time communication',
    skills: [
      { name: 'Django', level: 'Proficient', icon: 'Server', favorite: true },
      { name: 'FastAPI', level: 'Proficient', icon: 'Zap', favorite: true },
      { name: 'Python', level: 'Advanced', icon: 'Terminal', favorite: true },
      { name: 'Flask', level: 'Proficient', icon: 'Cpu', favorite: false },
      { name: 'RESTful APIs', level: 'Advanced', icon: 'Network', favorite: true },
      { name: 'WebSockets', level: 'Proficient', icon: 'Radio', favorite: true },
      { name: 'PostgreSQL / SQL', level: 'Proficient', icon: 'Database', favorite: true }
    ]
  },
  {
    category: 'Cloud, DevOps & Tools',
    description: 'Deploying, monitoring, and maintaining production applications',
    skills: [
      { name: 'AWS (EC2, S3, IAM, Lambda)', level: 'Certified', icon: 'Cloud', favorite: true },
      { name: 'Git & GitHub', level: 'Advanced', icon: 'GitBranch', favorite: true },
      { name: 'Render & Netlify', level: 'Advanced', icon: 'Globe', favorite: true },
      { name: 'CI/CD Pipelines', level: 'Intermediate', icon: 'Workflow', favorite: false },
      { name: 'Postman & API Testing', level: 'Proficient', icon: 'CheckCircle2', favorite: false },
      { name: 'Linux / Bash', level: 'Intermediate', icon: 'Terminal', favorite: false }
    ]
  },
  {
    category: 'Languages & Core CS',
    description: 'Fundamental algorithmic thinking and data structures',
    skills: [
      { name: 'Python', level: 'Advanced', icon: 'FileCode', favorite: true },
      { name: 'JavaScript', level: 'Advanced', icon: 'Code', favorite: true },
      { name: 'SQL', level: 'Proficient', icon: 'Database', favorite: false },
      { name: 'C++', level: 'Intermediate', icon: 'Cpu', favorite: false }
    ]
  }
];

export const CERTIFICATIONS: Certificate[] = [
  {
    id: 'aws-cloud',
    title: 'AWS Cloud Practitioner',
    issuer: 'GeeksforGeeks / Amazon Web Services',
    date: '2025',
    previewUrl: 'https://media.geeksforgeeks.org/courses/certificates/89892c4aba573ffec8583cd5e1a53730.pdf',
    verifyUrl: 'https://media.geeksforgeeks.org/courses/certificates/89892c4aba573ffec8583cd5e1a53730.pdf',
    skills: ['AWS Cloud Core', 'EC2 & S3', 'IAM Security', 'Cloud Architecture', 'Billing & Cost']
  },
  {
    id: 'fullstack-bootcamp',
    title: 'Full Stack Developer Bootcamp',
    issuer: 'GeeksforGeeks',
    date: '2025',
    previewUrl: 'https://media.geeksforgeeks.org/courses/certificates/56e148fadde08a06615b087fc1457364.pdf',
    verifyUrl: 'https://media.geeksforgeeks.org/courses/certificates/56e148fadde08a06615b087fc1457364.pdf',
    skills: ['React', 'Node.js', 'Express', 'Databases', 'Full Stack Architecture']
  },
  {
    id: 'javascript-programming',
    title: 'JavaScript Programming',
    issuer: 'GeeksforGeeks',
    date: '2025',
    previewUrl: 'https://media.geeksforgeeks.org/courses/certificates/8f6aad8635816c3951992105d0da2007.pdf',
    verifyUrl: 'https://media.geeksforgeeks.org/courses/certificates/8f6aad8635816c3951992105d0da2007.pdf',
    skills: ['ES6+ Syntax', 'Asynchronous JS', 'DOM Manipulation', 'Event Loop', 'Fetch API']
  },
  {
    id: 'product-management',
    title: 'Product Management Fundamentals',
    issuer: 'GeeksforGeeks',
    date: '2025',
    previewUrl: 'https://media.geeksforgeeks.org/courses/certificates/2c21ebd113afa2e626e44e16976970d0.pdf',
    verifyUrl: 'https://media.geeksforgeeks.org/courses/certificates/2c21ebd113afa2e626e44e16976970d0.pdf',
    skills: ['User Stories', 'Agile / Scrum', 'Roadmapping', 'Feature Prioritization']
  },
  {
    id: 'soft-skills',
    title: 'Professional Soft Skills Course',
    issuer: 'GeeksforGeeks',
    date: '2025',
    previewUrl: 'https://media.geeksforgeeks.org/courses/certificates/410f8bb2ac20bc31ba332304f211bb7d.pdf',
    verifyUrl: 'https://media.geeksforgeeks.org/courses/certificates/410f8bb2ac20bc31ba332304f211bb7d.pdf',
    skills: ['Cross-functional Collaboration', 'Client Communication', 'Technical Documentation']
  },
  {
    id: 'programming-languages',
    title: 'Python Programming Language',
    issuer: 'GeeksforGeeks',
    date: '2025',
    previewUrl: 'https://media.geeksforgeeks.org/courses/certificates/29f8c0c52e6c6a6f32aa79a865bd0e39.pdf',
    verifyUrl: 'https://media.geeksforgeeks.org/courses/certificates/29f8c0c52e6c6a6f32aa79a865bd0e39.pdf',
    skills: ['Python', 'Programming Fundamentals', 'Problem Solving']
  }
];

export const EXPERIENCE_EDUCATION: ExperienceItem[] = [
  {
    id: 'exp-zynvixs',
    role: 'Junior Full-Stack Developer Intern',
    company: 'Zynvixs Pvt. Ltd.',
    period: 'Oct 2026 - Present',
    location: 'Remote',
    type: 'experience',
    description: 'Selected for a 3-month industry internship contributing to practical development tasks, scalable web applications, and AI-driven automation solutions.',
    achievements: [
      'Contributing to full-stack feature implementations, component architecture, and responsive user interfaces.',
      'Collaborating on practical development tasks including API integration, debugging, automated testing, and technical documentation.',
      'Implementing modern full-stack workflows with React, TypeScript, and backend architectures in an agile development sprint cycle.',
      'Partnering with lead engineering on component architecture, code reviews, and cross-browser responsiveness.'
    ],
    skills: ['React', 'TypeScript', 'Full-Stack Development', 'API Integrations', 'Debugging & Testing', 'Agile Workflow']
  },
  {
    id: 'exp-1',
    role: 'Junior Full-Stack Developer (Independent Projects)',
    company: 'Self-Driven Production Builds',
    period: '2024 - Present',
    location: 'Hazaribagh, Jharkhand (Remote)',
    type: 'experience',
    description: 'Architecting and deploying end-to-end web applications connecting React frontends with Python backends.',
    achievements: [
      'Built and shipped ASALPS: an adaptive competency assessment platform in Django with relational PostgreSQL models.',
      'Constructed TUKO: an ultra low-latency (<50ms) real-time WebSocket chat app with FastAPI and in-thread AI assistant.',
      'Developed Cake & Crumbs: e-commerce portal with dynamic live cake customization and WhatsApp Business API ordering.',
      'Shipped The Daily Bouquet: a Next.js 15 & TypeScript floral gifting storefront with Gift Concierge quiz, Trio Bundle Builder, pincode delivery checks, and live order tracking.',
      'Engineered Vektor Cloud: an enterprise cloud infrastructure monitoring command surface with telemetry visualization.',
      '100% production deployment track record on Vercel, Netlify, Render, and AWS.'
    ],
    skills: ['React', 'FastAPI', 'Django', 'WebSockets', 'Render', 'Netlify', 'PostgreSQL']
  },
  {
    id: 'edu-1',
    role: 'Full Stack Development Certification',
    company: 'GeeksforGeeks Bootcamp',
    period: '2024 - 2025',
    location: 'Online / Intensive',
    type: 'education',
    description: 'Comprehensive hands-on training spanning modern frontend engineering, backend microservices, and databases.',
    achievements: [
      'Completed rigorous training across JavaScript, React, RESTful architectures, and database modeling.',
      'Built multiple real-world capstone projects evaluated on code quality, testing, and deployment standards.'
    ],
    skills: ['Full Stack Architecture', 'JavaScript ES6+', 'Database Design', 'System Design Basics']
  },
  {
    id: 'edu-2',
    role: 'Programming Foundations & Algorithms',
    company: 'Career Ninja & Self-Study',
    period: '2023 - 2024',
    location: 'Jharkhand, India',
    type: 'education',
    description: 'Foundations of Data Structures, Algorithmic Problem Solving, Object-Oriented Programming, and Web Standards.',
    achievements: [
      'Certified in core programming languages and software development principles.',
      'Constructed algorithmic solutions including greedy graph traversals and cycle prediction.'
    ],
    skills: ['Python', 'JavaScript', 'Data Structures', 'Algorithms', 'SQL']
  }
];
