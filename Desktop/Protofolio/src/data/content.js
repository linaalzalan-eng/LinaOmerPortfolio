// Language-independent content. Translatable text lives in src/i18n.

export const EMAIL = 'linaalzalan@gmail.com'

export const NAV_IDS = ['hero', 'about', 'skills', 'work', 'contact']

export const STATS = [
  { key: 'projects', value: 6, suffix: '+' },
  { key: 'years', value: 2, suffix: '+' },
  { key: 'tech', value: 4, suffix: '+' },
  { key: 'ai', display: '∞' },
]

// `icon` is a key from brandIcons; `lucide` marks skills shown with a Lucide icon.
export const SKILL_GROUPS = [
  {
    id: 'frontend',
    skills: [
      { name: 'HTML5', icon: 'html5' },
      { name: 'CSS3', icon: 'css' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'React', icon: 'react' },
      { name: 'Tailwind CSS', icon: 'tailwind' },
      { name: 'Bootstrap', icon: 'bootstrap' },
    ],
  },
  {
    id: 'tools',
    skills: [
      { name: 'Vite', icon: 'vite' },
      { name: 'Git & GitHub', icon: 'git' },
      { name: 'Postman', icon: 'postman' },
    ],
  },
  {
    id: 'ai',
    skills: [
      { name: 'Python', icon: 'python' },
      { name: 'Machine Learning', lucide: 'brain' },
      { name: 'Pattern Recognition', lucide: 'scan' },
    ],
  },
]

// Add a `demo` URL to any project to show a "Live demo" button.
export const PROJECTS = [
  {
    id: 'nadara',
    title: 'Nadara | نضارة',
    kind: 'web',
    tags: ['React', 'Vite'],
    image: '/images/projects/nadara.jpg',
    demo: 'https://frontend-beryl-beta-90.vercel.app',
  },
  {
    id: 'nextu',
    title: 'NextU',
    kind: 'web',
    tags: ['React', 'Vite', 'Tailwind CSS', 'Supabase'],
    image: '/images/projects/nextu.png',
    github: 'https://github.com/linaalzalan-eng/NEXTU-Project',
    demo: 'https://nextu-project.vercel.app',
  },
  {
    id: 'currency',
    title: 'Currency Converter',
    kind: 'web',
    tags: ['React', 'Vite', 'Tailwind CSS'],
    image: '/images/projects/currency.png',
    github: 'https://github.com/linaalzalan-eng/Currency-project',
    demo: 'https://currency-project-pi.vercel.app/',
  },
  {
    id: 'aeris',
    title: 'AERIS Weather',
    kind: 'web',
    tags: ['React', 'Vite', 'JavaScript', 'Tailwind CSS'],
    image: '/images/projects/aeris.png',
    demo: 'https://aeris-weather-six.vercel.app/',
  },
  {
    id: 'itqan',
    title: 'Itqan | إتقان',
    kind: 'web',
    tags: ['React', 'React Router', 'Supabase'],
    image: '/images/projects/itqan.png',
    github: 'https://github.com/linaalzalan-eng/itqan-quran-management',
    demo: 'https://itqan-quran-management.vercel.app',
  },
  {
    id: 'dermaflow',
    title: 'DermaFlow',
    kind: 'web',
    tags: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Zustand'],
    image: '/images/projects/dermaflow.jpg',
    github: 'https://github.com/linaalzalan-eng/DermaFlow',
    demo: 'https://dermaflow-ten.vercel.app/',
  },
]

export const SOCIALS = [
  { name: 'GitHub', icon: 'github', href: 'https://github.com/linaalzalan-eng', handle: 'linaalzalan-eng' },
  { name: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com/in/lina-omar-85824a33', handle: 'lina-omar' },
  { name: 'Instagram', icon: 'instagram', href: 'https://www.instagram.com/lina_omer04', handle: '@lina_omer04' },
  { name: 'Telegram', icon: 'telegram', href: 'https://t.me/lina_omer04', handle: '@lina_omer04' },
  { name: 'WhatsApp', icon: 'whatsapp', href: 'https://wa.me/972567495458', handle: '+972 56 749 5458' },
]
