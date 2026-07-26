export type Project = {
  title: string;
  year: string;
  client: string;
  developmentTime?: string;
  problem: string;
  solution: string;
  features?: string[];
  techUsed: string[];
  outcome: string;
  outcomeIsProjected: boolean;
  demoGifPath?: string;
  liveUrl?: string;
  slug: string;
};

export const projects: Project[] = [
  {
    title: 'Auction System & Real-Time Bidding Platform',
    year: '2024–2025',
    client: 'Mikango Media',
    developmentTime: '1 month and a half',
    problem:
      'The client suffered from delayed bid processing and synchronization issues. They needed a highly concurrent platform where users could place bids in real-time without latency or race conditions during final countdowns.',
    solution:
      'Architected a robust Laravel backend leveraging WebSockets for instant bid broadcasting. Designed a scalable API consumed by mobile and web clients, ensuring data integrity under high traffic.',
    features: [
      'Real-time WebSocket broadcasting for live bid updates',
      'Anti-sniping logic and dynamic countdown extensions',
      'High-concurrency database transaction handling',
      'Secure RESTful API suite for seamless mobile app integration',
      'Automated winner notification and invoicing workflow'
    ],
    techUsed: ['Laravel', 'PHP', 'REST API', 'MySQL', 'Vue.js', 'WebSockets'],
    outcome:
      'Successfully launched a zero-latency bidding platform that handled live auctions smoothly, completely eliminating the previous synchronization pain points.',
    outcomeIsProjected: false,
    liveUrl: 'https://system.belauctions.com/login',
    slug: 'auction-system',
  },
  {
    title: 'Laravel Logistics Management System (Loadmasta)',
    year: '2023',
    client: 'Mikango Media',
    developmentTime: '2 months',
    problem:
      'Logistics operations were bottlenecked by fragmented tracking and manual dispatching. The client needed a centralized dashboard to track fleets, manage dispatch logic, and generate complex operational reports.',
    solution:
      'Customized and heavily extended a large-scale Laravel logistics architecture, building new custom modules for dispatch, route assignment, and real-time status reporting.',
    features: [
      'Centralized dispatch and fleet tracking dashboard',
      'Role-based access control (RBAC) for drivers, managers, and admins',
      'Automated generation of operational manifests and invoices',
      'Third-party API integrations for live mapping and notifications',
      'Optimized backend queries to handle millions of historical shipment records'
    ],
    techUsed: ['Laravel', 'PHP', 'MySQL', 'API Integration', 'Tailwind CSS'],
    outcome:
      'Unified the logistics pipeline into a single source of truth, drastically reducing manual dispatch errors and saving the team countless hours per week.',
    outcomeIsProjected: false,
    liveUrl: 'https://app.loadmasta.com/login',
    slug: 'logistics-management-system',
  },
  {
    title: 'HunarFlow Learning Management System',
    year: '2023–Present',
    client: 'Own Product',
    developmentTime: '7 days',
    problem:
      'Traditional LMS platforms lacked intelligent student support, leaving instructors overwhelmed with repetitive questions and making the learning experience feel static.',
    solution:
      'Developed a custom LMS from the ground up that integrates AI chatbot features natively, acting as a 24/7 intelligent tutor for students while managing standard LMS operations.',
    features: [
      'Context-aware AI Chatbot tailored to specific course curriculums',
      'Dynamic video hosting and course progress tracking',
      'Automated grading algorithms for quizzes and assignments',
      'Comprehensive instructor dashboard for analytics and student management',
      'Secure payment gateway integration for course enrollment'
    ],
    techUsed: ['Laravel', 'React', 'AI Integration', 'MySQL', 'API Design'],
    outcome:
      'Launched a modern, automated educational hub that reduces instructor workload via AI while providing students with instant, intelligent tutoring.',
    outcomeIsProjected: false,
    liveUrl: 'https://lms.hunarflow.com/login',
    slug: 'hunarflow-lms',
  },
  {
    title: 'Infinix Calculator',
    year: '2023–Present',
    client: 'Own Product',
    developmentTime: '15 days',
    problem:
      'Users frequently search for highly specific, complex professional calculators, but existing tools were slow, cluttered with ads, or poorly optimized for search engines.',
    solution:
      'Engineered a lightning-fast, utility-based web application with a heavy focus on Core Web Vitals, semantic HTML, and dynamic server-side rendering for optimal SEO.',
    features: [
      'Suite of 20+ specialized calculators (financial, health, mathematical)',
      'Sub-second page loads leveraging Next.js server-side rendering',
      'Dynamic schema markup and meta tags for aggressive SEO ranking',
      'Fully responsive, ad-free user interface built with Tailwind CSS',
      'Complex client-side mathematical algorithms executing instantly'
    ],
    techUsed: ['Next.js', 'React', 'Tailwind CSS', 'SEO Optimization'],
    outcome:
      'Achieved first-page Google rankings for highly competitive keywords, driving massive organic traffic through pure technical SEO and performance optimization.',
    outcomeIsProjected: false,
    liveUrl: 'https://infinixcalculator.com/',
    slug: 'infinix-calculator',
  },
  {
    title: 'School Management System',
    year: '2024',
    client: 'Educational Institution',
    developmentTime: '20 days',
    problem:
      'The school was drowning in paperwork. Admissions, daily attendance, and report cards were managed in disparate spreadsheets, leading to data loss and massive administrative overhead.',
    solution:
      'Built a comprehensive Laravel portal covering the entire student lifecycle, replacing physical paperwork with automated digital workflows and one-click reporting.',
    features: [
      'Digital admissions workflow with document upload and verification',
      'Biometric-ready daily attendance tracking module',
      'Automated report card generation based on term weightages',
      'Parent-teacher communication portal and SMS notifications',
      'Financial module for fee collection and receipt generation'
    ],
    techUsed: ['Laravel', 'PHP', 'MySQL', 'Blade', 'Tailwind CSS'],
    outcome:
      'Digitized the entire campus operation, eliminating data silos and allowing administrators to generate complex term reports in seconds instead of weeks.',
    outcomeIsProjected: false,
    slug: 'school-management-system',
  },
  {
    title: 'Membership Registration System',
    year: '2022',
    client: 'Membership Organization',
    developmentTime: '10 days',
    problem:
      'The organization suffered from a high drop-off rate during registration due to a clunky UI, and their database was filled with duplicate or invalid member records.',
    solution:
      'Overhauled the entire registration flow, implementing strict server-side validation, multi-step forms for better UX, and automated data sanitization.',
    features: [
      'Frictionless multi-step registration wizard',
      'Real-time email and phone number verification',
      'Automated deduplication algorithms for legacy member data',
      'Admin dashboard for approving and managing member statuses',
      'Exportable filtering and reporting for member analytics'
    ],
    techUsed: ['Laravel', 'PHP', 'MySQL', 'HTML5', 'CSS3'],
    outcome:
      'Increased successful registrations significantly while ensuring 100% data integrity in the member database.',
    outcomeIsProjected: false,
    slug: 'membership-registration-system',
  },
  {
    title: 'Inventory & Management System',
    year: '2020–2021',
    client: 'Small Business Operations',
    developmentTime: '1 month',
    problem:
      'The business frequently oversold items or ran out of stock unexpectedly because their inventory tracking was entirely manual and disconnected from their sales channels.',
    solution:
      'Developed a robust, centralized inventory management system that synchronized stock levels in real-time, providing low-stock alerts and comprehensive sales reporting.',
    features: [
      'Real-time stock deduction and inventory synchronization',
      'Automated low-stock threshold alerts and PO generation',
      'Barcode scanning integration for warehouse check-ins',
      'Profit and loss reporting based on FIFO inventory valuation',
      'Supplier management and purchase history tracking'
    ],
    techUsed: ['Laravel', 'PHP', 'MySQL', 'jQuery', 'Bootstrap'],
    outcome:
      'Eliminated stockouts and overselling, giving the business owner complete, real-time visibility into their warehouse operations and profitability.',
    outcomeIsProjected: false,
    slug: 'inventory-management-system',
  },
];

export function getProjectSlugs() {
  return projects.map((project) => project.slug);
}

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}
