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
  mockupType: 'expo' | 'suga' | 'rack'
  year: string
}

export interface VideoEditSlot {
  id: string
  title: string
  style: string
  duration: string
  aspect: '16:9' | '9:16'
  description: string
  tags: string[]
  status: 'coming-soon' | 'live'
  videoUrl?: string
  accent: string
}

export interface TimelineItem {
  id: number
  org: string
  role: string
  meta: string
  tag: string
  period: string
  icon: 'code' | 'layers' | 'globe' | 'film' | 'sparkles' | 'sliders'
}

export interface SkillCard {
  id: string
  name: string
  category: 'Development' | 'Video Editing' | 'Motion & UI'
  level: string
  description: string
  tags: string[]
}

export interface GuestComment {
  id: string
  name: string
  message: string
  date: string
  avatarUrl?: string
}

export const PROFILE = {
  fullName: 'Muhammad Riefky Rahmana',
  firstName: 'Riefky',
  headlineRole: 'Video Editor & Developer',
  heroTagline:
    'Memadukan ritme visual sinematik dengan rekayasa web interaktif — membangun pengalaman digital yang hidup, responsif, dan penuh detail animasi.',
  aboutBio:
    'Sebagai seorang Video Editor dan Developer, aku fokus menggabungkan visual storytelling yang sinematik dengan pengembangan web modern. Bukan cuma fungsional, tapi juga menghadirkan interaksi, transisi, dan overlay yang terasa hidup di setiap frame.',
  // Foto asli Muhammad Riefky Rahmana & tema sunset pantai
  images: {
    heroBackground: '/images/hero-beach-sunset.jpg',
    heroSubject: '/images/hero-subject.png',
    portraitMain: '/images/portrait-main.png',
    portraitAlter: '/images/portrait-alter.png',
    trailEditing: '/images/hero-beach-sunset.jpg',
    trailCoding: '/images/portrait-main.png',
  },
  socials: [
    {
      id: 'github',
      name: 'GitHub',
      handle: '@rfkyrhmnz',
      label: 'Explore Code',
      url: 'https://github.com/rfkyrhmnz',
    },
    {
      id: 'instagram',
      name: 'Instagram',
      handle: '@zrfkyyy_',
      label: 'Daily & Visuals',
      url: 'https://www.instagram.com/zrfkyyy_?bqrl=aHJvMWMxOXhnczN3&utm_source=qr',
    },
    {
      id: 'tiktok',
      name: 'TikTok',
      handle: '@rfkyrhmnz',
      label: 'Edits & Reels',
      url: 'https://www.tiktok.com/@rfkyrhmnz?_r=1&_t=ZS-9CbT5Kry8cG',
    },
  ],
}

