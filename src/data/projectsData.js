export const PROJECTS = [
  {
    id: 'kero-luxe', title: 'Kero Luxe', subtitle: 'Full-Stack E-Commerce Platform',
    description: 'A production-grade e-commerce platform built solo from zero. JWT authentication, role-based access control, admin analytics dashboard, and a fully responsive UI.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT', 'Tailwind CSS'],
    highlights: ['JWT auth + RBAC (admin / customer roles)', 'Admin dashboard with real-time analytics', 'Product browsing with search/filtering, cart, checkout', 'Order notifications + purchase-verified reviews', 'Fully responsive design'],
    github: 'https://github.com/kyrollos10520', live: null, featured: true, accentColor: '#FF6B2B', tag: 'FEATURED',
  },
  {
    id: 'nti-ecommerce', title: 'NTI E-Commerce', subtitle: 'Laravel Full-Stack Platform',
    description: 'A complete e-commerce platform built with PHP and Laravel. Secure RESTful APIs, optimized MySQL schema, MVC architecture.',
    stack: ['PHP', 'Laravel', 'MySQL', 'MVC', 'RESTful API'],
    highlights: ['Product management, cart, and payment integration', 'Secure RESTful APIs with authentication', 'Optimized MySQL databases', 'Clean MVC architecture'],
    github: 'https://github.com/kyrollos10520', live: null, featured: true, accentColor: '#B070FF', tag: 'BACKEND',
  },
  {
    id: 'solar-pricing', title: 'Solar Pricing Engine', subtitle: 'Renewable Energy Calculator — Energetic',
    description: 'A specialized pricing engine for a renewable energy platform. Handles location inputs, Egyptian electricity tier logic, PSH-based solar sizing, and ROI estimation.',
    stack: ['React', 'NestJS', 'Redux'],
    highlights: ['Customer input handling: location, bills, system type', 'Egyptian electricity pricing tier logic', 'Solar sizing via PSH formulas', 'Cost estimation and ROI modules'],
    github: null, live: null, featured: false, accentColor: '#00C8FF', tag: 'INTERNSHIP',
  },
  {
    id: 'job-tracker', title: 'Job Tracker', subtitle: 'React + Vite Application',
    description: 'A clean React app to manage and monitor job applications through their full pipeline. Component-based architecture and clean UI.',
    stack: ['React', 'Vite', 'JavaScript', 'CSS'],
    highlights: ['Track applications through full pipeline', 'Component-based architecture', 'Built with React + Vite'],
    github: 'https://github.com/kyrollos10520/Job_Tracker', live: null, featured: false, accentColor: '#00FF9D', tag: 'PROJECT',
  },
  {
    id: 'ecommerce-store', title: 'E-Commerce Store', subtitle: 'Next.js Storefront',
    description: 'A modern e-commerce storefront built with Next.js and TypeScript, exploring server-rendered product pages and a type-safe frontend.',
    stack: ['Next.js', 'TypeScript', 'React'],
    highlights: ['Server-rendered product pages', 'Type-safe components with TypeScript', 'Built on the Next.js App Router'],
    github: 'https://github.com/kyrollos10520/e-commerce-store', live: null, featured: false, accentColor: '#FF6B2B', tag: 'PROJECT',
  },
  {
    id: 'taskflow', title: 'Taskflow', subtitle: 'Task Management App',
    description: 'A task and workflow management tool for organizing work into trackable stages.',
    stack: ['JavaScript', 'HTML', 'CSS'],
    highlights: ['Organize tasks into stages', 'Clean, focused UI', 'Built as a personal productivity project'],
    github: 'https://github.com/kyrollos10520/Taskflow', live: null, featured: false, accentColor: '#00C8FF', tag: 'PROJECT',
  },
  {
    id: 'socialapp', title: 'SocialApp', subtitle: 'React + Vite Social Platform',
    description: 'A social-network-style application exploring feeds, profiles, and interactive UI patterns with React.',
    stack: ['React', 'Vite', 'JavaScript'],
    highlights: ['Feed and profile UI patterns', 'Component-driven architecture', 'Built with React + Vite'],
    github: 'https://github.com/kyrollos10520/SocialApp', live: null, featured: false, accentColor: '#B070FF', tag: 'PROJECT',
  },
  {
    id: 'foodics-internship', title: 'Foodics Frontend Internship — Batch 2', subtitle: 'Foodics Folks · Team Project',
    description: 'Frontend work built during the Foodics Folks internship (2026, Frontend Batch 2), developed alongside the internship team.',
    stack: ['React', 'JavaScript', 'HTML', 'CSS'],
    highlights: ['Real production-level frontend features', 'Agile, team-based development workflow', 'Built during direct client work with SNO Gelato'],
    github: 'https://github.com/nasserahmed009/foodics-internship-2026-FE-batch2', live: null, featured: false, accentColor: '#00FF9D', tag: 'INTERNSHIP',
  },
]

export const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured)
