export { projects } from './projects';
export type { Project } from './projects';
export { formatExperienceDate } from './experience-dates.mjs';

// Single source of truth for every real fact on the site.
// Replaces the old app/datas/files.js, app/datas/data.js, and root data/index.js.

export const profile = {
  name: 'Eyob Hailu',
  role: 'Senior Full Stack Developer',
  location: 'Jefferson City, Missouri, United States',
  education:
    'Currently enrolled at Lincoln University (Missouri); B.Sc. in Computer Science, Hawassa University',
  resumeUrl: '/eyob-hailu-cv.pdf',
  email: 'eyobhailu246@gmail.com',
  phone: '+15736165023',
  github: 'https://github.com/Eyobhailu24',
  linkedin:
    'https://www.linkedin.com/in/eyob-hailu-58b240202/',
  responseTime: 'Usually within 24 hours',
  bio: "I'm a Senior Full Stack Developer building thoughtful interfaces, reliable APIs, and connected applications. My work spans web and mobile platforms, reusable developer tools, and AI-assisted research. After earning my B.Sc. in Computer Science at Hawassa University, I continued my education at Lincoln University in Missouri, where I now work as a Graduate Assistant. I build tools to collect and share agricultural research data, explore computer-vision models, and develop ways to connect research with sensors and software. I enjoy turning complex ideas into clear, useful products.",
} as const;

