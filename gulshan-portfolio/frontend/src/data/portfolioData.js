/**
 * ==============================================================================
 * PORTFOLIO CENTRAL DATA STORE
 * ==============================================================================
 * Single source of truth for Gulshan Saini's Developer Portfolio
 * Profile: https://github.com/gulshansaini22
 * ==============================================================================
 */

export const personalInfo = {
  name: "Gulshan Saini",
  firstName: "Gulshan",
  title: "Full Stack Developer & Computer Science Student",
  role: "Associate Software Engineer Aspirant",
  tagline: "Computer Science Engineering student at Chandigarh University skilled in Java, Python, Data Structures & Algorithms, and Full-Stack Web Development.",
  
  headline: "Building high-performance digital experiences and engineering clean software solutions.",

  shortBio: "Computer Science student at Chandigarh University with strong foundations in Java, Python, Data Structures & Algorithms, and modern React development. Passionate about solving real engineering problems with clean, scalable code.",
  
  fullBio: `I am a Computer Science Engineering student at Chandigarh University (2023 – 2027) with hands-on experience building full-stack web applications, scripting Python automation utilities, and practicing algorithmic problem-solving.

My core technical competencies include Data Structures & Algorithms in Java and C++, Full-Stack Web Development with React and modern JavaScript, Relational Database Management with MySQL, and Machine Learning on healthcare datasets.

I focus on understanding engineering fundamentals deeply, writing structured and maintainable code, and continuously learning new technologies.`,

  location: "Sirsa, Haryana, India",
  email: "gulshan05sirsa@gmail.com",
  githubUsername: "gulshansaini22",
  githubUrl: "https://github.com/gulshansaini22",
  linkedinUrl: "https://www.linkedin.com/in/gulshan-saini-23533428a",
  
  availableForWork: true,
  statusText: "Open to Full-Stack & Software Engineering Roles",
  
  resumeUrl: "#contact", 
};

export const heroRoles = [
  "Full Stack Web Developer",
  "Computer Science Engineer",
  "Java & Python Developer",
  "DSA & Problem Solver",
];

export const socialLinks = [
  {
    name: "GitHub",
    url: "https://github.com/gulshansaini22",
    username: "gulshansaini22",
    iconName: "FiGithub",
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/gulshan-saini-23533428a",
    username: "gulshan-saini",
    iconName: "FiLinkedin",
  },
  {
    name: "Email",
    url: `mailto:${personalInfo.email}`,
    username: personalInfo.email,
    iconName: "FiMail",
  },
];

export const aboutData = {
  eyebrow: "THE DEVELOPER BEHIND THE CODE",
  heading: "Driven by curiosity, engineering discipline, and clean code.",
  description: "Undergraduate Computer Science Engineer at Chandigarh University with a focus on full-stack web development, algorithmic problem solving, and software automation.",
  
  narrative: [
    "My journey in software engineering began with a curiosity about how computer systems turn lines of logic into real-world interactive experiences. Over my coursework and practical projects, I have developed a strong foundation in core computer science—from Data Structures & Algorithms to database design.",
    "Today, I build responsive, accessible web applications with React and modern tooling, develop Python scripts for everyday document and file automation, and train predictive machine learning models.",
    "I believe in write-once, understand-deeply engineering: focusing on clean modular architecture, optimal time and space complexity, and continuous growth."
  ],

  stats: [
    { label: "CGPA", value: "7.2", caption: "Chandigarh University" },
    { label: "Core CS", value: "DSA", caption: "Java, C++, Python" },
    { label: "Stack", value: "React + SQL", caption: "Full-Stack Web" },
    { label: "Graduation", value: "2027", caption: "B.E. Computer Science" },
  ],

  principles: [
    {
      title: "Algorithmic Rigor",
      desc: "Strong emphasis on data structure choice, memory efficiency, and optimal asymptotic time complexity.",
      icon: "FiCode",
    },
    {
      title: "Clean Modular Code",
      desc: "Writing decoupled, testable components and readable functions with predictable state management.",
      icon: "FiLayers",
    },
    {
      title: "Continuous Learning",
      desc: "Quickly adapting to modern frameworks, tools, and industry standards through hands-on development.",
      icon: "FiZap",
    },
  ],

  educationSummary: {
    degree: "Bachelor of Engineering in Computer Science",
    institution: "Chandigarh University",
    duration: "2023 – 2027",
    cgpa: "7.2 CGPA",
    status: "Undergraduate Student",
  },

  personalTouch: {
    tagline: "Understand → Architect → Build → Refine",
    interests: ["Travelling", "Listening to Music", "Learning New Skills"],
  },

  interpersonalSkills: [
    "Problem Solving",
    "Teamwork",
    "Adaptability",
    "Time Management",
    "Self-discipline",
  ],
};

