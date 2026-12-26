// All portfolio content lives here, so text and links can be updated without touching layout code.
import inventorySite from '../assets/work/inventory-site.jpg';
import inventoryDashboard from '../assets/work/inventory-dashboard.jpg';
import elysianSite from '../assets/work/elysian-site.jpg';
import neuralTerminal from '../assets/work/neural-terminal.jpg';
import adadiSite from '../assets/work/adadihealth-site.jpg';
import profilePhoto from '../assets/profile.jpg';

// The profile photograph. Set to null to fall back to the monogram frame.
export const PROFILE_PHOTO: string | null = profilePhoto;

export const PROFILE = {
  name: 'Blen Bizuayehu',
  initials: 'BB',
  role: 'Full-Stack Developer',
  summary:
    'I build and improve real-world web applications end to end: React interfaces, Node.js and Django APIs, MongoDB and PostgreSQL data, and the authentication, roles and permissions that keep them safe.',
  links: {
    github: 'https://github.com/BlenBizuayehu',
    linkedin: 'https://www.linkedin.com/in/blen-bizuayehu-6b6933296/',
    telegram: 'https://t.me/blen_2213',
  },
};

export interface Shot {
  label: string;
  src: string;
  url: string; // address shown in the browser frame
}

export interface Project {
  id: string;
  index: string;
  title: string;
  kind: string;
  tagline: string;
  description: string;
  highlights: string[];
  stack: string[];
  shots: Shot[];
  liveUrl?: string;
  githubUrl?: string;
  accent: string; // CSS colour used for this project's details
  note?: string;
}

