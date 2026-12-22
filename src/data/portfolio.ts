export const PERSONAL = {
  name: 'Areeb Irfan',
  role: 'Cybersecurity Student',
  degree: 'BS Cyber Security',
  university: 'Superior University',
  tagline: 'Exploring Cybersecurity. Building with Technology. Securing the Digital Future.',
  heroDescription:
    'I am a BS Cyber Security student interested in cybersecurity, web development, and artificial intelligence. I enjoy exploring technology and building practical digital projects while continuously developing my technical knowledge.',
  githubUrl: 'https://github.com/Areebirfan-cyber',
  linkedinUrl: 'https://www.linkedin.com/in/areeb-irfan-84069231b/',
  aboutParagraphs: [
    'I am Areeb Irfan, a BS Cyber Security student at Superior University with a strong interest in cybersecurity, web development, and artificial intelligence.',
    'I enjoy exploring how digital systems work, understanding cybersecurity concepts, and developing practical technology projects.',
    'Through academic learning and hands-on projects, I am continuously working to strengthen my technical knowledge, problem-solving abilities, and understanding of digital security.',
    'My goal is to grow as a cybersecurity professional while exploring innovative technologies and creating meaningful digital solutions.',
  ],
  aboutVisual: '/src/assets/images/about_network_visual_1797934536962.jpg',
} as const;

export interface NavItem {
  id: string;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
];

export interface SkillCategory {
  id: string;
  index: string;
  title: string;
  description: string;
  items: string[];
  span: 'wide' | 'standard';
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'cybersecurity',
    index: '01',
    title: 'Cybersecurity',
    description:
      'Foundational study of how digital systems, networks, and information assets are protected against evolving threats.',
    items: [
      'Cybersecurity Fundamentals',
      'Network Security',
      'Information Security',
      'Cyber Threat Awareness',
    ],
    span: 'wide',
  },
  {
    id: 'web-development',
    index: '02',
    title: 'Web Development',
    description:
      'Building clean, accessible, responsive web interfaces using core frontend technologies.',
    items: ['HTML', 'CSS', 'JavaScript', 'Responsive Web Design'],
    span: 'standard',
  },
  {
    id: 'tools-technologies',
    index: '03',
    title: 'Tools and Technologies',
    description:
      'Everyday development, version control, AI prototyping, and static deployment platforms used across coursework and projects.',
    items: ['GitHub', 'Visual Studio Code', 'Google AI Studio', 'Netlify'],
    span: 'standard',
  },
];

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  description: string;
  extendedNote: string;
  image: string;
  imageAlt: string;
  tags: string[];
  tagsLabel: 'Technologies' | 'Topics';
  liveUrl?: string;
  featured: boolean;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'golden-bite',
    index: '01',
    title: 'Golden Bite',
    category: 'Restaurant Website',
    description:
      'A modern restaurant website designed with a premium visual identity, showcasing food items and providing an interactive browsing experience.',
    extendedNote:
      'Designed around warm hospitality aesthetics, clear menu presentation, and responsive layout flow for both desktop and mobile visitors. Deployed on Netlify.',
    image: '/src/assets/images/project_golden_bite_1797934536467.jpg',
    imageAlt: 'Artisanal gourmet dish plated on matte black ceramic tableware in warm candlelight for Golden Bite',
    tags: ['HTML', 'CSS', 'JavaScript', 'Netlify'],
    tagsLabel: 'Technologies',
    liveUrl: 'https://goldenbite-wfmy.netlify.app',
    featured: true,
  },
  {
    id: 'personagroom-ai',
    index: '02',
    title: 'PersonaGroom AI',
    category: 'AI Fashion & Grooming Assistant',
    description:
      'An AI-powered fashion and grooming assistant designed to provide personalized style recommendations, grooming guidance, and interactive AI-based experiences.',
    extendedNote:
      'Explores interactive AI integration with Google AI Studio and Gemini AI to deliver tailored grooming and style guidance inside a modern web interface.',
    image: '/src/assets/images/project_personagroom_ai_1797934537380.jpg',
    imageAlt: 'Minimalist dark tailored jacket, glass cologne bottle, and grooming accessories on slate stone for PersonaGroom AI',
    tags: ['Google AI Studio', 'Gemini AI', 'AI Integration', 'Web Technologies'],
    tagsLabel: 'Technologies',
    liveUrl: 'https://personagroom-ai-577567243007.asia-southeast1.run.app/',
    featured: true,
  },
  {
    id: 'cybersecurity-learning',
    index: '03',
    title: 'Cybersecurity Learning',
    category: 'Cybersecurity & Academic Work',
    description:
      'An ongoing collection of cybersecurity learning activities, academic research, and practical exploration of information security concepts.',
    extendedNote:
      'This evolving body of academic work focuses on strengthening core understanding across network security, foundational cyber defense concepts, threat awareness, and information security principles as part of the BS Cyber Security program at Superior University.',
    image: '/src/assets/images/project_cyber_learning_1797934536063.jpg',
    imageAlt: 'Architectural smoked crystal geometric lattice representing interconnected network security concepts',
    tags: [
      'Network Security',
      'Cybersecurity Fundamentals',
      'Threat Awareness',
      'Information Security',
    ],
    tagsLabel: 'Topics',
    featured: false,
  },
];

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  status: string;
  focusAreas: string[];
  summary: string;
}

export const EDUCATION: EducationItem[] = [
  {
    id: 'superior-university',
    institution: 'Superior University',
    degree: 'BS Cyber Security',
    status: 'Currently Pursuing',
    summary:
      'Developing a grounded academic foundation in cybersecurity principles, information protection, network fundamentals, and problem-solving through coursework and hands-on projects.',
    focusAreas: [
      'Cybersecurity Fundamentals',
      'Network Security',
      'Information Security',
      'Web Technologies',
    ],
  },
];