export const whatIBuildData = [
  {
    id: "web-apps",
    title: "Full-Stack Web Applications",
    subtitle: "Modern, responsive single-page web applications and interactive user interfaces.",
    tech: ["React.js", "JavaScript", "HTML5", "CSS3", "Tailwind CSS"],
    points: [
      "Modular, reusable component architecture with custom hooks",
      "Responsive, mobile-first layouts with smooth micro-interactions",
      "Clean API integration and asynchronous state handling",
    ],
  },
  {
    id: "python-automation",
    title: "Python Automation & Utilities",
    subtitle: "Scripting tools for document workflows, file management, and batch processing.",
    tech: ["Python", "File Handling", "PyPDF", "Automation Scripts"],
    points: [
      "Automated PDF merging, document parsing, and file organization",
      "Modular script structures designed for command-line execution",
      "Efficient processing reducing manual repetitive tasks",
    ],
  },
  {
    id: "ml-research",
    title: "Machine Learning & Predictive Models",
    subtitle: "Data preprocessing, feature engineering, and model evaluation on healthcare datasets.",
    tech: ["Python", "Scikit-Learn", "Data Preprocessing", "Evaluation Metrics"],
    points: [
      "Data cleaning, normalization, and feature selection",
      "Model training, cross-validation, and accuracy benchmarking",
      "Documented methodology and findings in formal research paper format",
    ],
  },
  {
    id: "dsa-core",
    title: "Core CS & Algorithmic Problem Solving",
    subtitle: "Designing efficient algorithms and solving computational challenges.",
    tech: ["Java", "C++", "Data Structures", "Algorithms"],
    points: [
      "Linear structures: dynamic arrays, linked lists, stacks, queues",
      "Non-linear structures: binary trees, BST traversal methods",
      "Divide-and-conquer algorithms, recursion, and sorting techniques",
    ],
  },
];

