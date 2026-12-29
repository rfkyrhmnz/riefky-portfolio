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

export interface VideoEditItem {
  id: string
  title: string
  category: string
  format: 'Reel' | 'IGTV'
  description: string
  tags: string[]
  instagramUrl: string
  embedUrl: string
  thumbnail?: string
  previewVideo?: string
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
  category: 'Web Development' | 'Motion & VFX' | 'Visual Craft'
  level: string
  description: string
  tags: string[]
}

export interface ProgrammingLanguage {
  id: 'javascript' | 'typescript' | 'python' | 'html' | 'css'
  name: string
  focus: string
}

export const PROGRAMMING_LANGUAGES: ProgrammingLanguage[] = [
  { id: 'javascript', name: 'JavaScript', focus: 'Web & Interactive Apps' },
  { id: 'typescript', name: 'TypeScript', focus: 'Type-Safe Frontend' },
  { id: 'python', name: 'Python', focus: 'Automation & Backend' },
  { id: 'html', name: 'HTML5', focus: 'Semantic Markup' },
  { id: 'css', name: 'CSS3', focus: 'Responsive Styling' },
]

export const PROFILE = {
  fullName: 'Muhammad Riefky Rahmana',
  firstName: 'Riefky',
  email: 'riefkyrahmana35@gmail.com',
  location: 'Malang, East Java, Indonesia',
  headlineRole: 'Motion VFX Editor & Web Developer',
  heroTagline:
    'Web developer and motion VFX editor building clean web applications and high-energy AMV/GMV visual edits.',
  aboutBio:
    'I am an Informatics Engineering Education student at Universitas Negeri Malang working in web development and motion VFX editing. On the engineering side, I build responsive web applications; on the creative side, I craft AMV and GMV edits in Adobe After Effects and Alight Motion with dynamic motion graphics, visual effects compositing, and rhythmic velocity flow.',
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
      'An interactive 3D educational simulation for Informatics students to design data center topologies, configure IP addresses, secure VLANs, and solve network incidents.',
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

export const VIDEO_EDITS: VideoEditItem[] = [
  {
    id: 'cod-gmv',
    title: 'Call of Duty GMV Edit',
    category: 'GMV · Motion VFX',
    format: 'Reel',
    description:
      'Game music video edit combining dynamic 3D camera sweeps, beat-synced transitions, velocity flow, and crisp visual effects compositing.',
    tags: ['GMV', 'After Effects', '3D Camera', 'Beat Sync'],
    instagramUrl:
      'https://www.instagram.com/reel/DbySj0eAhKj/?bqrl=MWx1ajd4cXgzanRxaA==',
    embedUrl: 'https://www.instagram.com/reel/DbySj0eAhKj/embed/',
    thumbnail: '/images/video-edit-1.jpg',
    previewVideo: '/videos/preview-1.mp4',
    accent: 'from-slate-900 via-blue-950 to-sky-700',
  },
  {
    id: 'kinetic-text-gmv',
    title: 'Kinetic Typography GMV',
    category: 'GMV · Text Motion',
    format: 'Reel',
    description:
      'High-energy gaming music video combining bold animated typography, beat-synced text transitions, directional blur, and punchy gameplay cuts.',
    tags: ['GMV', 'After Effects', 'Kinetic Typography', 'Beat Sync'],
    instagramUrl:
      'https://www.instagram.com/reel/C1ejH_frBGR/?knvt=MWtlMGdwNGNoM25yZw==',
    embedUrl: 'https://www.instagram.com/reel/C1ejH_frBGR/embed/',
    thumbnail: '/images/video-edit-2.jpg',
    previewVideo: '/videos/preview-2.mp4',
    accent: 'from-slate-950 via-amber-950 to-yellow-700',
  },
  {
    id: 'sunset-kinetic-amv',
    title: 'Atmospheric AMV & Kinetic Lyrics',
    category: 'AMV · Kinetic Motion',
    format: 'Reel',
    description:
      'Story-driven animated edit combining warm golden color grading, atmospheric bloom overlays, and smooth kinetic typography synced to the track.',
    tags: ['AMV', 'Alight Motion', 'Kinetic Text', 'Color Grading'],
    instagramUrl:
      'https://www.instagram.com/reel/DbtRP0GSaxw/?fqnt=MWc1MTlxMWhnNGlkbg==',
    embedUrl: 'https://www.instagram.com/reel/DbtRP0GSaxw/embed/',
    thumbnail: '/images/video-edit-3.jpg',
    previewVideo: '/videos/preview-3.mp4',
    accent: 'from-slate-900 via-orange-950 to-amber-600',
  },
  {
    id: 'freefire-gmv',
    title: 'Free Fire Montage GMV',
    category: 'GMV · Impact & VFX',
    format: 'IGTV',
    description:
      'Action-packed Free Fire gameplay montage featuring sharp headshot sync, red glow impact overlays, velocity ramping, and energetic transitions.',
    tags: ['GMV', 'Alight Motion', 'Gameplay Montage', 'Impact VFX'],
    instagramUrl:
      'https://www.instagram.com/tv/CYXZbnepCY3/?jplx=NDhzbDhjNTBxczBk',
    embedUrl: 'https://www.instagram.com/tv/CYXZbnepCY3/embed/',
    thumbnail: '/images/video-edit-4.jpg',
    previewVideo: '/videos/preview-4.mp4',
    accent: 'from-slate-950 via-indigo-950 to-blue-700',
  },
  {
    id: 'workshop-kulit-jagung',
    title: 'Corn Husk Craft Workshop Recap',
    category: 'Event Recap · Film Overlay',
    format: 'Reel',
    description:
      'Community workshop recap for UM BBM 2026 in Purworejo Village, edited with warm double-exposure blends, vintage film grain overlays, and smooth narrative pacing.',
    tags: ['Event Recap', 'Film Overlay', 'Double Exposure', 'UM BBM 2026'],
    instagramUrl:
      'https://www.instagram.com/reel/Da9iYxIPcZ2/?knvt=cWo5NTlhNGozd2R3',
    embedUrl: 'https://www.instagram.com/reel/Da9iYxIPcZ2/embed/',
    thumbnail: '/images/video-edit-5.jpg',
    previewVideo: '/videos/preview-5.mp4',
    accent: 'from-amber-950 via-stone-900 to-orange-800',
  },
  {
    id: 'workshop-tiedye',
    title: 'Tie-Dye Workshop Motion Recap',
    category: 'Event Recap · Motion Graphics',
    format: 'Reel',
    description:
      'Creative community recap video for the Purworejo TPQ tie-dye tote bag workshop, styled with layered social-card motion graphics and smooth camera transitions.',
    tags: ['Event Recap', 'Motion Graphics', 'UI Card Animation', 'UM BBM 2026'],
    instagramUrl:
      'https://www.instagram.com/reel/DbCsYL6Pdzw/?jplx=MWxsb2NxYTN2NndqZA==',
    embedUrl: 'https://www.instagram.com/reel/DbCsYL6Pdzw/embed/',
    thumbnail: '/images/video-edit-6.jpg',
    previewVideo: '/videos/preview-6.mp4',
    accent: 'from-slate-900 via-amber-900 to-rose-900',
  },
  {
    id: 'sign-system-proker',
    title: 'Sign System Project Aftermovie',
    category: 'Documentary · Motion VFX',
    format: 'Reel',
    description:
      'Closing KKN UM BBM 2026 documentary capturing the village road sign installation, enhanced with glowing directional motion graphics, dynamic masks, and rhythmic cuts.',
    tags: ['Documentary', 'Motion VFX', 'Masking & Overlays', 'UM BBM 2026'],
    instagramUrl:
      'https://www.instagram.com/reel/DbXPdYnPUah/?bqrl=ajV5M3hqbmljMWR2',
    embedUrl: 'https://www.instagram.com/reel/DbXPdYnPUah/embed/',
    thumbnail: '/images/video-edit-7.jpg',
    previewVideo: '/videos/preview-7.mp4',
    accent: 'from-sky-950 via-blue-900 to-slate-900',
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
    org: 'Motion Graphics & VFX Editing',
    role: 'AMV, GMV & Visual Effects Compositing',
    meta: 'Adobe After Effects · Alight Motion · Velocity Flow · VFX',
    tag: 'Motion VFX',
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
    id: 'amv-gmv-editing',
    name: 'AMV & GMV Editing',
    category: 'Motion & VFX',
    level: 'Core Craft',
    description:
      'High-impact anime and gaming music video edits crafted in Adobe After Effects and Alight Motion with frame-accurate beat sync, smooth velocity curves, and energetic pacing.',
    tags: ['After Effects', 'Alight Motion', 'AMV & GMV', 'Velocity & Beat Sync'],
  },
  {
    id: 'motion-vfx',
    name: 'Motion Graphics & VFX Compositing',
    category: 'Motion & VFX',
    level: 'Specialty',
    description:
      'Custom kinetic typography, UI card animations, glow overlays, directional blurs, and layered compositing built in After Effects and Alight Motion.',
    tags: ['After Effects', 'Alight Motion', 'Kinetic Typography', 'VFX Compositing'],
  },
]
