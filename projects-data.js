/**
 * Portfolio Data Source - Umair Siddique
 * Software Engineer & Full-Stack Developer
 * University of Engineering and Technology (UET) Lahore
 */

const portfolioData = {
  developer: {
    name: "Umair Siddique",
    title: "Software Engineering Student & Full-Stack Developer",
    education: "BS Software Engineering, UET Lahore (2025 - 2029)",
    availability: "Open for Software Engineering Roles & Freelance",
    location: "Lahore, Pakistan (Available Worldwide / Remote)",
    email: "umairsiddiquese@gmail.com",
    github: "https://github.com/UmairSiddique-SE",
    linkedin: "https://www.linkedin.com/in/umair-siddique-6029bb375",
    upwork: "https://www.upwork.com/freelancers/~019ece93023d118804",
    whatsapp: "https://wa.me/923016767262",
    web3FormsAccessKey: "0709cad2-ca0d-49cf-b557-544fd38174b4",
    formspreeUrl: ""
  },

  about: {
    terminalCode: `interface SoftwareEngineer {
  name: string;
  degree: 'BS Software Engineering';
  institution: 'UET Lahore';
  status: 'Open for Engineering Roles & Freelance';
  coreLanguages: string[];
  architecture: {
    frontend: string[];
    backend: string[];
    databases: string[];
  };
  featuredSystems: string[];
}

const engineer: SoftwareEngineer = {
  name: 'Umair Siddique',
  degree: 'BS Software Engineering',
  institution: 'UET Lahore',
  status: 'Open for Engineering Roles & Freelance',
  coreLanguages: ['TypeScript', 'JavaScript', 'Python', 'C++', 'Dart', 'SQL'],
  architecture: {
    frontend: ['React', 'Next.js', 'Tailwind CSS', 'Flutter'],
    backend: ['Node.js', 'NestJS', 'Flask', 'REST APIs'],
    databases: ['PostgreSQL', 'MongoDB', 'Cloud Firestore', 'Prisma']
  },
  featuredSystems: [
    'MeterPro Electricity Utility (Flutter + Cloud Sync)',
    'HisabPro Finance Web App (Flask + MongoDB + PWA)',
    'SchoolOS Multi-School SaaS (Next.js + NestJS + Postgres)'
  ]
};

console.log('Building resilient software architectures that solve real problems.');`,

    summary: "Software Engineering student at UET Lahore building practical full-stack applications, backend APIs, and cloud-connected products. Interested in clean architecture, secure data handling, and reliable user experiences.",

    disciplines: [
      { name: "Data Structures & Algorithms", icon: "fa-solid fa-tree", desc: "Efficient algorithm design, complexity analysis, and problem-solving" },
      { name: "Object-Oriented Design (OOP)", icon: "fa-solid fa-cubes", desc: "Modular, extensible software design and SOLID architectural patterns" },
      { name: "Database Systems & Modeling", icon: "fa-solid fa-database", desc: "Normalized relational schemas (PostgreSQL) and flexible document stores (MongoDB)" },
      { name: "RESTful API Architecture", icon: "fa-solid fa-network-wired", desc: "Stateless, secure endpoints with JWT authentication and strict input validation" },
      { name: "Cloud & Serverless Systems", icon: "fa-solid fa-cloud", desc: "Continuous deployment with Vercel, Firebase Cloud Functions, and edge delivery" }
    ],

    education: {
      degree: "BS in Software Engineering",
      institution: "University of Engineering and Technology (UET), Lahore",
      duration: "2025 - 2029",
      status: "Undergraduate Student",
      focus: "Computer Science Foundations, Software Architecture, Full-Stack Engineering"
    }
  },

  // Minimalist & Clean Tech Matrix
  techMatrix: [
    {
      category: "languages",
      title: "Core Languages",
      icon: "fa-solid fa-code",
      badge: "Core Fundamentals",
      items: [
        { name: "TypeScript", role: "Primary", icon: "fa-solid fa-shield", desc: "Type-safe robust web and backend architectures" },
        { name: "JavaScript (ESNext)", role: "Expertise", icon: "fa-brands fa-js", desc: "Asynchronous I/O, DOM manipulation, modern runtimes" },
        { name: "Python", role: "Backend & ML", icon: "fa-brands fa-python", desc: "Flask services, data scripts & backend logic" },
        { name: "C / C++", role: "Academic Core", icon: "fa-solid fa-microchip", desc: "Data structures, memory pointers, algorithms & OOP" },
        { name: "Dart", role: "Cross-Platform", icon: "fa-solid fa-cube", desc: "Mobile & web application engineering with Flutter" },
        { name: "SQL", role: "Relational", icon: "fa-solid fa-database", desc: "Relational queries, ACID transactions, complex joins" }
      ]
    },
    {
      category: "frontend",
      title: "Frontend Engineering",
      icon: "fa-solid fa-layer-group",
      badge: "UI / UX Architecture",
      items: [
        { name: "React", role: "Primary", icon: "fa-brands fa-react", desc: "Component lifecycle, custom hooks, reactive state" },
        { name: "Next.js", role: "Production", icon: "fa-solid fa-globe", desc: "App router, SSR, static generation, API routes" },
        { name: "Tailwind CSS", role: "Modern Styling", icon: "fa-solid fa-wind", desc: "Custom design tokens, dark mode, responsive layouts" },
        { name: "HTML5 & CSS3", role: "Web Standards", icon: "fa-brands fa-html5", desc: "Semantic structure, modern CSS variables, glassmorphism" },
        { name: "Flutter", role: "Mobile / Web", icon: "fa-solid fa-mobile-screen-button", desc: "High-performance cross-platform client applications" }
      ]
    },
    {
      category: "backend",
      title: "Backend & Systems",
      icon: "fa-solid fa-server",
      badge: "Server-Side & APIs",
      items: [
        { name: "Node.js & Express", role: "Runtime", icon: "fa-brands fa-node-js", desc: "Scalable REST APIs, custom middleware, async operations" },
        { name: "NestJS", role: "Enterprise", icon: "fa-solid fa-network-wired", desc: "Modular architecture, dependency injection, TypeScript" },
        { name: "Python / Flask", role: "Lightweight", icon: "fa-solid fa-bolt", desc: "Microservices, session handling, PDF statement generation" },
        { name: "RESTful API Design", role: "Standard", icon: "fa-solid fa-route", desc: "Resource modeling, HTTP status conventions, pagination" },
        { name: "Cloud Functions", role: "Serverless", icon: "fa-solid fa-cloud-bolt", desc: "Event-driven background compute & OTP handling" }
      ]
    },
    {
      category: "database",
      title: "Databases & Cloud",
      icon: "fa-solid fa-database",
      badge: "Storage & Infrastructure",
      items: [
        { name: "PostgreSQL", role: "RDBMS", icon: "fa-solid fa-database", desc: "Relational modeling, indexing, foreign keys, schema migrations" },
        { name: "MongoDB", role: "NoSQL", icon: "fa-solid fa-leaf", desc: "Document storage, aggregation queries, schema validation" },
        { name: "Cloud Firestore", role: "Real-Time", icon: "fa-solid fa-fire", desc: "Live synchronization, offline cache, cloud security rules" },
        { name: "Prisma ORM", role: "Data Layer", icon: "fa-solid fa-link", desc: "Type-safe database client and declarative migrations" },
        { name: "Git & GitHub", role: "VCS", icon: "fa-brands fa-git-alt", desc: "Version control, branching workflows, pull requests" },
        { name: "Vercel & Firebase", role: "Deployment", icon: "fa-solid fa-cloud-arrow-up", desc: "Edge deployment, environment configuration, hosting" }
      ]
    }
  ],

  projects: [
    {
      id: "meterpro-official",\n      previewImage: "https://image.thum.io/get/width/1200/crop/720/noanimate/https://meterpro-official.web.app/",\n      previewImage: "https://image.thum.io/get/width/1200/crop/720/noanimate/https://meterpro-official.web.app/",
      title: "MeterPro - Electricity Utility System",
      category: "mobile",
      categories: ["all", "mobile", "fullstack"],
      categoryLabel: "Flutter & Firebase",
      status: "live",
      statusLabel: "Live Production",
      featured: true,
      tagline: "A production utility app for tracking electricity consumption, estimating tariff bills, and cloud synchronization.",
      description: "A production-grade mobile and web utility built with Flutter and Firebase. Features custom 6-digit email OTP verification, Cloud Firestore real-time synchronization, Google ML Kit OCR integration for camera-based meter readings, and Firebase Cloud Functions for server-side OTP dispatch and validation.",
      technologies: ["Dart", "Flutter", "Firebase Auth", "Cloud Firestore", "Cloud Functions", "Google ML Kit"],
      stats: { platform: "Cross-Platform Mobile/Web", hosting: "Firebase Hosting", status: "Live in Production" },
      imageGradient: "linear-gradient(135deg, #f59e0b 0%, #d97706 50%, #1e1b4b 100%)",
      icon: "activity",
      liveUrl: "https://meterpro-official.web.app/",
      highlights: [
        "Secure Firebase Authentication with custom 6-digit server-verified email OTP",
        "Real-time Cloud Firestore synchronization with offline persistence",
        "Google ML Kit vision API integration for automated meter counter capture",
        "Serverless Firebase Cloud Functions for backend security and transaction logic"
      ]
    },
    {
      id: "personal-expense-tracker",\n      previewImage: "https://image.thum.io/get/width/1200/crop/720/noanimate/https://hisabpro-app.vercel.app/",\n      previewImage: "https://image.thum.io/get/width/1200/crop/720/noanimate/https://hisabpro-app.vercel.app/",
      title: "HisabPro — Personal Finance Platform",
      category: "web",
      categories: ["all", "web", "fullstack"],
      categoryLabel: "Full-Stack Web App",
      status: "live",
      statusLabel: "Live on Vercel",
      featured: true,
      tagline: "A personal finance platform for tracking spending, understanding cash flow and organizing financial records.",
      description: "A robust full-stack personal finance and expense management platform built with Python (Flask) and MongoDB. Features secure password hashing with account recovery, dynamic date-range income and expense tracking, visual trend breakdowns, automated PDF report generation using ReportLab, and Progressive Web App (PWA) offline support.",
      technologies: ["Python", "Flask", "MongoDB", "JavaScript (ES6+)", "ReportLab PDF", "Vercel"],
      stats: { platform: "Full-Stack Web / PWA", hosting: "Vercel Serverless", status: "Active & Deployed" },
      imageGradient: "linear-gradient(135deg, #10b981 0%, #06b6d4 50%, #1e1b4b 100%)",
      icon: "shopping-bag",
      liveUrl: "https://hisabpro-app.vercel.app/",
      highlights: [
        "Dynamic multi-category income and expense tracking with interactive analytics",
        "Automated financial PDF statement generation engine using ReportLab",
        "Secure user authentication with salted password hashing and session guards",
        "Progressive Web App (PWA) architecture deployed to Vercel edge infrastructure"
      ]
    },
    {
      id: "schoolos",\n      previewImage: "https://image.thum.io/get/width/1200/crop/720/noanimate/https://schoolos.click/",\n      previewImage: "https://image.thum.io/get/width/1200/crop/720/noanimate/https://schoolos.click/",
      title: "SchoolOS - School Management System",
      category: "web",
      categories: ["all", "web", "fullstack"],
      categoryLabel: "Multi-School ERP & SaaS",
      status: "live",
      statusLabel: "Live on schoolos.click",
      featured: true,
      tagline: "A complete school management platform that brings school administration, academics, attendance, fees, and student records into one system.",
      description: "SchoolOS is a web-based, multi-school ERP platform built to simplify day-to-day school operations. It includes a Super Admin platform for managing school applications and tenants, role-based access for school administrators, teachers, and students, and core academic and administrative workflows. Built with Next.js, TypeScript, NestJS, PostgreSQL, and Prisma.",
      technologies: ["Next.js", "TypeScript", "NestJS", "PostgreSQL", "Prisma ORM", "Tailwind CSS"],
      stats: { platform: "Multi-School Web ERP", hosting: "Vercel", status: "Live" },
      imageGradient: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #1e1b4b 100%)",
      icon: "layers",
      liveUrl: "https://schoolos.click/",
      highlights: [
        "Centralized Super Admin controls for school applications and platform management",
        "Multi-tenant structure with role-based access for school administrators, teachers, and students",
        "School operations covering student records, attendance, fees, and academic workflows",
        "Modern full-stack architecture using Next.js, NestJS, PostgreSQL, and Prisma"
      ]
    },
    {
      id: "umair-mobile",\n      previewImage: "https://image.thum.io/get/width/1200/crop/720/noanimate/https://app.umairmobile.workers.dev/",\n      previewImage: "https://image.thum.io/get/width/1200/crop/720/noanimate/https://app.umairmobile.workers.dev/",
      title: "Umair Mobile - Smartphone E-Commerce Store",
      category: "web",
      categories: ["all", "web", "fullstack"],
      categoryLabel: "Next.js E-Commerce",
      status: "live",
      statusLabel: "Live on Cloudflare",
      featured: true,
      tagline: "A modern smartphone shopping platform with product discovery, brand browsing, comparison-focused experiences, and responsive storefront design.",
      description: "Umair Mobile is a full-stack smartphone e-commerce platform built with Next.js 16, React, TypeScript, and Tailwind CSS. The storefront includes a searchable product catalogue, brand directory, interactive product spotlights, and a phone finder experience. Its data layer uses PostgreSQL with Drizzle ORM, and the application is deployed on Cloudflare Workers.",
      technologies: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "PostgreSQL", "Drizzle ORM", "Cloudflare Workers"],
      stats: { platform: "Full-Stack E-Commerce Web App", database: "PostgreSQL + Drizzle ORM", hosting: "Cloudflare Workers", status: "Live" },
      imageGradient: "linear-gradient(135deg, #365314 0%, #84a83d 48%, #172554 100%)",
      icon: "shopping-bag",
      liveUrl: "https://app.umairmobile.workers.dev/",
      highlights: [
        "Responsive smartphone storefront built with Next.js 16 and React 19",
        "Product discovery with brand browsing, interactive spotlights, and a phone finder",
        "PostgreSQL data layer managed with Drizzle ORM",
        "Production deployment on Cloudflare Workers",
        "Source code maintained in a private GitHub repository"
      ]
    },
    {
      id: "premium-laptop-store",\n      previewImage: "https://image.thum.io/get/width/1200/crop/720/noanimate/https://umair-laptop.vercel.app/",\n      previewImage: "https://image.thum.io/get/width/1200/crop/720/noanimate/https://umair-laptop.vercel.app/",
      title: "Umair Laptop - Laptop & PC E-Commerce Store",
      category: "web",
      categories: ["all", "web", "fullstack"],
      categoryLabel: "Laptop E-Commerce",
      status: "live",
      statusLabel: "Live on Vercel",
      featured: true,
      tagline: "A premium computing and hardware storefront for discovering and configuring laptops, desktops, monitors, GPUs, and accessories.",
      description: "Umair Laptop is a full-stack e-commerce storefront built with Next.js 16, React 19, TypeScript, and Tailwind CSS v4. It features a multi-brand hardware catalogue with advanced filters, configurable product options, an interactive AI setup advisor, wishlist and product comparison tools, multi-currency shopping, and an order tracking experience. PostgreSQL with Drizzle ORM can be enabled for persistent order and review data.",
      technologies: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4", "PostgreSQL", "Drizzle ORM", "Vercel"],
      stats: { platform: "Full-Stack E-Commerce Web App", database: "PostgreSQL + Drizzle ORM (optional)", hosting: "Vercel", status: "Live" },
      imageGradient: "linear-gradient(135deg, #0f172a 0%, #2563eb 55%, #06b6d4 100%)",
      icon: "laptop",
      liveUrl: "https://umair-laptop.vercel.app/",
      highlights: [
        "Multi-brand catalogue with live search and filters across 30+ hardware products",
        "Custom-to-order product configurator with real-time pricing",
        "AI Setup Advisor for matching hardware to user needs",
        "Wishlist, side-by-side product comparison, and 8-currency switcher",
        "Checkout experience with regional shipping and duties plus order tracking",
        "Optional PostgreSQL persistence powered by Drizzle ORM"
      ]
    }
  ],

  engineeringProcess: [
    {
      step: "01",
      title: "Architecture & Data Modeling",
      description: "Defining normalized database schemas, entity relationships, and type-safe API contracts (OpenAPI/REST) before writing production code.",
      icon: "sitemap",
      tag: "Design Phase"
    },
    {
      step: "02",
      title: "Type-Safe & Modular Implementation",
      description: "Building decoupled, maintainable modules adhering to OOP and SOLID principles using TypeScript, React, Node.js, and Python.",
      icon: "code",
      tag: "Development"
    },
    {
      step: "03",
      title: "Security, Validation & Edge Cases",
      description: "Implementing strict input sanitization, JWT/OTP authentication, role guards, and comprehensive error handling across every endpoint.",
      icon: "shield-halved",
      tag: "Verification"
    },
    {
      step: "04",
      title: "Cloud Deployment & Optimization",
      description: "Packaging and deploying to production platforms (Vercel & Firebase) with automated build validation, asset optimization, and live monitoring.",
      icon: "rocket",
      tag: "Production"
    }
  ],

  certifications: [
    {
      id: "hp-life-ai-beginners",
      title: "AI for Beginners",
      credentialType: "Certificate of Completion",
      issuer: "HP LIFE | HP Foundation",
      recipient: "Umair Siddique",
      date: "October 30, 2026",
      serialNumber: "1150de91-bfa2-47b9-9eb6-95f300f35d14",
      signatory: "Michele Malejki (Executive Director, HP Foundation)",
      pdfUrl: "assets/hp-ai-certificate.pdf",
      previewUrl: "assets/hp-ai-certificate.svg",
      status: "Verified Credential",
      description: "Comprehensive course on core artificial intelligence concepts, machine learning foundations, enterprise data applications, and ethical implications."
    },
    {
      id: "hp-life-cybersecurity",
      title: "Introduction to Cybersecurity Awareness",
      credentialType: "Certificate of Completion",
      issuer: "HP LIFE | HP Foundation",
      recipient: "Umair Siddique",
      date: "November 1, 2026",
      serialNumber: "e6e28d4e-6ab5-4891-8de6-1a103adb8e1c",
      signatory: "Michele Malejki (Executive Director, HP Foundation)",
      pdfUrl: "assets/hp-cybersecurity-certificate.pdf",
      previewUrl: "assets/hp-cybersecurity-certificate.svg",
      status: "Verified Credential",
      description: "Specialized training covering modern cybersecurity attack vectors, threat analysis, data privacy principles, and defense-in-depth protocols for safeguarding cloud systems and sensitive digital assets."
    },
    {
      id: "hp-life-datascience",
      title: "Data Science & Analytics",
      issuer: "HP Foundation (via HP LIFE)",
      credentialId: "hp-life-datascience-2026-umair",
      pdfUrl: "assets/hp-datascience-certificate.pdf",
      previewUrl: "assets/hp-datascience-certificate.svg",
      status: "Verified Credential",
      description: "Data analysis pipelines, statistical modeling, visualization techniques, and machine learning fundamentals for business intelligence and data-driven decision making."
    }
  ]
};

// Aliases for compatibility
portfolioData.howIWork = portfolioData.engineeringProcess;