export const PERSONAL_PROJECTS: Project[] = [
  {
    id: 'inventory',
    index: '01',
    title: 'Inventory Management System',
    kind: 'Full-stack web application',
    tagline: 'A working stock, sales and purchasing system for a lubricants distributor, with a public catalogue and a live visitor demo.',
    description:
      'Multi-shop inventory for a TotalEnergies lubricants distributor: a public product website on the front, and behind it the system the business runs on. Stock moves through stores and shops in batches; sales, purchases, credit and transfers all update the same ledger, so reports always agree.',
    highlights: [
      'Products, prices, stores, shops, suppliers and customers',
      'Sales and purchase invoices, customer credit and payments',
      'Stock transfers with corrections and batch tracking',
      'Inventory, sales and profit reports',
      'Role-based access for owners, admins and staff',
      'One-click visitor demo on an isolated, resettable workspace with server-side restrictions',
    ],
    stack: ['React', 'JavaScript', 'Node.js', 'Express', 'MongoDB', 'JWT', 'Vite'],
    shots: [
      { label: 'Public website', src: inventorySite, url: 'inventory-management-ten-green.vercel.app' },
      { label: 'Dashboard', src: inventoryDashboard, url: 'inventory-management-ten-green.vercel.app/owner/dashboard' },
    ],
    liveUrl: 'https://inventory-management-ten-green.vercel.app/',
    githubUrl: 'https://github.com/BlenBizuayehu/Inventory-Management',
    accent: '#ff5d5d',
    note: 'Dashboard view shows the demo’s sample business.',
  },
  {
    id: 'elysian',
    index: '02',
    title: 'Elysian Hotel Management System',
    kind: 'Hotel website + management suite',
    tagline: 'A boutique hotel website with the complete management system behind it.',
    description:
      'Guests browse rooms and book on the public site; staff run the hotel from a management suite. A booking made on the website appears at the front desk, and every visitor gets a private demo workspace that expires on its own.',
    highlights: [
      'Reservations, check-in and check-out, guest profiles',
      'Room board, housekeeping tasks and maintenance status',
      'Staff, shifts and rota, inventory and services',
      'Occupancy and revenue reports',
      'AI assistant that answers questions from live hotel data (Gemini)',
      'Private, self-expiring demo workspace for every visitor',
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Gemini API', 'Tailwind CSS'],
    shots: [
      { label: 'Guest website', src: elysianSite, url: 'hotel-management-system-n5yt.vercel.app' },
    ],
    liveUrl: 'https://hotel-management-system-n5yt.vercel.app/',
    githubUrl: 'https://github.com/BlenBizuayehu/HotelManagementSystem',
    accent: '#c9a24f',
  },
  {
    id: 'neural',
    index: '03',
    title: 'Neural: AI Terminal',
    kind: 'AI-powered desktop terminal',
    tagline: 'A terminal that turns plain English into shell commands, explains errors and suggests fixes.',
    description:
      'A desktop terminal built with Rust and Tauri, with a React interface. Describe what you want and it proposes the command, streams the output, explains failures and offers a fix. The browser demo runs commands in a simulated, read-only sandbox with live AI responses.',
    highlights: [
      'Natural language to shell commands, with safety warnings',
      'Real-time output streaming and command history',
      'AI error analysis with suggested fixes',
      'Detects the project type (Node, Python, Rust, Django)',
      'Automatic secret redaction in output',
      'Local history and preferences in SQLite',
    ],
    stack: ['Rust', 'Tauri', 'React', 'JavaScript', 'SQLite', 'AI APIs'],
    shots: [
      { label: 'Browser demo', src: neuralTerminal, url: 'neural-test-5zun.vercel.app' },
    ],
    liveUrl: 'https://neural-test-5zun.vercel.app/',
    githubUrl: 'https://github.com/BlenBizuayehu/neuralTest',
    accent: '#8b8cf7',
  },
];

export interface CompanyProject {
  title: string;
  company: string;
  kind: string;
  description: string;
  contribution: { title: string; detail: string }[];
  stack: string[];
  shot: Shot;
  liveUrl: string;
}

export const COMPANY_PROJECTS: CompanyProject[] = [
  {
    title: 'AdadiHealth',
    company: 'Adadiko',
    kind: 'Healthcare management platform',
    description:
      'A connected-care platform for Ethiopia: patients find care and book visits, and facilities manage patients, clinical records, nursing, staff and payments. I work on it as a developer in the company’s engineering team.',
    contribution: [
      { title: 'Access control', detail: 'Moved clinical, finance and admin modules to capability-based, facility-scoped roles.' },
      { title: 'Patient privacy', detail: 'Locked medical records and prescriptions down to the right roles.' },
      { title: 'Nursing & wards', detail: 'Built patient allocation, nurse shifts, ward management and handovers.' },
      { title: 'Patient care', detail: 'Records, appointments, doctor workflows and medical histories.' },
      { title: 'Staff & facilities', detail: 'Staff onboarding with facility role assignment and administration.' },
      { title: 'Lab, pharmacy & finance', detail: 'Lab orders, pharmacy workflows, billing and payment integrity.' },
      { title: 'Platform features', detail: 'Notifications, messaging, multilingual support and wellness content.' },
      { title: 'Reliability', detail: 'Recovered the database migration history and added Django, Vitest and React Testing Library tests.' },
    ],
    stack: ['Django', 'Django REST Framework', 'Python', 'PostgreSQL', 'JWT', 'React', 'TypeScript', 'Vitest'],
    shot: { label: 'Public website', src: adadiSite, url: 'adadihealth.adadiko.com' },
    liveUrl: 'https://adadihealth.adadiko.com/',
  },
];

export interface SmallProject {
  title: string;
  description: string;
  stack: string[];
  liveUrl?: string;
  githubUrl: string;
}

export const MORE_PROJECTS: SmallProject[] = [
  {
    title: 'SafeView',
    description: 'My final-year graduation project. It watches videos as they play and blurs them the moment explicit content appears, in Chrome and on Android, using an AI model that runs locally so nothing leaves the device.',
    stack: ['Python', 'FastAPI', 'PyTorch', 'TypeScript', 'Flutter'],
    githubUrl: 'https://github.com/BlenBizuayehu/SafeView',
  },
  {
    title: 'Qemer Student Registration',
    description: 'Course booking with a public registration site, an admin dashboard and a REST backend.',
    stack: ['React', 'Node.js', 'JavaScript'],
    liveUrl: 'https://qemer-registration-frontend.vercel.app/',
    githubUrl: 'https://github.com/BlenBizuayehu/qemer_registration_frontend',
  },
];

// Each skill lists the projects (ids above, or 'adadi') where it is actually used.
export interface SkillGroup {
  title: string;
  blurb: string;
  skills: { name: string; used: string[] }[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Frontend',
    blurb: 'Responsive interfaces, design systems and state that stays predictable.',
    skills: [
      { name: 'React', used: ['inventory', 'elysian', 'neural', 'adadi'] },
      { name: 'JavaScript', used: ['inventory', 'neural'] },
      { name: 'TypeScript', used: ['elysian', 'adadi'] },
      { name: 'HTML & CSS', used: ['inventory', 'elysian', 'neural', 'adadi'] },
      { name: 'Tailwind CSS', used: ['elysian'] },
      { name: 'Responsive UI/UX', used: ['inventory', 'elysian', 'neural', 'adadi'] },
    ],
  },
  {
    title: 'Backend',
    blurb: 'REST APIs, business rules and services that keep data consistent.',
    skills: [
      { name: 'Node.js', used: ['inventory', 'elysian'] },
      { name: 'Express', used: ['inventory', 'elysian'] },
      { name: 'Python', used: ['adadi'] },
      { name: 'Django & DRF', used: ['adadi'] },
      { name: 'REST API design', used: ['inventory', 'elysian', 'adadi'] },
      { name: 'Rust & Tauri', used: ['neural'] },
    ],
  },
  {
    title: 'Data',
    blurb: 'Document and relational databases, migrations and integrity.',
    skills: [
      { name: 'MongoDB', used: ['inventory', 'elysian'] },
      { name: 'PostgreSQL', used: ['adadi'] },
      { name: 'SQLite', used: ['neural'] },
      { name: 'Schema migrations', used: ['adadi'] },
    ],
  },
  {
    title: 'Security & access',
    blurb: 'Who can see and do what, enforced on the server.',
    skills: [
      { name: 'JWT authentication', used: ['inventory', 'elysian', 'adadi'] },
      { name: 'Role-based access', used: ['inventory', 'elysian', 'adadi'] },
      { name: 'Capability permissions', used: ['adadi'] },
      { name: 'Demo isolation', used: ['inventory', 'elysian'] },
    ],
  },
  {
    title: 'AI & integrations',
    blurb: 'Useful AI features wired into real products.',
    skills: [
      { name: 'Gemini API', used: ['elysian'] },
      { name: 'LLM-powered tools', used: ['neural', 'elysian'] },
      { name: 'Third-party APIs', used: ['elysian', 'neural'] },
    ],
  },
  {
    title: 'Delivery',
    blurb: 'Testing, shipping and fixing things in production.',
    skills: [
      { name: 'Git & GitHub', used: ['inventory', 'elysian', 'neural', 'adadi'] },
      { name: 'Vercel & Render', used: ['inventory', 'elysian', 'neural'] },
      { name: 'Jest & Vitest', used: ['inventory', 'adadi'] },
      { name: 'Production debugging', used: ['inventory', 'elysian', 'adadi'] },
    ],
  },
];

export const PROJECT_NAMES: Record<string, string> = {
  inventory: 'Inventory',
  elysian: 'Elysian',
  neural: 'Neural',
  adadi: 'AdadiHealth',
};
