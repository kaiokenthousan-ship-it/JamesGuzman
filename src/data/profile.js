// ✏️ EDIT THIS FILE: all personal info lives here.
export const profile = {
  name: 'Your Name Guzman',
  role: 'Aspiring Full-Stack Web & Mobile Developer',
  track: 'BS Information Technology',
  tagline: 'I build clean, responsive, user-centered apps with React, Tailwind and Flutter.',
  location: 'Tanza, Cavite, Philippines',
  bio: [
    'I am an IT student who enjoys turning ideas into usable interfaces. I started with static HTML and Bootstrap, then moved to React and Tailwind CSS to build faster, more reusable UIs.',
    'Outside web development, I work on mobile apps with Flutter, tinker with Arduino and embedded systems, and design databases in MySQL.',
  ],
  github: 'YOUR_USERNAME', // your GitHub username (used by the live repos section)
  links: {
    github: 'https://github.com/YOUR_USERNAME',
    linkedin: 'https://www.linkedin.com/in/YOUR_USERNAME',
    email: 'mailto:your.email@example.com',
  },
}

export const navLinks = [
  { id: 1, label: 'Home', to: '/' },
  { id: 2, label: 'Projects', to: '/projects' },
  { id: 3, label: 'Contact', to: '/contact' },
]

export const skills = [
  { id: 1, name: 'React', group: 'Frontend', level: 80 },
  { id: 2, name: 'Tailwind CSS', group: 'Frontend', level: 85 },
  { id: 3, name: 'HTML & CSS', group: 'Frontend', level: 90 },
  { id: 4, name: 'JavaScript', group: 'Frontend', level: 75 },
  { id: 5, name: 'Bootstrap', group: 'Frontend', level: 85 },
  { id: 6, name: 'Flutter / Dart', group: 'Mobile', level: 70 },
  { id: 7, name: 'MySQL', group: 'Backend', level: 75 },
  { id: 8, name: 'Arduino (C++)', group: 'Embedded', level: 65 },
  { id: 9, name: 'Git & GitHub', group: 'Tools', level: 75 },
]

export const experience = [
  { id: 1, title: 'BSIT Student', place: 'Your University', period: '2023 – Present', detail: 'Coursework in web programming, mobile programming, databases and embedded systems.' },
  { id: 2, title: 'Group Case Study: Azure Cost Management', place: 'School project', period: '2026', detail: 'Compared on-prem vs. Azure migration costs; wrote the executive summary and recommendations.' },
]

// ✏️ Replace the `repo` / `live` URLs with your real links.
export const projects = [
  {
    id: 1,
    title: 'Mind Melt (React + Tailwind)',
    category: 'Web',
    description: 'A user-centered wellness site rebuilt from a static USERDES prototype into reusable React components styled with Tailwind CSS.',
    tags: ['React', 'Vite', 'Tailwind'],
    repo: 'https://github.com/YOUR_USERNAME/mind-melt',
    live: '',
  },
  {
    id: 2,
    title: 'Mind Melt (Bootstrap)',
    category: 'Web',
    description: 'The original USERDES wireframe-to-site build using 7+ Bootstrap components with a responsive layout.',
    tags: ['HTML', 'CSS', 'Bootstrap'],
    repo: 'https://github.com/YOUR_USERNAME/mind-melt-bootstrap',
    live: '',
  },
  {
    id: 3,
    title: 'Simple Profile App',
    category: 'Mobile',
    description: 'Flutter profile screen with a Stack header, a validated Form, and an AlertDialog on submit.',
    tags: ['Flutter', 'Dart', 'Forms'],
    repo: 'https://github.com/YOUR_USERNAME/simple-profile-app',
    live: '',
  },
  {
    id: 4,
    title: 'Flutter Buttons & Layouts',
    category: 'Mobile',
    description: 'A collection of screens showcasing eight Flutter button types plus Row and Column layouts.',
    tags: ['Flutter', 'Dart', 'Layout'],
    repo: 'https://github.com/YOUR_USERNAME/flutter-buttons',
    live: '',
  },
  {
    id: 5,
    title: 'Photoresistor Night Light',
    category: 'Embedded',
    description: 'Arduino circuit that reads an LDR and switches two LEDs depending on ambient light.',
    tags: ['Arduino', 'C++', 'Sensors'],
    repo: 'https://github.com/YOUR_USERNAME/photoresistor',
    live: '',
  },
  {
    id: 6,
    title: 'Netflix Shows Normalization',
    category: 'Database',
    description: 'Normalized a Netflix shows table to 1NF, 2NF and 3NF in MySQL Workbench with ERDs for each stage.',
    tags: ['MySQL', 'ERD', 'Normalization'],
    repo: 'https://github.com/YOUR_USERNAME/netflix-normalization',
    live: '',
  },
]
