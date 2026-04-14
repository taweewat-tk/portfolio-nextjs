export interface Project {
  title: string;
  description: string;
  image?: string;
  liveUrl?: string;
  githubUrl?: string;
  tech: string[];
  category: 'portfolio' | 'experience';
}

export const portfolioProjects: Project[] = [
  {
    title: 'Developer Website',
    description: 'Responsive developer portfolio website',
    image: '/assets/images/developer.png',
    liveUrl: 'https://web-developer-html.onrender.com/',
    tech: ['HTML', 'CSS', 'JavaScript'],
    category: 'portfolio',
  },
  {
    title: 'I&I Interactive',
    description: 'Company website with responsive design',
    image: '/assets/images/ii.png',
    liveUrl: 'https://ii-interactive.onrender.com/',
    tech: ['HTML', 'CSS'],
    category: 'portfolio',
  },
  {
    title: 'Arbotena Mockup',
    description: 'Project mockup and design',
    image: '/assets/images/arbotena.png',
    liveUrl: 'https://abotena.onrender.com/',
    tech: ['HTML', 'CSS'],
    category: 'portfolio',
  },
  {
    title: 'Inside Body Project',
    description: 'Interactive body visualization project',
    image: '/assets/images/inside-body.png',
    liveUrl: 'https://inside-body.onrender.com/',
    tech: ['HTML', 'CSS', 'JavaScript'],
    category: 'portfolio',
  },
  {
    title: 'ICore Tech',
    description: 'Freelance group website',
    image: '/assets/images/icore-tech.png',
    liveUrl: 'https://icore-tech.onrender.com/',
    tech: ['HTML', 'CSS', 'JavaScript'],
    category: 'portfolio',
  },
  {
    title: 'Filely',
    description: 'File management application with React and Firebase',
    image: '/assets/images/filely.png',
    tech: ['React', 'Firebase'],
    category: 'portfolio',
  },
  {
    title: 'Todo Apps',
    description: 'Task management application',
    image: '/assets/images/todo-app.png',
    liveUrl: 'https://todo-app-s6cx.onrender.com/',
    tech: ['React'],
    category: 'portfolio',
  },
];

export const experienceProjects: Project[] = [
  {
    title: 'NocNoc',
    description: 'E-commerce shopping platform',
    image: '/assets/images/nocnoc.png',
    liveUrl: 'https://nocnoc.com/',
    tech: ['React', 'JavaScript'],
    category: 'experience',
  },
  {
    title: 'Neversitup',
    description: 'Company website with performance focus',
    image: '/assets/images/neversitup.png',
    liveUrl: 'https://neversitup.com/',
    tech: ['Next.js', 'React'],
    category: 'experience',
  },
  {
    title: 'AomPlearn',
    description: 'Financial literacy platform',
    image: '/assets/images/aomplearn.png',
    liveUrl: 'https://www.ออมเพลิน.com/',
    tech: ['Next.js', 'WordPress'],
    category: 'experience',
  },
  {
    title: 'King Power',
    description: 'Online storefront with brand customization',
    image: '/assets/images/kingpower.png',
    liveUrl: 'https://www.kingpower.com/',
    tech: ['Next.js', 'React'],
    category: 'experience',
  },
  {
    title: '20Scoops Landing Page',
    description: 'High-performance landing page',
    image: '/assets/images/20s-landing.png',
    tech: ['Next.js', 'React'],
    category: 'experience',
  },
  {
    title: 'NUVO',
    description: 'Data importing tool with intelligent matching',
    image: '/assets/images/nuvo.webp',
    liveUrl: 'https://getnuvo.com/',
    tech: ['Angular', 'TypeScript'],
    category: 'experience',
  },
  {
    title: 'Fanz',
    description: 'Payment gateway and customer management',
    image: '/assets/images/fanz.png',
    liveUrl: 'https://www.fanz.io/',
    tech: ['React', 'TypeScript'],
    category: 'experience',
  },
];

export const allProjects: Project[] = [...portfolioProjects, ...experienceProjects];
