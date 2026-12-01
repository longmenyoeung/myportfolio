export const profile = {
  name: 'Long Menyoeung',
  initials: 'LM',
  title: 'Backend Developer',
  education: 'MIS Student',
  location: 'Cambodia',
  intro:
    'I build secure, reliable backend systems and the web applications around them, with a focus on RESTful APIs, databases, authentication, and authorization.',
  email: 'longmenyoeung@gmail.com',
}

export const roles = ['Backend Developer', 'API Builder', 'Problem Solver']

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'build', label: 'What I Build' },
  { id: 'learning', label: 'Learning' },
  { id: 'contact', label: 'Contact' },
]

export const sectionIds = ['home', ...navLinks.map((l) => l.id)]

export const socials = [
  {
    name: 'GitHub',
    icon: 'github',
    href: 'https://github.com/longmenyoeung',
    label: 'github.com/longmenyoeung',
  },
  {
    name: 'LinkedIn',
    icon: 'linkedin',
    href: 'https://www.linkedin.com/in/long-menyoeung-b2537a437/',
    label: 'Long Menyoeung',
  },
  {
    name: 'Telegram',
    icon: 'telegram',
    href: 'https://t.me/Menyoeunglong',
    label: '@Menyoeunglong',
  },
  {
    name: 'Email',
    icon: 'mail',
    href: 'mailto:longmenyoeung@gmail.com',
    label: 'longmenyoeung@gmail.com',
  },
]

export const aboutParagraphs = [
  'I am a Management Information Systems (MIS) student from Cambodia with a strong interest in backend development. I enjoy building web applications and developing secure, reliable backend systems.',
  'I have experience with RESTful APIs, database management, authentication, authorization, and server-side development. I learn best through real-world projects, solving problems, and continuously improving my skills.',
  'I am always open to learning new technologies, collaborating with other developers, and taking on new challenges.',
]

export const aboutGoal =
  'My goal is to become a professional Backend Developer who can design and build secure, reliable, and scalable applications.'

export const aboutFacts = [
  { label: 'Focus', value: 'Backend Development' },
  { label: 'Studying', value: 'Management Information Systems' },
  { label: 'Based in', value: 'Cambodia' },
  { label: 'Learning', value: 'Java' },
]

export const techStack = [
  { group: 'Languages', items: ['JavaScript', 'TypeScript', 'PHP', 'Java (Learning)'] },
  { group: 'Backend', items: ['Node.js', 'Express.js', 'Laravel'] },
  { group: 'Frontend', items: ['HTML', 'CSS', 'React.js', 'Bootstrap', 'Tailwind CSS'] },
  { group: 'Databases', items: ['MySQL', 'Oracle', 'MongoDB'] },
  { group: 'Tools', items: ['Git', 'GitHub', 'Postman', 'Swagger'] },
]

export const experiences = [
  {
    role: 'Backend Developer Intern',
    company: 'ITC Center',
    type: 'Internship',
    highlights: [
      'Maintained the school management system at ITC Center using Laravel.',
      'Helped improve the front-end of the Teacher Dashboard.',
      'Collaborated with the team to build together.',
    ],
    stack: ['Laravel', 'Backend', 'Frontend'],
  },
  {
    role: 'Primary School Management System',
    company: 'Built as Intern',
    type: 'Internship',
    highlights: [
      'Built the Primary School Management System as an intern.',
      'Developed the backend and database using Laravel and MySQL.',
      'Built the frontend using React, TypeScript, Tailwind CSS, and CSS.',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'CSS', 'Laravel', 'MySQL'],
  },
]

export const projects = [
  {
    icon: 'tasks',
    title: 'Primary School Management System',
    description: 'A management system for a primary school.',
    stack: ['MySQL', 'Laravel', 'React.js', 'TypeScript'],
  },
  {
    icon: 'database',
    title: 'Jewelry Management System',
    description: 'A management system for a jewelry business.',
    stack: ['Node.js', 'React.js', 'Mongoose'],
  },
  {
    icon: 'cart',
    title: 'Mart Mini System',
    description: 'A mini mart management system.',
    stack: ['Laravel', 'MySQL', 'React.js'],
  },
]

export const whatIBuild = [
  {
    icon: 'api',
    title: 'RESTful APIs',
    text: 'Clean, well structured endpoints for web and mobile clients.',
  },
  {
    icon: 'lock',
    title: 'Authentication and Authorization',
    text: 'Login flows and access control that keep user data protected.',
  },
  {
    icon: 'cart',
    title: 'E-commerce Websites',
    text: 'Online stores with products, carts, and order handling.',
  },
  {
    icon: 'tasks',
    title: 'Task and Management Apps',
    text: 'Applications that help people organize and track their work.',
  },
  {
    icon: 'database',
    title: 'Database Design and Integration',
    text: 'Schemas and queries across MySQL, Oracle, and MongoDB.',
  },
  {
    icon: 'docs',
    title: 'API Documentation and Testing',
    text: 'Swagger docs and Postman collections for every API.',
  },
]

export const learning = [
  { title: 'Java', text: 'Building a solid foundation for backend work.' },
  {
    title: 'Backend architecture and best practices',
    text: 'Structuring services so they stay easy to grow.',
  },
  {
    title: 'Database design and optimization',
    text: 'Modeling data well and keeping queries fast.',
  },
  {
    title: 'Clean, maintainable, and secure code',
    text: 'Writing code that other developers can trust and extend.',
  },
]
