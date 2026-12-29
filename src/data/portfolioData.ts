export interface DevProject {
  id: string
  title: string
  subtitle: string
  category: string
  url: string
  hostBadge: string
  shortDescription: string
  fullDescription: string
  highlights: string[]
  techStack: string[]
  accentFrom: string
  accentTo: string
  previewImage: string
  year: string
}

export interface VideoServiceCard {
  id: string
  title: string
  style: string
  aspect: '16:9' | '9:16'
  description: string
  deliverables: string[]
  watchUrl: string
  watchLabel: string
  accent: string
}

export interface TimelineItem {
  id: number
  org: string
  role: string
  meta: string
  tag: string
  period: string
  icon: 'graduation' | 'school' | 'code' | 'film'
}

export interface CapabilityCard {
  id: string
  name: string
  category: 'Web Development' | 'Video Production' | 'Visual Craft'
  level: string
  description: string
  tags: string[]
}

export const PROFILE = {
  fullName: 'Muhammad Riefky Rahmana',
  firstName: 'Riefky',
  email: 'riefkyrahmana35@gmail.com',
  location: 'Malang, East Java, Indonesia',
  headlineRole: 'Video Editor & Web Developer',
  heroTagline:
    'Building modern web applications and crafting high-impact video edits — focused on clarity, smooth motion, and measurable results.',
  aboutBio:
    'I am an Informatics Engineering Education student at Universitas Negeri Malang working across web development and video post-production. I design and build responsive web applications while crafting structured, cinematic edits tailored to elevate brands, events, and digital products.',
  images: {
    heroBackground: '/images/hero-beach-sunset.jpg',
    heroSubject: '/images/hero-subject.png',
    portraitMain: '/images/portrait-main.png',
  },
  socials: [
    {
      id: 'github',
      name: 'GitHub',
      handle: '@rfkyrhmnz',
      label: 'Repositories & Code',
      url: 'https://github.com/rfkyrhmnz',
    },
    {
      id: 'instagram',
      name: 'Instagram',
      handle: '@zrfkyyy_',
      label: 'Visuals & Updates',
      url: 'https://www.instagram.com/zrfkyyy_?bqrl=aHJvMWMxOXhnczN3&utm_source=qr',
    },
    {
      id: 'tiktok',
      name: 'TikTok',
      handle: '@rfkyrhmnz',
      label: 'Short-Form Edits',
      url: 'https://www.tiktok.com/@rfkyrhmnz?_r=1&_t=ZS-9CbT5Kry8cG',
    },
  ],
}

export const DEV_PROJECTS: DevProject[] = [
  {
    id: 'um-expo-campus',
    title: 'UM Expo Campus',
    subtitle: 'Interactive Campus Discovery Portal',
    category: 'Web Application',
    url: 'https://um-expo-campus.vercel.app/',
    hostBadge: 'Vercel',
    shortDescription:
      'An interactive digital guide introducing 10 faculties and 80 academic programs at Universitas Negeri Malang, featuring personalized onboarding and mascot-led navigation.',
    fullDescription:
      'UM Expo Campus ("Temukan Jalurmu di UM") is a dedicated campus showcase portal built to help prospective students explore 10 faculties and 80 study programs at Universitas Negeri Malang through an engaging, responsive web experience.',
    highlights: [
      'Guided onboarding flow with personalized visitor greeting and interactive campus mascot',
      'Structured directory covering 10 faculties and 80 academic programs',
      'Fully responsive layout optimized for fast loading on mobile and desktop',
    ],
    techStack: ['Interactive Web', 'Responsive UI', 'Frontend Architecture', 'Vercel'],
    accentFrom: '#2563eb',
    accentTo: '#f59e0b',
    previewImage: '/images/project-um-expo.png',
    year: '2026',
  },
  {
    id: 'zibbwash',
    title: 'ZibbWash Laundry',
    subtitle: 'Pickup Delivery & Live Order Tracking Platform',
    category: 'Full-Stack Web App',
    url: 'https://u2xn3n0xo9bu-production-rcd9byjp.us-central1.suga.run/',
    hostBadge: 'Cloud Production',
    shortDescription:
      'A full-stack laundry service web platform with doorstep pickup up to 3 km, real-time step-by-step order tracking, transparent weight-based pricing, and loyalty stamps.',
    fullDescription:
      'ZibbWash is a production full-stack web application designed to modernize everyday laundry services. Customers can schedule pickup, monitor every processing stage live from courier pickup through delivery, view weight-based pricing, and collect loyalty stamps.',
    highlights: [
      'Real-time order progress tracker covering pickup, weighing, washing, drying, folding, and delivery',
      'Transparent weight-based billing calculation and digital 10-stamp loyalty rewards',
      'Cloud-deployed full-stack architecture running in production',
    ],
    techStack: ['Full-Stack Web', 'Live Order Tracking', 'Service Platform', 'Cloud Run'],
    accentFrom: '#0e7490',
    accentTo: '#38bdf8',
    previewImage: '/images/project-suga.png',
    year: '2026',
  },
  {
    id: 'rack-and-route',
    title: 'Rack & Route',
    subtitle: '3D Computer Networking Learning Simulator',
    category: '3D Web Simulation',
    url: 'https://rack-and-route.vercel.app/',
    hostBadge: 'Vercel',
    shortDescription:
      'An interactive 3D educational simulation for Informatics students — design data center topologies, configure IP addressing, secure VLANs, and troubleshoot network incidents.',
    fullDescription:
      'Rack & Route is a browser-based 3D computer networking simulation tailored for Informatics Engineering education. Users step into the role of a data center architect to build topologies across ISP, Router, Switch, and Server nodes while solving structured networking missions.',
    highlights: [
      'Interactive 3D topology simulation rendered directly inside the browser',
      'Hands-on missions covering IP addressing, routing, VLAN security, and incident troubleshooting',
      'Multi-chapter progression system across 4 chapters and 12 guided levels',
    ],
    techStack: ['3D Simulation', 'WebGL / GDevelop', 'Networking Education', 'Vercel'],
    accentFrom: '#06b6d4',
    accentTo: '#3b82f6',
    previewImage: '/images/project-rack-route.png',
    year: '2026',
  },
]