export const skillsSectionData = {
  eyebrow: "TECHNICAL TOOLKIT",
  heading: "Technologies I actively work with.",
  description: "A structured overview of programming languages, DSA concepts, web technologies, and developer tools from my engineering coursework and projects.",
  
  categories: [
    { id: "all", label: "All Technologies" },
    { id: "languages", label: "Languages" },
    { id: "dsa", label: "DSA & Core CS" },
    { id: "web", label: "Web Development" },
    { id: "database", label: "Database & Tools" },
  ],

  skills: [
    // 1. LANGUAGES
    {
      id: "java",
      name: "Java",
      category: "languages",
      categoryLabel: "Languages",
      purpose: "Object-oriented programming, data structures, algorithms, and backend foundations.",
      iconName: "FaJava",
      accentColor: "#f89820",
    },
    {
      id: "python",
      name: "Python",
      category: "languages",
      categoryLabel: "Languages",
      purpose: "Automation scripting, file management utilities, and machine learning models.",
      iconName: "FaPython",
      accentColor: "#3776ab",
    },
    {
      id: "cpp",
      name: "C++",
      category: "languages",
      categoryLabel: "Languages",
      purpose: "High-performance programming, problem solving, and standard library practice.",
      iconName: "SiCplusplus",
      accentColor: "#00599c",
    },
    {
      id: "c",
      name: "C",
      category: "languages",
      categoryLabel: "Languages",
      purpose: "Foundational procedural programming, pointers, memory addressing, and data representation.",
      iconName: "SiC",
      accentColor: "#a8b9cc",
    },
    {
      id: "javascript",
      name: "JavaScript",
      category: "languages",
      categoryLabel: "Languages",
      purpose: "Modern ES6+ web interactivity, asynchronous logic, DOM APIs, and dynamic state.",
      iconName: "SiJavascript",
      accentColor: "#f7df1e",
    },

    // 2. DATA STRUCTURES & ALGORITHMS
    {
      id: "dsa-arrays-lists",
      name: "Arrays & Linked Lists",
      category: "dsa",
      categoryLabel: "DSA & Core CS",
      purpose: "Linear data structures, pointer manipulation, dynamic sizing, and traversal algorithms.",
      iconName: "FiCode",
      accentColor: "#8b5cf6",
    },
    {
      id: "dsa-stacks-queues",
      name: "Stacks & Queues",
      category: "dsa",
      categoryLabel: "DSA & Core CS",
      purpose: "LIFO/FIFO mechanisms, expression evaluation, recursion tracking, and buffer queues.",
      iconName: "FiLayers",
      accentColor: "#ec4899",
    },
    {
      id: "dsa-trees",
      name: "Trees & Hierarchies",
      category: "dsa",
      categoryLabel: "DSA & Core CS",
      purpose: "Binary trees, BST traversal methods (Inorder, Preorder, Postorder), and recursive operations.",
      iconName: "FiServer",
      accentColor: "#10b981",
    },
    {
      id: "dsa-recursion-sorting",
      name: "Recursion & Sorting",
      category: "dsa",
      categoryLabel: "DSA & Core CS",
      purpose: "Divide-and-conquer strategy, QuickSort, MergeSort, Binary Search, and time complexity analysis.",
      iconName: "FiTerminal",
      accentColor: "#06b6d4",
    },

    // 3. WEB DEVELOPMENT
    {
      id: "react",
      name: "React.js",
      category: "web",
      categoryLabel: "Web Development",
      purpose: "Building modular, declarative component architectures, custom hooks, and single-page apps.",
      iconName: "FaReact",
      accentColor: "#61dafb",
    },
    {
      id: "html5",
      name: "HTML5",
      category: "web",
      categoryLabel: "Web Development",
      purpose: "Semantic markup, accessible page structure, and web content standards.",
      iconName: "SiHtml5",
      accentColor: "#e34f26",
    },
    {
      id: "css3",
      name: "CSS3",
      category: "web",
      categoryLabel: "Web Development",
      purpose: "Responsive layouts, Flexbox, Grid, clean typography, and smooth transitions.",
      iconName: "SiCss",
      accentColor: "#1572b6",
    },
    {
      id: "tailwind",
      name: "Tailwind CSS",
      category: "web",
      categoryLabel: "Web Development",
      purpose: "Utility-first CSS styling, responsive breakpoint control, and dark mode theming.",
      iconName: "SiTailwindcss",
      accentColor: "#06b6d4",
    },

    // 4. DATABASE & TOOLS
    {
      id: "mysql",
      name: "MySQL",
      category: "database",
      categoryLabel: "Database & Tools",
      purpose: "Relational schema design, entity modeling, primary/foreign keys, joins, and SQL querying.",
      iconName: "SiMysql",
      accentColor: "#00758f",
    },
    {
      id: "git-github",
      name: "Git & GitHub",
      category: "database",
      categoryLabel: "Database & Tools",
      purpose: "Version control, commit history, branching workflows, collaborative repositories, and releases.",
      iconName: "FaGitAlt",
      accentColor: "#f05032",
    },
    {
      id: "vscode",
      name: "VS Code",
      category: "database",
      categoryLabel: "Database & Tools",
      purpose: "Primary development editor with extensions, debugger integration, and terminal workflows.",
      iconName: "VscCode",
      accentColor: "#007acc",
    },
    {
      id: "firebase",
      name: "Firebase",
      category: "database",
      categoryLabel: "Database & Tools",
      purpose: "Cloud backend services, authentication management, and application deployment.",
      iconName: "SiFirebase",
      accentColor: "#ffca28",
    },
  ],
};

