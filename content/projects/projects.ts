export type Project = {
  title: string;
  year: string;
  client: string;
  problem: string;
  solution: string;
  techUsed: string[];
  outcome: string;
  outcomeIsProjected: boolean;
  demoGifPath?: string;
  slug: string;
};

export const projects: Project[] = [
  {
    title: 'Auction System & Real-Time Bidding Platform',
    year: '2024–2025',
    client: 'a bidding platform client',
    problem:
      'The client needed a production auction system with real-time bidding and a backend API suite for mobile integration.',
    solution:
      'Built a Laravel-based auction platform with real-time bid handling, RESTful APIs for mobile clients, and structured backend workflows for bid management.',
    techUsed: ['Laravel', 'PHP', 'REST API', 'MySQL', 'Vue.js', 'WebSockets'],
    outcome:
      'Delivered a real-time bidding platform and API suite that supported mobile integrations and production auction workflows.',
    outcomeIsProjected: false,
    slug: 'auction-system',
  },
  {
    title: 'Laravel Logistics Management System',
    year: '2023',
    client: 'a logistics operations provider',
    problem:
      'A large-scale logistics platform required new modules, integrations, and performance improvements to support daily operations.',
    solution:
      'Customized and extended a Laravel logistics management system with additional modules, integrations, and backend performance optimizations.',
    techUsed: ['Laravel', 'PHP', 'MySQL', 'API Integration', 'Tailwind CSS'],
    outcome:
      'Provided the client with a more flexible logistics platform that supported expanded operational workflows and integrations.',
    outcomeIsProjected: false,
    slug: 'logistics-management-system',
  },
  {
    title: 'School Management System',
    year: '2024',
    client: 'an education institution',
    problem:
      'The client needed a single system to manage admissions, attendance, grading, and reporting for school administration.',
    solution:
      'Developed a full school administration platform on Laravel covering admissions, attendance tracking, grading, and reporting modules.',
    techUsed: ['Laravel', 'PHP', 'MySQL', 'Blade', 'Tailwind CSS'],
    outcome:
      'Delivered an integrated school management system that centralized key administration workflows for staff and management.',
    outcomeIsProjected: false,
    slug: 'school-management-system',
  },
  {
    title: 'Membership Registration System',
    year: '2022',
    client: 'a membership organization',
    problem:
      'The existing registration platform needed improved registration workflows and stronger data integrity controls.',
    solution:
      'Enhanced the membership registration system with workflow improvements, validation checks, and cleaner data handling.',
    techUsed: ['Laravel', 'PHP', 'MySQL', 'HTML5', 'CSS3'],
    outcome:
      'Improved the registration experience and made member data more reliable for the organization.',
    outcomeIsProjected: false,
    slug: 'membership-registration-system',
  },
  {
    title: 'Inventory & Management System',
    year: '2020–2021',
    client: 'a small business operations team',
    problem:
      'The client needed an inventory and management platform to replace manual tracking and support business workflows.',
    solution:
      'Designed and launched an inventory system with management features for stock tracking, orders, and reporting.',
    techUsed: ['Laravel', 'PHP', 'MySQL', 'jQuery', 'Bootstrap'],
    outcome:
      'Gave the client a single system to manage inventory and operations instead of relying on manual processes.',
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
