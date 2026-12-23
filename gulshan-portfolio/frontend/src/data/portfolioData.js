/**
 * ==============================================================================
 * PORTFOLIO DATA STORE — GULSHAN SAINI
 * ==============================================================================
 * Authentic, recruiter-friendly data for Gulshan Saini.
 * Computer Science Engineering student at Chandigarh University.
 * ==============================================================================
 */

export const personalInfo = {
  name: "Gulshan Saini",
  firstName: "Gulshan",
  greeting: "Hi, I'm Gulshan.",
  title: "Computer Science Student | Aspiring Software Developer",
  shortDescription:
    "I enjoy building web projects and learning software development with React, Java, and Python.",
  aboutText:
    "I am a Computer Science Engineering student at Chandigarh University (2023 – 2027) with a passion for software development. I enjoy building responsive web applications, writing clean code, and strengthening my fundamentals in Data Structures & Algorithms, Object-Oriented Programming, and database systems.",
  
  institution: "Chandigarh University",
  degree: "Bachelor of Engineering in Computer Science",
  graduationYear: "2027",
  batch: "2023 – 2027",
  cgpa: "7.2 / 10",
  location: "Sirsa, Haryana, India",
  timezone: "Asia/Kolkata (IST)",
  email: "gulshan05sirsa@gmail.com",
  githubUsername: "gulshansaini22",
  githubUrl: "https://github.com/gulshansaini22",
  linkedinUrl: "https://www.linkedin.com/in/gulshan-saini-23533428a",
  
  availableForWork: true,
  statusText: "Open to Internships & Software Developer Roles",
  resumeUrl: "#resume",
};

