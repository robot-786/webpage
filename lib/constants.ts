export const SITE_CONFIG = {
  name: "John Doe",
  title: "Full Stack Developer & Creative Coder",
  description: "CS nerd crafting beautiful web experiences with modern tech. Passionate about clean code, animations, and solving complex problems.",
  email: "john.doe@example.com",
  github: "https://github.com/johndoe",
  linkedin: "https://linkedin.com/in/johndoe",
  twitter: "https://twitter.com/johndoe",
};

export const PROJECTS = [
  {
    id: 1,
    title: "AI-Powered Task Manager",
    description: "Intelligent task management app with ML-powered priority suggestions and natural language processing.",
    image: "/images/project1.jpg",
    tags: ["Next.js", "TypeScript", "OpenAI", "Prisma", "PostgreSQL"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/johndoe/ai-task-manager",
    category: "Full Stack",
  },
  {
    id: 2,
    title: "Real-Time Collaboration Tool",
    description: "WebSocket-based collaborative whiteboard with real-time cursor tracking and synchronized drawing.",
    image: "/images/project2.jpg",
    tags: ["React", "Socket.io", "Node.js", "Canvas API", "Redis"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/johndoe/collab-tool",
    category: "Frontend",
  },
  {
    id: 3,
    title: "E-Commerce Analytics Dashboard",
    description: "Advanced analytics platform with interactive charts, real-time data visualization, and predictive insights.",
    image: "/images/project3.jpg",
    tags: ["Vue.js", "D3.js", "FastAPI", "MongoDB", "Docker"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/johndoe/ecommerce-analytics",
    category: "Full Stack",
  },
  {
    id: 4,
    title: "Serverless Blog Platform",
    description: "Lightning-fast blog platform built with serverless architecture and edge computing for optimal performance.",
    image: "/images/project4.jpg",
    tags: ["Next.js", "Vercel", "Sanity CMS", "Tailwind CSS"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/johndoe/serverless-blog",
    category: "Frontend",
  },
  {
    id: 5,
    title: "DevOps Automation Suite",
    description: "Comprehensive CI/CD pipeline automation with infrastructure as code and monitoring integration.",
    image: "/images/project5.jpg",
    tags: ["Python", "Terraform", "AWS", "Kubernetes", "GitHub Actions"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/johndoe/devops-suite",
    category: "DevOps",
  },
  {
    id: 6,
    title: "3D Portfolio Showcase",
    description: "Interactive 3D portfolio website with Three.js animations and immersive user experience.",
    image: "/images/project6.jpg",
    tags: ["React", "Three.js", "GSAP", "WebGL", "Blender"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/johndoe/3d-portfolio",
    category: "Frontend",
  },
];

export const SKILLS = {
  Frontend: [
    { name: "React/Next.js", level: 95 },
    { name: "TypeScript", level: 90 },
    { name: "Tailwind CSS", level: 95 },
    { name: "GSAP/Framer Motion", level: 85 },
    { name: "Vue.js", level: 80 },
  ],
  Backend: [
    { name: "Node.js/Express", level: 90 },
    { name: "Python/FastAPI", level: 85 },
    { name: "GraphQL", level: 80 },
    { name: "RESTful APIs", level: 95 },
    { name: "PostgreSQL/MongoDB", level: 85 },
  ],
  DevOps: [
    { name: "Docker", level: 85 },
    { name: "AWS/Vercel", level: 80 },
    { name: "CI/CD", level: 85 },
    { name: "Kubernetes", level: 70 },
    { name: "GitHub Actions", level: 90 },
  ],
  Tools: [
    { name: "Git", level: 95 },
    { name: "VS Code", level: 95 },
    { name: "Figma", level: 80 },
    { name: "Postman", level: 90 },
    { name: "Jest/Vitest", level: 85 },
  ],
};

export const SOCIAL_LINKS = [
  {
    name: "GitHub",
    url: SITE_CONFIG.github,
    icon: "github",
  },
  {
    name: "LinkedIn",
    url: SITE_CONFIG.linkedin,
    icon: "linkedin",
  },
  {
    name: "Twitter",
    url: SITE_CONFIG.twitter,
    icon: "twitter",
  },
];

export const KONAMI_CODE = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];