export const projectsData = [
  {
    id: "personal-portfolio",
    title: "Personal Developer Portfolio",
    subtitle: "Interactive developer portfolio with modern React and Tailwind CSS.",
    description: "Designed and engineered a responsive personal portfolio website showcasing software engineering projects, technical skills, certifications, and academic background with an interactive character stage and live GitHub integration.",
    highlights: [
      "Built modular, accessible React components with custom hooks and responsive layouts",
      "Created interactive character stage with 3D mouse parallax and smooth spring physics",
      "Integrated dynamic GitHub API fetching for public repository activity",
    ],
    tags: ["React", "JavaScript", "HTML5", "CSS3", "Tailwind CSS", "Framer Motion"],
    category: "Web Development",
    featured: true,
    liveUrl: "https://gulshansaini22.github.io",
    githubUrl: "https://github.com/gulshansaini22/gulshan-portfolio",
  },
  {
    id: "library-management-system",
    title: "Library Management System",
    subtitle: "Full-stack application for managing book inventories, issues, and member records.",
    description: "Developed a full-stack library management system featuring catalog browsing, book issue/return tracking, member authentication, and administrative inventory controls.",
    highlights: [
      "Designed clean interactive frontend in React with responsive data tables and forms",
      "Engineered backend business logic for book tracking, availability states, and search filters",
      "Organized relational schema for books, authors, categories, and member transactions",
    ],
    tags: ["React", "JavaScript", "Full-Stack", "MySQL", "REST API"],
    category: "Web Development",
    featured: true,
    githubUrl: "https://github.com/gulshansaini22/library-management-system",
  },
  {
    id: "pdf-toolbox",
    title: "PDF Toolbox (Python)",
    subtitle: "Python utility for document automation, merging, and file management.",
    description: "Developed a Python utility to merge, manage, and process PDF documents utilizing file handling techniques and automation scripts for everyday document workflows.",
    highlights: [
      "Automated document consolidation using Python file handling and PDF manipulation scripts",
      "Implemented modular code structure adhering to clean scripting practices",
      "Designed for batch processing and command-line execution",
    ],
    tags: ["Python", "Automation", "File Handling", "Scripts", "Modular Architecture"],
    category: "Python / Automation",
    featured: true,
    githubUrl: "https://github.com/gulshansaini22",
  },
  {
    id: "disease-prediction-model",
    title: "Disease Prediction Model — Research Paper",
    subtitle: "Machine learning model on medical datasets with research paper documentation.",
    description: "Created a predictive machine learning model utilizing healthcare datasets, incorporating data preprocessing, feature engineering, model training, and performance evaluation documented in research paper format.",
    highlights: [
      "Performed data cleaning, missing-value handling, feature normalization, and data exploration",
      "Evaluated classification models using accuracy, precision, and recall metrics",
      "Documented methodology, experimental findings, and insights in formal research paper format",
    ],
    tags: ["Python", "Machine Learning", "Data Preprocessing", "Feature Engineering", "Research Paper"],
    category: "Machine Learning / Research",
    featured: true,
    githubUrl: "https://github.com/gulshansaini22",
  },
  {
    id: "placement-tracker-system",
    title: "Placement Tracker System",
    subtitle: "Student placement and drive tracking management system.",
    description: "Engineered a tracker utility to record student applications, eligibility criteria, interview rounds, and placement drive statuses.",
    highlights: [
      "Structured application pipeline tracking student interview rounds and results",
      "Implemented structured filtering by company, batch, and selection status",
    ],
    tags: ["JavaScript", "Web Development", "Database", "Tracker"],
    category: "Web Development",
    featured: false,
    githubUrl: "https://github.com/gulshansaini22/placement-tracker-system",
  },
];