export const VIDEO_PRODUCTION_CARDS: VideoServiceCard[] = [
  {
    id: 'short-form-social',
    title: 'Short-Form Social & Reels',
    style: '9:16 Vertical · High-Retention Pacing',
    aspect: '9:16',
    description:
      'Fast-paced vertical edits engineered for TikTok and Instagram Reels — combining beat-synced transitions, kinetic typography, clean audio mixing, and strong visual hooks.',
    deliverables: ['TikTok & Reels', 'Kinetic Typography', 'Sound Design'],
    watchUrl: 'https://www.tiktok.com/@rfkyrhmnz?_r=1&_t=ZS-9CbT5Kry8cG',
    watchLabel: 'Watch on TikTok',
    accent: 'from-slate-900 via-blue-950 to-blue-700',
  },
  {
    id: 'commercial-brand',
    title: 'Brand & Promotional Edits',
    style: '16:9 Widescreen · Color & Motion',
    aspect: '16:9',
    description:
      'Polished promotional videos and product showcases featuring balanced color grading, seamless motion overlays, and clear narrative structure tailored for client campaigns.',
    deliverables: ['Color Grading', 'Motion Overlays', 'Brand Storytelling'],
    watchUrl: 'https://www.instagram.com/zrfkyyy_?bqrl=aHJvMWMxOXhnczN3&utm_source=qr',
    watchLabel: 'View on Instagram',
    accent: 'from-slate-900 via-indigo-950 to-sky-700',
  },
  {
    id: 'event-aftermovie',
    title: 'Event Recaps & Aftermovies',
    style: '16:9 Cinema · Dynamic Storytelling',
    aspect: '16:9',
    description:
      'Energetic event highlights and campus or organization aftermovies built around rhythmic speed-ramps, match cuts, and atmospheric soundscapes.',
    deliverables: ['Speed Ramping', 'Match Cuts', 'Atmospheric Audio'],
    watchUrl: '#contact',
    watchLabel: 'Request Showreel',
    accent: 'from-slate-900 via-cyan-950 to-teal-700',
  },
]

export const EDUCATION_TIMELINE: TimelineItem[] = [
  {
    id: 1,
    org: 'Universitas Negeri Malang',
    role: 'Informatics Engineering Education (Pendidikan Teknik Informatika)',
    meta: 'State University of Malang · East Java',
    tag: 'Undergraduate',
    period: '2024 – Present',
    icon: 'graduation',
  },
  {
    id: 2,
    org: 'SMA Negeri 1 Tuban',
    role: 'Social Sciences (IPS)',
    meta: 'Tuban · East Java',
    tag: 'High School',
    period: '2021 – 2024',
    icon: 'school',
  },
]

export const EXPERTISE_TIMELINE: TimelineItem[] = [
  {
    id: 1,
    org: 'Web Application Development',
    role: 'Frontend & Full-Stack Web Engineering',
    meta: 'React · TypeScript · Responsive UI · Cloud Deployment',
    tag: 'Development',
    period: 'Active',
    icon: 'code',
  },
  {
    id: 2,
    org: 'Video Editing & Post-Production',
    role: 'Visual Storytelling, Pacing & Motion Graphics',
    meta: 'Color Grading · Kinetic Overlays · Short-Form & Event Edits',
    tag: 'Post-Production',
    period: 'Active',
    icon: 'film',
  },
]

export const CAPABILITY_CARDS: CapabilityCard[] = [
  {
    id: 'web-engineering',
    name: 'Modern Web Development',
    category: 'Web Development',
    level: 'Production Ready',
    description:
      'End-to-end development of fast, responsive web portals, business platforms, and interactive digital products built with clean, maintainable architecture.',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Vite & Vercel'],
  },
  {
    id: 'interactive-ui',
    name: 'Interactive UI & Motion',
    category: 'Visual Craft',
    level: 'Specialty',
    description:
      'Fluid scroll choreography, responsive layouts, modal workflows, and subtle micro-interactions that elevate user engagement without sacrificing speed.',
    tags: ['Framer Motion', 'Responsive Design', 'UI Architecture', 'Performance'],
  },
  {
    id: 'video-editing',
    name: 'Video Editing & Pacing',
    category: 'Video Production',
    level: 'Core Craft',
    description:
      'Structured editing for commercial promos, short-form social content, and event recaps with precise rhythm, color balance, and clean audio layering.',
    tags: ['Storytelling', 'Beat Sync', 'Color Grading', 'Audio Mixing'],
  },
  {
    id: 'motion-graphics',
    name: 'Motion Graphics & Overlays',
    category: 'Visual Craft',
    level: 'Post-Production',
    description:
      'Custom typography animations, transitions, and visual overlays designed to give video campaigns and web experiences a distinct, modern polish.',
    tags: ['Kinetic Text', 'Compositing', 'Transitions', 'Visual Identity'],
  },
]
