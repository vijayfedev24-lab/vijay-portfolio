export const siteConfig = {
  name: "Vijay Kumar S",
  title: "Frontend Developer",
  tagline: "Building scalable, high-performance frontend architectures",
  description:
    "Highly skilled Software Engineer with 6+ years of experience specializing in Frontend Development. Expert in React.js, Next.js, TypeScript, SSR/SSG, and Redux — building SEO-optimized SPAs for enterprise applications.",
  url: "https://vijay-portfolio.vercel.app",
  email: "vijayfedev24@gmail.com",
  phone: "+91 8904547566",
  location: "Bengaluru, Karnataka, India",
  resumeUrl: "/resume.pdf",
  social: {
    linkedin: "https://www.linkedin.com/in/vijay-kumar-s-413597420/",
  },
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const aboutContent = {
  headline: "Frontend Developer with 6+ years of enterprise experience",
  paragraphs: [
    "Highly skilled Software Engineer with over 6 years of experience specializing in Frontend Development and high-performance frontend architectures. Proven track record in building scalable, SEO-optimized Single Page Applications (SPA) using React.js, TypeScript, and modern UI frameworks.",
    "Expert in server-side rendering (SSR), static site generation (SSG), and state management (Redux/Context API). Adept at translating complex client requirements into clean, maintainable code within Agile environments.",
    "Experienced across telecommunications, insurance, healthcare, travel, and industrial software domains — delivering modular, reusable UI architectures that scale across enterprise-level applications.",
  ],
  stats: [
    { label: "Years Experience", value: "6+" },
    { label: "Companies", value: "4" },
    { label: "Major Projects", value: "4+" },
    { label: "Technologies", value: "20+" },
  ],
};

export const experience = [
  {
    id: "exp-1",
    role: "Frontend Developer",
    company: "Neosoft",
    period: "Aug 2025 — Present",
    location: "Bengaluru, India",
    description:
      "Engineering high-performance user interfaces for telecommunication solutions with a focus on modular component design.",
    highlights: [
      "Engineered high-performance user interfaces for telecommunication solutions",
      "Focused on modular component design to ensure scalability across enterprise-level applications",
    ],
  },
  {
    id: "exp-2",
    role: "Frontend Developer",
    company: "Cube 84",
    period: "Sep 2024 — Apr 2025",
    location: "Bengaluru, India",
    description:
      "Led development of dynamic web applications utilizing the MERN stack with real-time data processing capabilities.",
    highlights: [
      "Led the development of dynamic web applications utilizing the MERN stack",
      "Orchestrated the integration of RESTful services with frontend components for real-time data processing",
      "Optimized website architecture for low-latency and high availability",
    ],
  },
  {
    id: "exp-3",
    role: "Software Engineer",
    company: "OTS Energy India Pvt Ltd",
    period: "Feb 2022 — Jul 2024",
    location: "Bengaluru, India",
    description:
      "Developed complex frontend modules for industrial design software in a cross-functional Agile environment.",
    highlights: [
      "Developed complex frontend modules for industrial design software",
      "Collaborated with cross-functional teams to align UI/UX designs with technical feasibility",
    ],
  },
  {
    id: "exp-4",
    role: "Frontend Developer",
    company: "OBERON INFOTECH Pvt Ltd",
    period: "Jan 2020 — Jan 2022",
    location: "Hyderabad, India",
    description:
      "Initiated development of responsive web portals using React.js and Redux with reusable UI libraries.",
    highlights: [
      "Initiated the development of responsive web portals using React.js and Redux",
      "Improved frontend workflow efficiency by implementing reusable UI libraries",
    ],
  },
];

export const skills = [
  {
    category: "Frontend",
    items: [
      { name: "React.js", level: 95 },
      { name: "Next.js", level: 90 },
      { name: "TypeScript", level: 92 },
      { name: "JavaScript (ES6+)", level: 95 },
      { name: "Redux", level: 88 },
      { name: "HTML5 / CSS3", level: 95 },
      { name: "Bootstrap / Material-UI", level: 85 },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Node.js", level: 82 },
      { name: "Express.js", level: 80 },
      { name: "RESTful APIs", level: 90 },
      { name: "MySQL", level: 78 },
      { name: "MongoDB", level: 75 },
    ],
  },
  {
    category: "Tools, DevOps & Testing",
    items: [
      { name: "Git / GitLab / Bitbucket", level: 92 },
      { name: "Webpack / NPM", level: 88 },
      { name: "Jenkins / Jira", level: 80 },
      { name: "Jest / Unit Testing", level: 82 },
      { name: "Postman", level: 85 },
    ],
  },
];

export const projects = [
  {
    id: "proj-1",
    title: "AI Claims Assistant",
    domain: "Insurance Domain",
    description:
      "Developed scalable web applications using React.js and Redux, significantly improving frontend maintainability for insurance claims processing.",
    tags: ["React.js", "Redux", "Responsive UI", "Performance"],
    highlights: [
      "Engineered a library of reusable components, reducing repetitive development tasks by 30%",
      "Optimized performance for high-traffic e-commerce pages and ensured 100% mobile responsiveness",
      "Resolved critical frontend bugs, enhancing application stability and end-user reliability",
    ],
    featured: true,
  },
  {
    id: "proj-2",
    title: "Healthcare Patient Portal",
    domain: "Healthcare Domain",
    description:
      "Built patient healthcare visualization features with CSS Grid layouts supporting lease cycle workflows and guaranteed service delivery.",
    tags: ["React.js", "CSS Grid", "Healthcare", "Visualization"],
    highlights: [
      "Developed patient-facing visualization features for healthcare workflows",
      "Implemented CSS Grid-based responsive layouts for complex data displays",
      "Supported lease cycle management with guaranteed delivery touchpoints",
    ],
    featured: true,
  },
  {
    id: "proj-3",
    title: "Digital Platform Modernization",
    domain: "Enterprise Web Application",
    description:
      "Refactored legacy architecture with MongoDB integration, SEO best practices, and full WCAG accessibility across all digital touchpoints.",
    tags: ["MongoDB", "SEO", "WCAG", "Legacy Migration"],
    highlights: [
      "Refactored legacy architecture including policy control and transaction modules",
      "Integrated MongoDB for robust data handling and scalability",
      "Applied SEO best practices to boost organic visibility",
      "Ensured full accessibility (WCAG) across all digital touchpoints",
    ],
    featured: true,
  },
  {
    id: "proj-4",
    title: "Trivago — Online Travel Booking",
    domain: "Travel & Hospitality",
    description:
      "Contributed to a sophisticated online travel booking platform with seamless navigation and multiple third-party integrations.",
    tags: ["React Router", "Lazy Loading", "Memoization", "Third-party APIs"],
    highlights: [
      "Optimized page load performance via lazy loading and memoization techniques",
      "Implemented React Router for sophisticated seamless navigation",
      "Integrated multiple third-party services for travel booking workflows",
    ],
    featured: true,
  },
];

export const education = [
  {
    id: "edu-1",
    degree: "BCA (Bachelor of Computer Applications)",
    institution: "MIT First Grade College",
    location: "Mysuru",
    year: "2021",
  },
  {
    id: "edu-2",
    degree: "Pre-University (PUC)",
    institution: "JSS PU College",
    location: "Mysuru",
    year: "",
  },
  {
    id: "edu-3",
    degree: "SSLC",
    institution: "Sri Nataraja High School",
    location: "",
    year: "",
  },
];

export const languages = [
  { name: "Kannada", level: "Native" },
  { name: "English", level: "Professional" },
  { name: "Hindi", level: "Conversational" },
  { name: "Telugu", level: "Conversational" },
];

export const techStack = [
  "React.js",
  "Next.js",
  "TypeScript",
  "Redux",
  "JavaScript",
  "HTML5",
  "CSS3",
  "Bootstrap",
  "Material-UI",
  "Node.js",
  "Express.js",
  "MySQL",
  "MongoDB",
  "Git",
  "Webpack",
  "Jenkins",
  "Jira",
  "Jest",
  "Postman",
  "REST APIs",
];