export const educationData = [
  {
    id: "edu-cu",
    degree: "Bachelor of Engineering in Computer Science",
    institution: "Chandigarh University",
    duration: "2023 – 2027",
    score: "CGPA: 7.2",
    location: "Punjab, India",
    description: "Pursuing undergraduate engineering with an emphasis on core computer science foundations, algorithms, object-oriented software engineering, relational database systems, and full-stack development.",
    coursework: [
      "Data Structures & Algorithms (Arrays, Linked Lists, Trees, Stacks, Queues)",
      "Object-Oriented Programming (Java / C++)",
      "Relational Database Management Systems (MySQL)",
      "Full-Stack Web Development (React & JavaScript)",
      "Operating Systems & Computer Networks",
    ],
    achievements: [
      "Consistent academic record with 7.2 CGPA",
      "Completed hands-on software training and technical certifications",
    ],
  },
  {
    id: "edu-intermediate",
    degree: "Senior Secondary / Intermediate (Class XII)",
    institution: "Prince Academy of Higher Education (CBSE)",
    duration: "2022 – 2023",
    score: "70%",
    location: "India",
    description: "Completed higher secondary education with a strong analytical focus on Mathematics, Science, and Computer Science foundations.",
    coursework: ["Physics", "Chemistry", "Mathematics", "Computer Science"],
    achievements: ["Successfully completed CBSE Class XII board examinations with 70%"],
  },
  {
    id: "edu-matriculation",
    degree: "Secondary School / Matriculation (Class X)",
    institution: "Prince Academy of Higher Education (CBSE)",
    duration: "2020 – 2021",
    score: "84%",
    location: "India",
    description: "Foundational secondary school education emphasizing academic excellence in Mathematics and General Sciences.",
    coursework: ["Mathematics", "Science", "Social Science", "Languages"],
    achievements: ["Achieved 84% distinction in CBSE Class X board examinations"],
  },
];

export const certificationsData = [
  {
    id: "cert-react",
    title: "Summer Training – Web Programming (React JS)",
    issuer: "Chandigarh University / Training Partner",
    period: "Sep 2025 – Oct 2025",
    description: "Hands-on intensive training covering modern React fundamentals, component state, hooks, component architecture, and responsive application development.",
    badge: "Web Development",
    iconName: "FaReact",
    accentColor: "#61dafb",
  },
  {
    id: "cert-dsa-java",
    title: "Data Structures and Algorithms using Java",
    issuer: "Infosys Springboard",
    period: "May 2025 – Jun 2025",
    description: "Comprehensive certification covering linear and non-linear data structures, recursion, sorting algorithms, and algorithmic problem-solving in Java.",
    badge: "Core CS & DSA",
    iconName: "FaJava",
    accentColor: "#f89820",
  },
  {
    id: "cert-ethical-hacking",
    title: "Basics of Ethical Hacking",
    issuer: "Chandigarh University",
    period: "Dec 2024 – Jan 2025",
    description: "Foundational coursework in cybersecurity fundamentals, network protocols, vulnerability concepts, and security best practices.",
    badge: "Cybersecurity",
    iconName: "FiShield",
    accentColor: "#10b981",
  },
  {
    id: "cert-genai",
    title: "Introduction to Generative AI",
    issuer: "Google Cloud",
    period: "Aug 2024 – Oct 2024",
    description: "Explored generative AI concepts, large language models (LLMs), prompt engineering fundamentals, and Google Cloud AI tooling.",
    badge: "AI & Cloud",
    iconName: "SiGooglecloud",
    accentColor: "#4285f4",
  },
];

export const navLinks = [
  { id: "hero", label: "Home", href: "#hero" },
  { id: "about", label: "About", href: "#about" },
  { id: "services", label: "Focus", href: "#services" },
  { id: "skills", label: "Stack", href: "#skills" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "github", label: "GitHub", href: "#github" },
  { id: "education", label: "Education", href: "#education" },
  { id: "contact", label: "Contact", href: "#contact" },
];