export const DEV_PROJECTS: DevProject[] = [
  {
    id: 'um-expo-campus',
    title: 'UM Expo Campus',
    subtitle: 'Portal Eksplorasi 10 Fakultas & 80 Prodi UM',
    category: 'Interactive Web Portal',
    url: 'https://um-expo-campus.vercel.app/',
    hostBadge: 'Vercel Edge',
    shortDescription:
      'Web interaktif pengenalan 10 fakultas dan 80 prodi di Universitas Negeri Malang lengkap dengan maskot Cakra, onboarding personal, dan eksplorasi kampus.',
    fullDescription:
      'UM Expo Campus adalah portal digital interaktif "Temukan Jalurmu di UM" yang memandu calon mahasiswa mengenal 10 fakultas dan 80 program studi di Universitas Negeri Malang bersama maskot Cakra melalui antarmuka yang fun, responsif, dan imersif.',
    highlights: [
      'Onboarding interaktif bersama maskot Cakra dengan sapaan personal',
      'Eksplorasi lengkap 10 fakultas dan 80 program studi Universitas Negeri Malang',
      'Desain visual kampus yang responsif di mobile & desktop, dideploy di Vercel',
    ],
    techStack: ['Interactive Web', 'Responsive UI', 'Campus Explorer', 'Vercel'],
    accentFrom: '#2563eb',
    accentTo: '#f59e0b',
    previewImage: '/images/project-um-expo.png',
    mockupType: 'expo',
    year: '2026',
  },
  {
    id: 'zibbwash',
    title: 'ZibbWash Laundry',
    subtitle: 'Web Laundry Antar-Jemput & Real-Time Tracking',
    category: 'Full-Stack Web App',
    url: 'https://u2xn3n0xo9bu-production-rcd9byjp.us-central1.suga.run/',
    hostBadge: 'Suga Cloud · Live',
    shortDescription:
      'Aplikasi web laundry modern dengan pesan antar-jemput gratis hingga 3 km, pantau status cucian real-time tiap tahap, kalkulasi tarif, dan kartu stamp loyalitas.',
    fullDescription:
      'ZibbWash ("Cucian bersih, prosesnya bisa kamu pantau") adalah aplikasi web full-stack untuk pemesanan laundry dari rumah. Pelanggan bisa memantau setiap progres cucian mulai dari dijemput kurir, ditimbang, dicuci, dikeringkan, dilipat hingga diantar kembali, lengkap dengan sistem 10 stamp gratis.',
    highlights: [
      'Live order tracking step-by-step dari penjemputan kurir hingga pengantaran',
      'Transparansi tagihan berdasarkan berat timbangan aktual + kartu stamp loyalitas',
      'Full-stack production deployment di Suga Cloud (us-central1)',
    ],
    techStack: ['Full-Stack Web', 'Live Tracking UI', 'Order System', 'Suga Cloud'],
    accentFrom: '#0e7490',
    accentTo: '#38bdf8',
    previewImage: '/images/project-suga.png',
    mockupType: 'suga',
    year: '2026',
  },
  {
    id: 'rack-and-route',
    title: 'Rack & Route',
    subtitle: 'Simulasi 3D Media Pembelajaran Jaringan Komputer',
    category: '3D Web Simulation',
    url: 'https://rack-and-route.vercel.app/',
    hostBadge: 'Vercel Edge',
    shortDescription:
      'Media pembelajaran interaktif berbasis simulasi 3D untuk Teknik Informatika — bangun topologi data center, atur alamat IP, dan amankan VLAN.',
    fullDescription:
      'Rack & Route adalah game simulasi 3D jaringan komputer interaktif di browser. Pemain berperan sebagai arsitek data center untuk merancang topologi jaringan (ISP, Router, Switch, Server), mengonfigurasi IP addressing, serta mengamankan VLAN secara bertahap.',
    highlights: [
      'Simulasi 3D interaktif topologi jaringan & rak server langsung di browser',
      'Mencakup konfigurasi alamat IP, routing, dan pengamanan VLAN lintas bab & level',
      'Media pembelajaran praktis untuk mahasiswa Teknik Informatika di Vercel',
    ],
    techStack: ['3D Simulation', 'GDevelop / WebGL', 'Networking Edu', 'Vercel'],
    accentFrom: '#06b6d4',
    accentTo: '#3b82f6',
    previewImage: '/images/project-rack-route.png',
    mockupType: 'rack',
    year: '2026',
  },
]

export const VIDEO_EDIT_SLOTS: VideoEditSlot[] = [
  {
    id: 'reel-highlight',
    title: 'Showreel & Cinematic Cuts',
    style: 'Cinematic · Speed Ramp · Sound Design',
    duration: '01:15',
    aspect: '16:9',
    description:
      'Slot khusus untuk kompilasi editan terbaik Muhammad Riefky Rahmana — lengkap dengan transisi beat-sync, color grading, dan overlay dinamis. Link segera ditambahkan!',
    tags: ['Color Grading', 'Speed Ramp', 'SFX Overlay'],
    status: 'coming-soon',
    accent: 'from-blue-600 to-cyan-500',
  },
  {
    id: 'short-form-reels',
    title: 'Short-Form Viral & TikTok Edits',
    style: '9:16 Vertical · Motion Typography',
    duration: '00:45',
    aspect: '9:16',
    description:
      'Koleksi video vertikal berkecepatan tinggi dengan retention pacing, kinetic typography, dan efek overlay modern untuk TikTok & Instagram Reels.',
    tags: ['TikTok / Reels', 'Kinetic Text', 'Motion FX'],
    status: 'coming-soon',
    accent: 'from-indigo-600 to-purple-500',
  },
  {
    id: 'event-aftermovie',
    title: 'Event & Creative Visual Edits',
    style: 'Storytelling · Seamless Transitions',
    duration: '02:00',
    aspect: '16:9',
    description:
      'Ruang showcase untuk dokumentasi event, aftermovie, maupun proyek visual kreatif lainnya. Siap di-embed begitu link video dikirim.',
    tags: ['Aftermovie', 'Match Cut', 'Visual FX'],
    status: 'coming-soon',
    accent: 'from-sky-600 to-emerald-500',
  },
]