export const navLinks = [
  { id: "hero", label: "Home", href: "#hero" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "about", label: "About & Education", href: "#about" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export const socialLinks = [
  {
    id: "github",
    name: "GitHub",
    url: "https://github.com/gulshansaini22",
    username: "gulshansaini22",
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/gulshan-saini-23533428a",
    username: "gulshan-saini",
  },
  {
    id: "email",
    name: "Email",
    url: `mailto:${personalInfo.email}`,
    username: personalInfo.email,
  },
];

export const heroHighlights = [
  { label: "Academics", value: "B.E. Computer Science", sub: "Chandigarh University (2023–27)" },
  { label: "Core Focus", value: "React, Java & Python", sub: "Web dev & algorithmic problem solving" },
  { label: "Status", value: "Seeking Opportunities", sub: "Internships & junior SDE roles" },
];

/**
 * 4 Strongest Authentic Projects
 */
export const projectsData = [
  {
    id: "personal-portfolio",
    number: "01",
    title: "Personal Developer Portfolio",
    category: "web",
    categoryLabel: "Web Development",
    shortDescription:
      "A fast, responsive developer portfolio showcasing projects, technical skills, and academic background with clean UI.",
    tech: ["React.js", "Tailwind CSS", "Vite", "Framer Motion"],
    githubUrl: "https://github.com/gulshansaini22/gulshan-portfolio",
    liveUrl: "https://gulshansaini22.github.io",
    featured: true,
    highlights: [
      "Built with React and Tailwind CSS for responsive desktop and mobile layouts",
      "Features filtered project showcase, skill explorer, and in-browser resume viewer",
      "Designed for minimal load times, clear typography, and recruiter readability",
    ],
  },
  {
    id: "library-management-system",
    number: "02",
    title: "Library Management System",
    category: "web",
    categoryLabel: "Web Development",
    shortDescription:
      "A full-stack web application for catalog browsing, book issue/return tracking, and inventory management.",
    tech: ["React.js", "JavaScript", "MySQL", "REST API", "Tailwind CSS"],
    githubUrl: "https://github.com/gulshansaini22/library-management-system",
    liveUrl: null,
    featured: true,
    highlights: [
      "Designed interactive React UI with searchable catalog tables and form validation",
      "Structured relational database schema for members, book inventories, and issue history",
      "Implemented CRUD operations for adding, updating, and returning book records",
    ],
  },
  {
    id: "pdf-toolbox",
    number: "03",
    title: "PDF Toolbox (Automation)",
    category: "python",
    categoryLabel: "Python & Automation",
    shortDescription:
      "A Python automation utility to merge, split, and manage PDF documents with efficient file handling scripts.",
    tech: ["Python", "PyPDF", "File Handling", "Automation"],
    githubUrl: "https://github.com/gulshansaini22",
    liveUrl: null,
    featured: true,
    highlights: [
      "Automates repetitive document tasks such as batch merging and extracting specific pages",
      "Modular Python scripting with straightforward command-line workflow",
      "Utilizes standard file I/O and PDF manipulation libraries for quick processing",
    ],
  },
  {
    id: "disease-prediction-model",
    number: "04",
    title: "Disease Prediction ML Model",
    category: "python",
    categoryLabel: "Python & ML",
    shortDescription:
      "A machine learning classification project on healthcare datasets evaluating predictive models with Scikit-Learn.",
    tech: ["Python", "Scikit-Learn", "Pandas", "Machine Learning"],
    githubUrl: "https://github.com/gulshansaini22",
    liveUrl: null,
    featured: true,
    highlights: [
      "Cleaned and preprocessed medical dataset (missing values, normalization, feature encoding)",
      "Trained and evaluated classification models using accuracy, precision, and recall metrics",
      "Documented methodology and findings following academic research paper guidelines",
    ],
  },
];

export const projectFilterCategories = [
  { id: "all", label: "All Projects" },
  { id: "web", label: "Web Development" },
  { id: "python", label: "Python & Automation" },
];

/**
 * Simplified Skills: 3 Distinct Categories
 * Programming, Web Development, Tools & CS Fundamentals.
 */
export const skillsData = {
  programming: [
    { id: "java", name: "Java", note: "OOP & DSA fundamentals" },
    { id: "python", name: "Python", note: "Scripting & ML basics" },
    { id: "cpp", name: "C++", note: "Algorithmic problem solving" },
    { id: "c", name: "C", note: "Procedural programming & pointers" },
    { id: "javascript", name: "JavaScript", note: "ES6+, DOM & async logic" },
  ],
  web: [
    { id: "react", name: "React.js", note: "Components, hooks & state" },
    { id: "tailwind", name: "Tailwind CSS", note: "Responsive styling & layouts" },
    { id: "html5", name: "HTML5", note: "Semantic structure & accessibility" },
    { id: "css3", name: "CSS3", note: "Flexbox, grid & responsive design" },
  ],
  toolsAndFundamentals: [
    { id: "mysql", name: "MySQL", note: "Relational queries & schema design" },
    { id: "git", name: "Git", note: "Version control & branching" },
    { id: "github", name: "GitHub", note: "Repository management & collaboration" },
    { id: "vscode", name: "VS Code", note: "Primary IDE & debugging" },
    { id: "dsa", name: "Data Structures & Algorithms", note: "Arrays, linked lists, stacks, trees" },
    { id: "oop", name: "Object-Oriented Programming", note: "Classes, inheritance, polymorphism" },
    { id: "dbms", name: "Database Management (DBMS)", note: "Normalization, ACID, relational modeling" },
  ],
};

/**
 * Education Data
 */
export const educationList = [
  {
    id: "edu-cu",
    degree: "Bachelor of Engineering in Computer Science",
    institution: "Chandigarh University",
    duration: "2023 – 2027",
    score: "CGPA: 7.2 / 10",
    location: "Punjab, India",
    description:
      "Core coursework in Data Structures & Algorithms, Object-Oriented Programming (Java/C++), Relational Database Management Systems (MySQL), Web Technologies, and Operating Systems.",
  },
  {
    id: "edu-12",
    degree: "Senior Secondary (Class XII) — Science & Mathematics",
    institution: "Prince Academy of Higher Education (CBSE)",
    duration: "2022 – 2023",
    score: "Percentage: 70%",
    location: "India",
    description: "Focus on Physics, Chemistry, Mathematics, and Computer Science fundamentals.",
  },
  {
    id: "edu-10",
    degree: "Secondary School (Class X)",
    institution: "Prince Academy of Higher Education (CBSE)",
    duration: "2020 – 2021",
    score: "Percentage: 84%",
    location: "India",
    description: "Foundational education in Mathematics, General Science, and Social Studies.",
  },
];

/**
 * Authentic Training & Certifications
 */
export const certificationsList = [
  {
    id: "cert-react",
    title: "Summer Training – Web Programming (React JS)",
    issuer: "Chandigarh University / Training Partner",
    period: "Sep 2025 – Oct 2025",
    description:
      "Hands-on training covering modern React fundamentals, component state, custom hooks, and building responsive Single Page Applications.",
  },
  {
    id: "cert-dsa-java",
    title: "Data Structures and Algorithms using Java",
    issuer: "Infosys Springboard",
    period: "May 2025 – Jun 2025",
    description:
      "Coursework covering arrays, linked lists, stacks, queues, binary search trees, recursion, and time complexity analysis in Java.",
  },
  {
    id: "cert-genai",
    title: "Introduction to Generative AI",
    issuer: "Google Cloud",
    period: "Aug 2024 – Oct 2024",
    description:
      "Overview of generative AI foundations, large language models, prompt engineering, and cloud AI concepts.",
  },
  {
    id: "cert-ethical-hacking",
    title: "Basics of Ethical Hacking",
    issuer: "Chandigarh University",
    period: "Dec 2024 – Jan 2025",
    description:
      "Fundamental concepts in computer security, network protocols, and common vulnerability patterns.",
  },
];