export const navItems = [
  { name: 'About', href: '#about' },
  { name: 'Education', href: '#education' },
  { name: 'Certificates', href: '#certificates' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Contact', href: '#contact' },
] as const;

export type EducationItem = {
  institution: string;
  degree?: string;
  status: 'Currently enrolled' | 'Completed';
  period?: string;
};

export const education: EducationItem[] = [
  {
    institution: 'Lincoln University (Missouri)',
    status: 'Currently enrolled',
    // Enrollment confirmed by Eyob; program and dates have not been provided.
  },
  {
    degree: 'B.Sc. in Computer Science',
    institution: 'Hawassa University',
    status: 'Completed',
  },
];

export const skills = [
  { name: 'React.js', level: 90 },
  { name: 'Next.js', level: 90 },
  { name: 'Node.js', level: 89 },
  { name: 'Hono', level: 89 },
  { name: 'Tailwind CSS', level: 85 },
  { name: 'Flutter', level: 78 },
  { name: 'Express.js' },
  { name: 'MongoDB' },
  { name: 'Drizzle ORM' },
  { name: 'Socket.io' },
  { name: 'Django' },
  { name: 'REST APIs' },
  { name: 'NextAuth' },
  { name: 'Context API' },
  { name: 'React Native' },
  { name: 'Python' },
  { name: 'FastAPI' },
  { name: 'PostgreSQL' },
  { name: 'TypeScript' },
  { name: 'PyTorch' },
  { name: 'Computer Vision' },
  { name: 'shadcn/ui' },
  { name: 'Dokploy' },
  { name: 'Coolify' },
  { name: 'AWS S3' },
  { name: 'AWS Lambda' },
  { name: 'OAuth' },
  { name: 'Git' },
  { name: 'GitHub' },
] as const;

export const services = [
  {
    title: 'Frontend Engineering',
    description:
      'Building responsive, accessible interfaces with React and Next.js.',
  },
  {
    title: 'Backend Development',
    description:
      'Designing efficient APIs and server-side logic with Node.js and Hono.',
  },
  {
    title: 'Mobile Development',
    description:
      'Building cross-platform mobile apps with React Native, Expo, and Flutter.',
  },
  {
    title: 'UI Engineering',
    description:
      'Crafting clean, responsive layouts and design systems with Tailwind CSS.',
  },
  {
    title: 'Database & ORM',
    description:
      'Modeling reliable data flows with PostgreSQL, MongoDB, and Drizzle ORM.',
  },
  {
    title: 'Realtime & APIs',
    description:
      'Building real-time features and integrations with Socket.io and REST APIs.',
  },
] as const;

export type ExperienceItem = {
  id: number;
  role: string;
  company: string;
  kind:
    | 'Professional experience'
    | 'Internship'
    | 'Graduate assistantship';
  startDate: string;
  endDate: string | null;
  location: string;
  highlights: string[];
  stack: string[];
};

export const experience: ExperienceItem[] = [
  {
    id: 4,
    role: 'Graduate Assistant',
    company: 'Lincoln University',
    kind: 'Graduate assistantship',
    startDate: '2026-08-17',
    endDate: null,
    location: 'Jefferson City, Missouri, United States',
    highlights: [
      'Build and use AGR Survey to collect agricultural measurements, organize dated observations, import notebook/CSV data, and share findings through reports and document/spreadsheet exports.',
      'Develop AI-assisted research workflows for measurement analysis, group comparisons, note search, and retrieval of reference documents with source citations.',
      'Explore object-detection models through YOLO26 Vision Studio, combining a React dashboard with FastAPI inference, saved experiments, evaluation, and benchmarking tools.',
      'Develop web applications and APIs while investigating future connections between research datasets, computer vision, sensors, and connected applications.',
    ],
    stack: [
      'Next.js',
      'React',
      'TypeScript',
      'Python',
      'FastAPI',
      'PostgreSQL',
      'AI SDK',
      'Ultralytics',
      'PyTorch',
      'Google APIs',
    ],
  },
  {
    id: 3,
    role: 'Senior Full-Stack Developer',
    company: 'E and B Business Consultancy',
    kind: 'Professional experience',
    startDate: '2026-02',
    endDate: '2026-08',
    location: 'Addis Ababa, Ethiopia',
    highlights: [
      'Contributed to a B2B car dealership platform, a charity website, and a property management website.',
      'Built web applications using Next.js, Hono, Django, and NestJS, with shadcn/ui for the interfaces.',
      'Worked with cloud services and application deployment using AWS S3, AWS Lambda, Hostinger, Dokploy, and Coolify.',
    ],
    stack: [
      'Next.js',
      'Hono',
      'Django',
      'NestJS',
      'shadcn/ui',
      'AWS S3',
      'AWS Lambda',
      'Hostinger',
      'Dokploy',
      'Coolify',
    ],
  },
  {
    id: 2,
    role: 'Full-Stack Developer',
    company: 'Muyalogy',
    kind: 'Internship',
    startDate: '2025-12',
    endDate: '2026-01',
    location: 'Addis Ababa, Ethiopia',
    highlights: [
      'Contributed to building a full ERP system from scratch using Next.js and Hono.',
      'Developed frontend features with Next.js and backend APIs with Hono.',
      "Used Cloudflare's S3-compatible storage for files and OpenAPI for API specifications and documentation.",
    ],
    stack: [
      'Next.js',
      'Hono',
      'Cloudflare Storage',
      'OpenAPI',
    ],
  },
  {
    id: 1,
    role: 'Mid-Level Developer',
    company: 'Abugida Robotics',
    kind: 'Internship',
    startDate: '2024-11',
    endDate: '2024-12',
    location: 'Addis Ababa, Ethiopia',
    highlights: [
      'Connected an Arduino device to a Flutter app over Bluetooth using a Bluetooth module and flutter_bluetooth_serial.',
      'Programmed temperature sensing and fan/heater control, streaming device status to the app in real time.',
      'Built a responsive interface for average, minimum, and maximum temperatures and live device status; debugged data parsing and optimized incoming updates.',
    ],
    stack: [
      'Flutter',
      'Arduino',
      'Bluetooth',
      'flutter_bluetooth_serial',
    ],
  },
];

export type Tool = {
  id: number;
  name: string;
  logo?: string;
  wordmark?: string;
};

export const tools: Tool[] = [
  {
    id: 1,
    name: 'Cloudinary',
    logo: '/cloud.svg',
    wordmark: '/cloudName.svg',
  },
  {
    id: 2,
    name: 'Appwrite',
    logo: '/app.svg',
    wordmark: '/appName.svg',
  },
  {
    id: 3,
    name: 'Hostinger',
    logo: '/host.svg',
    wordmark: '/hostName.svg',
  },
  {
    id: 4,
    name: 'Stream',
    logo: '/s.svg',
    wordmark: '/streamName.svg',
  },
  {
    id: 5,
    name: 'Docker',
    logo: '/dock.svg',
    wordmark: '/dockerName.svg',
  },
  { id: 6, name: 'Dokploy' },
  { id: 7, name: 'Coolify' },
  { id: 8, name: 'AWS S3' },
  { id: 9, name: 'AWS Lambda' },
  { id: 10, name: 'Stripe' },
];