export const DEV_TIMELINE: TimelineItem[] = [
  {
    id: 1,
    org: 'Frontend & Motion Engineering',
    role: 'Interactive Web & Animation Specialist',
    meta: 'React · TypeScript · Tailwind · Framer Motion',
    tag: 'Primary Focus',
    period: 'Active',
    icon: 'code',
  },
  {
    id: 2,
    org: 'Full-Stack & Cloud Deployment',
    role: 'Production Apps on Vercel & Cloud Run',
    meta: 'UM Expo Campus · ZibbWash · Rack & Route',
    tag: '3 Live Apps',
    period: '2025 – 2026',
    icon: 'globe',
  },
  {
    id: 3,
    org: 'UI Overlay & Experience Systems',
    role: 'Parallax, Glassmorphism & Micro-Interactions',
    meta: 'Visual Polish · Responsive · 60fps Motion',
    tag: 'Craft',
    period: 'Continuous',
    icon: 'layers',
  },
]

export const EDITOR_TIMELINE: TimelineItem[] = [
  {
    id: 1,
    org: 'Cinematic Video Editing',
    role: 'Rhythm Cutting, Pacing & Storytelling',
    meta: 'Timeline Precision · Beat Sync · Audio Layering',
    tag: 'Video Editor',
    period: 'Active',
    icon: 'film',
  },
  {
    id: 2,
    org: 'Motion Graphics & Overlays',
    role: 'HUD Elements, Transitions & Visual FX',
    meta: 'Keyframes · Compositing · Light Leaks & Masks',
    tag: 'Visual FX',
    period: 'Active',
    icon: 'sparkles',
  },
  {
    id: 3,
    org: 'Video Showcase Integration',
    role: 'Reel & Edit Links Pipeline Ready',
    meta: 'TikTok @rfkyrhmnz · Instagram @zrfkyyy_',
    tag: 'Next Update',
    period: 'Coming Soon',
    icon: 'sliders',
  },
]

export const SKILL_CARDS: SkillCard[] = [
  {
    id: 'web-motion',
    name: 'Interactive Web & Motion UI',
    category: 'Development',
    level: 'Core Craft',
    description:
      'Membangun web dengan scroll-linked parallax, reveal mask interaktif, 3D hover transforms, dan transisi halaman yang mulus.',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
  },
  {
    id: 'cloud-deploy',
    name: 'Web App Architecture & Deploy',
    category: 'Development',
    level: 'Production Ready',
    description:
      'Dari konsep hingga live deployment di Vercel dan layanan cloud modern dengan performa cepat dan struktur kode bersih.',
    tags: ['Vite', 'Next.js', 'Vercel', 'Cloud Deployment'],
  },
  {
    id: 'video-editing',
    name: 'Video Editing & Pacing',
    category: 'Video Editing',
    level: 'Core Craft',
    description:
      'Merangkai footage dengan ritme cutting presisi, speed-ramp mulus, serta sound design yang membangun atmosfer.',
    tags: ['Storytelling', 'Beat Sync', 'Color Grading', 'SFX'],
  },
  {
    id: 'overlay-fx',
    name: 'Overlays, Masking & Visual FX',
    category: 'Motion & UI',
    level: 'Signature Style',
    description:
      'Ciri khas layering visual: masking dinamis, glassmorphism, film grain, HUD overlay, dan efek transisi berkelas sinema.',
    tags: ['Masking', 'Compositing', 'Motion Overlay', 'Kinetic UI'],
  },
]

export const INITIAL_COMMENTS: GuestComment[] = [
  {
    id: 'c-1',
    name: 'Visitor',
    message: 'Keren banget transisi parallax sama overlay-nya, berasa buka showcase sinematik!',
    date: 'Dec 2026',
  },
  {
    id: 'c-2',
    name: 'Dev Peer',
    message: 'Clean banget kombinasi Video Editor + Developer-nya. Ditunggu update reel video editannya bang Riefky!',
    date: 'Dec 2026',
  },
]
