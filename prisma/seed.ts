import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

type SeedLesson = { title: string; youtubeId: string };
type SeedCourse = {
  title: string;
  subtitle: string;
  description: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  category: string;
  instructor: string;
  tags: string[];
  featured?: boolean;
  lessons: SeedLesson[];
};

const categories = [
  { name: "Web Development", slug: "web-development", emoji: "🌐", description: "HTML, CSS, JavaScript and everything the browser speaks." },
  { name: "React & Next.js", slug: "react", emoji: "⚛️", description: "Component-driven interfaces and full-stack React apps." },
  { name: "Programming Languages", slug: "programming", emoji: "💻", description: "Python, Java, C++ and the fundamentals behind every language." },
  { name: "Backend & Databases", slug: "backend", emoji: "🗄️", description: "Servers, APIs, SQL and the data layer." },
  { name: "DevOps & Cloud", slug: "devops", emoji: "☁️", description: "Ship and scale with Linux, Docker, Kubernetes and AWS." },
  { name: "Data & AI", slug: "data-ai", emoji: "🤖", description: "Data science, machine learning and modern AI." },
  { name: "Mobile Apps", slug: "mobile", emoji: "📱", description: "Build real apps for iOS and Android." },
  { name: "Design & UI/UX", slug: "design", emoji: "🎨", description: "Interfaces people actually enjoy using." },
  { name: "Computer Science", slug: "cs", emoji: "🧠", description: "Algorithms, data structures and how computers think." },
  { name: "Tools & Workflow", slug: "tools", emoji: "🛠️", description: "Git, GitHub and the daily developer toolkit." },
];

const courses: SeedCourse[] = [
  {
    title: "HTML & CSS Fundamentals",
    subtitle: "The foundation of every website you have ever used.",
    description:
      "Start with semantic HTML, then learn how CSS actually lays a page out. By the end of this track you can turn an empty file into a clean, structured website that works on real devices.",
    level: "Beginner",
    category: "web-development",
    instructor: "freeCodeCamp · Traversy Media",
    tags: ["HTML", "CSS", "Layout"],
    featured: true,
    lessons: [
      { title: "Learn HTML – Full Tutorial for Beginners", youtubeId: "kUMe1FH4CHE" },
      { title: "HTML Full Course – Build a Website Tutorial", youtubeId: "pQN-pnXPaVg" },
      { title: "CSS Tutorial – Full Course for Beginners", youtubeId: "OXGznpKZ_sA" },
      { title: "CSS Crash Course for Absolute Beginners", youtubeId: "yfoY53QXEnI" },
      { title: "Learn HTML5 and CSS3 from Scratch", youtubeId: "mU6anWqZJcc" },
    ],
  },
  {
    title: "Responsive Web Design",
    subtitle: "Design once, look great on every screen.",
    description:
      "Fluid grids, media queries and responsive thinking. Learn how to make layouts that feel intentional on a phone, a tablet and a widescreen monitor instead of just shrinking.",
    level: "Beginner",
    category: "web-development",
    instructor: "freeCodeCamp",
    tags: ["CSS", "Responsive", "Media Queries"],
    lessons: [
      { title: "Introduction to Responsive Web Design", youtubeId: "srvUrASNj0s" },
      { title: "CSS Tutorial – Zero to Hero", youtubeId: "1Rs2ND1ryYc" },
      { title: "Build 15 JavaScript Projects", youtubeId: "3PHXvlpOkf4" },
    ],
  },
  {
    title: "JavaScript from Zero to Hero",
    subtitle: "The language that makes the web interactive.",
    description:
      "Variables, functions, the DOM, events and modern ES6 syntax. This track is the bridge from static pages to applications — and it ends with a full frontend bootcamp.",
    level: "Beginner",
    category: "web-development",
    instructor: "freeCodeCamp · Mosh · Traversy",
    tags: ["JavaScript", "DOM", "ES6"],
    featured: true,
    lessons: [
      { title: "Learn JavaScript – Full Course for Beginners", youtubeId: "PkZNo7MFNFg" },
      { title: "JavaScript Crash Course for Beginners", youtubeId: "hdI2bqOjy3c" },
      { title: "JavaScript Course for Beginners – Your First Step", youtubeId: "W6NZfCO5SIk" },
      { title: "JavaScript Programming – Full Course", youtubeId: "jS4aFq5-91M" },
      { title: "Frontend Web Development Bootcamp", youtubeId: "zJSY8tbf_ys" },
    ],
  },
  {
    title: "Tailwind CSS Crash Course",
    subtitle: "Utility-first CSS without the guesswork.",
    description:
      "Skip the naming debates. Learn how utility classes, responsive variants and design tokens come together so you can build polished interfaces straight in your markup.",
    level: "Intermediate",
    category: "web-development",
    instructor: "freeCodeCamp · JavaScript Mastery",
    tags: ["Tailwind", "CSS", "UI"],
    lessons: [
      { title: "Learn Tailwind CSS – Course for Beginners", youtubeId: "ft30zcMlFao" },
      { title: "Tailwind CSS v4 Full Course", youtubeId: "6biMWgD6_JY" },
      { title: "Build a Discord-inspired Animated Navbar", youtubeId: "pfaSUYaSgRo" },
    ],
  },
  {
    title: "Modern React",
    subtitle: "Build interfaces out of small, reusable pieces.",
    description:
      "Components, props, state and hooks — the mental model behind React. Follow along with three complete courses and end up comfortable building real, interactive UIs.",
    level: "Intermediate",
    category: "react",
    instructor: "Mosh · Traversy · freeCodeCamp",
    tags: ["React", "Hooks", "Components"],
    featured: true,
    lessons: [
      { title: "React Tutorial for Beginners", youtubeId: "SqcY0GlETPk" },
      { title: "React JS Crash Course", youtubeId: "w7ejDZ8SWv8" },
      { title: "React Course – Beginner's Tutorial", youtubeId: "bMknfKXIFA8" },
    ],
  },
  {
    title: "Next.js Full-Stack",
    subtitle: "From component library to production app.",
    description:
      "Routing, server components, data fetching and deployment. Take what you know about React and turn it into a full-stack application that ships to the web.",
    level: "Intermediate",
    category: "react",
    instructor: "Fireship · freeCodeCamp · JS Mastery",
    tags: ["Next.js", "App Router", "Full-Stack"],
    featured: true,
    lessons: [
      { title: "Next.js in 100 Seconds", youtubeId: "Sklc_fQBmcs" },
      { title: "Next.js for Beginners – Full Course", youtubeId: "1WmNXEVia8I" },
      { title: "Next.js Full Course – Build and Deploy", youtubeId: "wm5gMKuwSYk" },
    ],
  },
  {
    title: "Python for Beginners",
    subtitle: "The friendliest first language — and a serious tool.",
    description:
      "Syntax, loops, functions, files and a first look at real projects. Python is the most practical first language in 2026: automation, scripts, data and AI all start here.",
    level: "Beginner",
    category: "programming",
    instructor: "Mosh · freeCodeCamp",
    tags: ["Python", "Automation", "Scripting"],
    featured: true,
    lessons: [
      { title: "Python Full Course for Beginners", youtubeId: "_uQrJ0TkZlc" },
      { title: "Python for Beginners – Learn Coding in 1 Hour", youtubeId: "kqtD5dpn9C8" },
      { title: "Learn Python – Full Course for Beginners", youtubeId: "rfscVS0vtbw" },
      { title: "Python for Beginners – Full Course", youtubeId: "eWRfhZUzrAc" },
    ],
  },
  {
    title: "TypeScript Masterclass",
    subtitle: "JavaScript with a safety net.",
    description:
      "Types, interfaces, generics and why the whole industry moved. Learn to catch bugs in the editor instead of in production without losing the flexibility of JavaScript.",
    level: "Intermediate",
    category: "programming",
    instructor: "Fireship · Academind",
    tags: ["TypeScript", "Types", "JavaScript"],
    lessons: [
      { title: "TypeScript in 100 Seconds", youtubeId: "zQnBQ4tB3ZA" },
      { title: "TypeScript Course for Beginners", youtubeId: "BwuLxPH8IDs" },
    ],
  },
  {
    title: "Java Essentials",
    subtitle: "The language behind Android, banks and big systems.",
    description:
      "Objects, classes, inheritance and the JVM. A structured introduction to one of the most widely used languages in enterprise and Android development.",
    level: "Beginner",
    category: "programming",
    instructor: "Mosh · freeCodeCamp",
    tags: ["Java", "OOP"],
    lessons: [
      { title: "Java Full Course for Beginners", youtubeId: "eIrMbAQSU34" },
      { title: "Java Programming for Beginners – Full Course", youtubeId: "A74TOX803D0" },
    ],
  },
  {
    title: "C++ from Scratch",
    subtitle: "Speed, memory and the machinery under the hood.",
    description:
      "Pointers, references, object-oriented design and performance. A deep track for people who want to understand what higher-level languages hide from them.",
    level: "Beginner",
    category: "programming",
    instructor: "freeCodeCamp",
    tags: ["C++", "Systems", "Performance"],
    lessons: [
      { title: "C++ Tutorial for Beginners – Full Course", youtubeId: "vLnPwxZdW4Y" },
      { title: "C++ Programming Course – Beginner to Advanced", youtubeId: "8jLOx1hD3_o" },
    ],
  },
  {
    title: "Go for Backend Developers",
    subtitle: "Simple syntax, serious concurrency.",
    description:
      "Go is small enough to learn in a weekend and powerful enough to run production services. Cover the syntax, tooling and patterns that make Go a backend favourite.",
    level: "Intermediate",
    category: "programming",
    instructor: "freeCodeCamp",
    tags: ["Go", "Concurrency", "Backend"],
    lessons: [{ title: "Learn Go Programming – Full Course", youtubeId: "YS4e4q9oBaU" }],
  },
  {
    title: "Rust Complete Course",
    subtitle: "Memory safety without a garbage collector.",
    description:
      "Ownership, borrowing, lifetimes and the compiler that has your back. A demanding but rewarding course for developers ready to level up their systems skills.",
    level: "Advanced",
    category: "programming",
    instructor: "freeCodeCamp",
    tags: ["Rust", "Systems", "Safety"],
    lessons: [{ title: "Learn Rust Programming – Complete Course", youtubeId: "BpPEoZW5IiY" }],
  },
  {
    title: "C# & .NET Foundations",
    subtitle: "Build desktop, web and game projects in one ecosystem.",
    description:
      "A friendly path into C# and the .NET platform — the same language used for enterprise apps, web APIs and Unity games.",
    level: "Beginner",
    category: "programming",
    instructor: "freeCodeCamp",
    tags: ["C#", ".NET"],
    lessons: [{ title: "C# Tutorial – Full Course for Beginners", youtubeId: "GhQdlIFylQ8" }],
  },
  {
    title: "Node.js, Express & APIs",
    subtitle: "JavaScript on the server, end to end.",
    description:
      "Run JavaScript outside the browser, build HTTP servers with Express and design REST APIs that a real frontend can consume. One language, both sides of the stack.",
    level: "Intermediate",
    category: "backend",
    instructor: "Mosh · Traversy · freeCodeCamp",
    tags: ["Node.js", "Express", "REST"],
    featured: true,
    lessons: [
      { title: "Node.js Tutorial for Beginners – Learn Node in 1 Hour", youtubeId: "TlB_eWDSMt4" },
      { title: "Node.js Crash Course", youtubeId: "fBNz5xF-Kx4" },
      { title: "Node.js and Express.js – Full Course", youtubeId: "Oe421EPjeBE" },
      { title: "Learn Express JS in 35 Minutes", youtubeId: "SccSCuHhOw0" },
      { title: "APIs for Beginners", youtubeId: "WXsD0ZgxjRw" },
    ],
  },
  {
    title: "SQL & Databases",
    subtitle: "Ask better questions of your data.",
    description:
      "SELECT, JOIN, GROUP BY and schema design. Every app eventually stores data — this track makes sure you can query it confidently.",
    level: "Beginner",
    category: "backend",
    instructor: "freeCodeCamp · Mosh",
    tags: ["SQL", "Databases", "Queries"],
    lessons: [
      { title: "SQL Tutorial – Full Database Course", youtubeId: "HXV3zeQKqGY" },
      { title: "SQL Course for Beginners – Full Course", youtubeId: "7S_tz1z_5bA" },
    ],
  },
  {
    title: "Django Web Development",
    subtitle: "Production-ready Python backends, batteries included.",
    description:
      "Models, views, templates and admin. Django is the fastest way to go from an idea to a working, database-backed Python web app.",
    level: "Intermediate",
    category: "backend",
    instructor: "Mosh · freeCodeCamp",
    tags: ["Django", "Python", "Backend"],
    lessons: [
      { title: "Django Tutorial for Beginners – Build Powerful Backends", youtubeId: "rHux0gMZ3Eg" },
      { title: "Python Django Web Framework – Full Course", youtubeId: "F5mRW0jo-U4" },
    ],
  },
  {
    title: "GraphQL Essentials",
    subtitle: "One endpoint, exactly the data you asked for.",
    description:
      "Schemas, resolvers and queries. Understand when GraphQL beats REST and how to build an API that clients actually enjoy consuming.",
    level: "Advanced",
    category: "backend",
    instructor: "freeCodeCamp · Net Ninja",
    tags: ["GraphQL", "APIs"],
    lessons: [
      { title: "GraphQL Full Course – Novice to Expert", youtubeId: "ed8SzALpx1Q" },
      { title: "Introduction to GraphQL", youtubeId: "Y0lDGjwRYKw" },
    ],
  },
  {
    title: "PHP for the Web",
    subtitle: "The language still powering a huge share of the web.",
    description:
      "A complete introduction to server-side PHP: syntax, forms, sessions and working with a database. Perfect for traditional hosting and WordPress-adjacent work.",
    level: "Beginner",
    category: "backend",
    instructor: "freeCodeCamp",
    tags: ["PHP", "Backend"],
    lessons: [{ title: "PHP Programming Language Tutorial – Full Course", youtubeId: "OK_JCtrrv-c" }],
  },
  {
    title: "Docker & Kubernetes",
    subtitle: "Package it once, run it anywhere.",
    description:
      "Containers, images, volumes and orchestration. Learn the tooling that modern teams use to ship the same build from a laptop to production.",
    level: "Intermediate",
    category: "devops",
    instructor: "TechWorld with Nana",
    tags: ["Docker", "Kubernetes", "Containers"],
    featured: true,
    lessons: [
      { title: "Docker Tutorial for Beginners – Full Course", youtubeId: "3c-iBn73dDE" },
      { title: "Kubernetes Tutorial for Beginners – Full Course", youtubeId: "X48VuDVv0do" },
    ],
  },
  {
    title: "Linux for Developers",
    subtitle: "The command line is a superpower.",
    description:
      "Files, permissions, processes, pipes and SSH. Most servers in the world run Linux — this is the practical survival guide every developer should have.",
    level: "Beginner",
    category: "devops",
    instructor: "freeCodeCamp",
    tags: ["Linux", "Terminal", "Shell"],
    lessons: [
      { title: "Linux Operating System – Crash Course", youtubeId: "ROjZy1WbCIA" },
      { title: "Introduction to Linux – Full Course", youtubeId: "sWbUDq4S6Y8" },
    ],
  },
  {
    title: "AWS Cloud Bootcamp",
    subtitle: "Deploy real infrastructure on the world's biggest cloud.",
    description:
      "EC2, S3, IAM and networking explained by doing. A long-form bootcamp that takes you from localhost to cloud deployments.",
    level: "Advanced",
    category: "devops",
    instructor: "freeCodeCamp",
    tags: ["AWS", "Cloud", "Infrastructure"],
    lessons: [{ title: "AWS Cloud Complete Bootcamp Course", youtubeId: "zA8guDqfv40" }],
  },
  {
    title: "Git & GitHub",
    subtitle: "Version control without the fear.",
    description:
      "Commits, branches, merges and pull requests. Stop zipping folders named final-final-v2 and start collaborating like a professional team.",
    level: "Beginner",
    category: "tools",
    instructor: "freeCodeCamp",
    tags: ["Git", "GitHub", "Version Control"],
    lessons: [{ title: "Git and GitHub for Beginners – Crash Course", youtubeId: "RGOj5yH7evk" }],
  },
  {
    title: "Data Science with Python",
    subtitle: "Turn raw tables into actual answers.",
    description:
      "Notebooks, NumPy and pandas. Learn to clean, explore and visualise data before you ever touch a machine learning model.",
    level: "Beginner",
    category: "data-ai",
    instructor: "freeCodeCamp · Keith Galli",
    tags: ["Data Science", "Pandas", "Python"],
    lessons: [
      { title: "Learn Data Science – Full Course for Beginners", youtubeId: "ua-CiDNNj30" },
      { title: "Complete Python Pandas Data Science Tutorial", youtubeId: "vmEHCJofslg" },
    ],
  },
  {
    title: "Machine Learning",
    subtitle: "Models that learn from data instead of rules.",
    description:
      "Regression, classification, evaluation and scikit-learn. A hands-on introduction to the ideas behind modern prediction systems.",
    level: "Intermediate",
    category: "data-ai",
    instructor: "freeCodeCamp",
    tags: ["Machine Learning", "Scikit-learn"],
    lessons: [
      { title: "Machine Learning for Everybody – Full Course", youtubeId: "i_LwzRVP7bg" },
      { title: "Machine Learning Course for Beginners", youtubeId: "NWONeJKn6kc" },
    ],
  },
  {
    title: "Deep Learning & LLMs",
    subtitle: "What is actually happening inside a neural network?",
    description:
      "Neurons, gradients and transformers, explained visually and then in depth. Go from curiosity to a working understanding of how models like ChatGPT are built and trained.",
    level: "Advanced",
    category: "data-ai",
    instructor: "3Blue1Brown · Andrej Karpathy",
    tags: ["Neural Networks", "LLMs", "AI"],
    lessons: [
      { title: "But What Is a Neural Network?", youtubeId: "aircAruvnKk" },
      { title: "Deep Dive into LLMs like ChatGPT", youtubeId: "7xTGNNLPyMI" },
    ],
  },
  {
    title: "React Native",
    subtitle: "One codebase, real iOS and Android apps.",
    description:
      "Take your React knowledge to mobile. Components, navigation and native APIs, all in JavaScript, with an app you can run on your own phone.",
    level: "Intermediate",
    category: "mobile",
    instructor: "Programming with Mosh",
    tags: ["React Native", "Mobile", "JavaScript"],
    lessons: [{ title: "React Native Tutorial for Beginners", youtubeId: "0-S5a0eXPoc" }],
  },
  {
    title: "Flutter Crash Course",
    subtitle: "Beautiful cross-platform apps with Dart.",
    description:
      "Widgets, layout and hot reload. Flutter lets you build pixel-perfect apps for iOS, Android, web and desktop from a single codebase.",
    level: "Beginner",
    category: "mobile",
    instructor: "Net Ninja · Academind",
    tags: ["Flutter", "Dart", "Mobile"],
    lessons: [
      { title: "Flutter Tutorial for Beginners – Intro & Setup", youtubeId: "1ukSR1GRtMU" },
      { title: "Flutter Crash Course for Beginners", youtubeId: "x0uinJvhNxI" },
    ],
  },
  {
    title: "Android with Kotlin",
    subtitle: "Native Android, written the modern way.",
    description:
      "Kotlin fundamentals for Android development: syntax, classes and the idioms that make Google's preferred language so pleasant to write.",
    level: "Beginner",
    category: "mobile",
    instructor: "freeCodeCamp",
    tags: ["Kotlin", "Android"],
    lessons: [{ title: "Kotlin Course – Tutorial for Beginners", youtubeId: "F9UC9DY-vIU" }],
  },
  {
    title: "UI/UX Design with Figma",
    subtitle: "Design the experience before you build it.",
    description:
      "Wireframes, components, prototypes and usability. Learn to design interfaces in Figma that are easy to hand off and pleasant to use.",
    level: "Beginner",
    category: "design",
    instructor: "freeCodeCamp · Bring Your Own Laptop · AJ&Smart",
    tags: ["Figma", "UI", "UX", "Prototyping"],
    featured: true,
    lessons: [
      { title: "UI/UX Design – Wireframe, Mockup & Design in Figma", youtubeId: "c9Wg6Cb_YlU" },
      { title: "Free Figma UX Design UI Essentials Course", youtubeId: "kbZejnPXyLM" },
      { title: "Figma UI Design Tutorial – Get Started in 24 Minutes", youtubeId: "FTFaQWZBqQ8" },
    ],
  },
  {
    title: "Data Structures & Algorithms",
    subtitle: "The ideas that separate coders from engineers.",
    description:
      "Arrays, trees, graphs, sorting and complexity. Essential theory for interviews — and for writing code that does not fall over at scale.",
    level: "Intermediate",
    category: "cs",
    instructor: "freeCodeCamp",
    tags: ["Algorithms", "Data Structures", "Interview"],
    featured: true,
    lessons: [
      { title: "Data Structures – Easy to Advanced", youtubeId: "RBSGKlAvoiM" },
      { title: "Algorithms and Data Structures – Full Course", youtubeId: "8hly31xKli0" },
    ],
  },
  {
    title: "Computer Science Fundamentals",
    subtitle: "Start here if you are brand new to code.",
    description:
      "What a program is, how computers execute it and the vocabulary every developer shares. A gentle on-ramp before you pick a language.",
    level: "Beginner",
    category: "cs",
    instructor: "freeCodeCamp",
    tags: ["CS", "Programming Basics"],
    lessons: [{ title: "Introduction to Programming and Computer Science", youtubeId: "zOjov-2OZ0E" }],
  },
  {
    title: "Blockchain & Web3",
    subtitle: "Smart contracts and the decentralized web.",
    description:
      "Solidity, wallets, gas and full-stack dApps. A long-form course that goes from blockchain basics all the way to deploying your own contracts.",
    level: "Advanced",
    category: "cs",
    instructor: "freeCodeCamp",
    tags: ["Blockchain", "Solidity", "Web3"],
    lessons: [{ title: "Learn Blockchain, Solidity and Web3", youtubeId: "gyMwXuJrbJQ" }],
  },
  {
    title: "CSS Grid & Flexbox Mastery",
    subtitle: "The two layout systems behind every modern page.",
    description:
      "Stop guessing at widths and floats. Learn when to reach for flexbox, when grid is the better tool, and how to build complex, responsive layouts with just a few lines of CSS.",
    level: "Intermediate",
    category: "web-development",
    instructor: "Kevin Powell",
    tags: ["CSS", "Grid", "Flexbox", "Layout"],
    lessons: [
      { title: "Flexbox vs Grid – How to Decide", youtubeId: "3elGSZSWTbM" },
      { title: "Learn CSS Grid the Easy Way", youtubeId: "rg7Fvvl3taU" },
    ],
  },
  {
    title: "Vue.js Essentials",
    subtitle: "The progressive framework that stays out of your way.",
    description:
      "Reactive data, components, directives and single-file templates. Vue is famously approachable, and this course takes you from the very first app to a structure you can grow with.",
    level: "Beginner",
    category: "web-development",
    instructor: "freeCodeCamp",
    tags: ["Vue", "JavaScript", "Frontend"],
    lessons: [{ title: "Vue.js Course for Beginners", youtubeId: "FXpIoQ_rT_c" }],
  },
  {
    title: "Angular Fundamentals",
    subtitle: "A full framework for large, structured frontends.",
    description:
      "Components, templates, dependency injection and TypeScript-first design. Angular gives big teams a shared structure — learn the pieces and how they fit together.",
    level: "Intermediate",
    category: "web-development",
    instructor: "freeCodeCamp · Fireship",
    tags: ["Angular", "TypeScript", "Frontend"],
    lessons: [
      { title: "Angular for Beginners – Full Course", youtubeId: "3qBXWUpoPHo" },
      { title: "Angular in 100 Seconds", youtubeId: "Ata9cSC2WpM" },
    ],
  },
  {
    title: "Svelte Fundamentals",
    subtitle: "Compile-time reactivity with almost no boilerplate.",
    description:
      "Svelte moves the hard work to build time, giving you smaller bundles and simpler components. Cover the syntax, reactivity and component model that make it so pleasant to write.",
    level: "Intermediate",
    category: "web-development",
    instructor: "freeCodeCamp",
    tags: ["Svelte", "JavaScript", "Frontend"],
    lessons: [
      { title: "Learn Svelte – Full Course for Beginners", youtubeId: "UGBJHYpHPvA" },
      { title: "Svelte Tutorial – Is It Better Than React?", youtubeId: "vhGiGqZ78Rs" },
      { title: "Learn the Svelte JavaScript Framework", youtubeId: "ujbE0mzX-CU" },
    ],
  },
  {
    title: "React Hooks Deep Dive",
    subtitle: "State and side effects, the modern React way.",
    description:
      "useState, useEffect, useMemo, useReducer and the rules behind them. Go past copying examples and build a real mental model of how hooks work and when to use each one.",
    level: "Intermediate",
    category: "react",
    instructor: "Fireship · PedroTech",
    tags: ["React", "Hooks", "State"],
    lessons: [
      { title: "10 React Hooks Explained", youtubeId: "TNhaISOUy6Q" },
      { title: "React Hooks Course – All Hooks Explained", youtubeId: "LlvBzyy-558" },
    ],
  },
  {
    title: "Redux Toolkit",
    subtitle: "Predictable state for applications that keep growing.",
    description:
      "Slices, actions, reducers and the store. Redux Toolkit removes the old boilerplate and gives large React apps a single, debuggable source of truth.",
    level: "Intermediate",
    category: "react",
    instructor: "freeCodeCamp · Mark Erikson",
    tags: ["Redux", "State Management", "React"],
    lessons: [
      { title: "Redux Toolkit Tutorial", youtubeId: "bbkBuqC1rU4" },
      { title: "Let's Learn Modern Redux", youtubeId: "9zySeP5vH9c" },
    ],
  },
  {
    title: "React Router & Data Fetching",
    subtitle: "Multi-page apps and server data without the mess.",
    description:
      "Client-side routing, nested layouts, loaders and caching. Learn how React apps move between screens and fetch data without making the user wait.",
    level: "Intermediate",
    category: "react",
    instructor: "Web Dev Simplified · Fireship",
    tags: ["React Router", "React Query", "Data Fetching"],
    lessons: [
      { title: "Learn React Router v6 in 45 Minutes", youtubeId: "Ul3y1LXxzdU" },
      { title: "React Query in 100 Seconds", youtubeId: "novnyCaa7To" },
    ],
  },
  {
    title: "Ruby Programming",
    subtitle: "A language designed to make programmers happy.",
    description:
      "Objects, blocks, collections and idiomatic Ruby. A complete introduction to the language behind Rails, home of some of the friendliest syntax in programming.",
    level: "Beginner",
    category: "programming",
    instructor: "freeCodeCamp",
    tags: ["Ruby", "OOP"],
    lessons: [{ title: "Ruby Programming Language – Full Course", youtubeId: "t_ispmWmdjY" }],
  },
  {
    title: "FastAPI",
    subtitle: "Modern, fast Python APIs with automatic docs.",
    description:
      "Typed request models, dependency injection and async endpoints. FastAPI gives you validation and interactive documentation for free — perfect for Python backends.",
    level: "Intermediate",
    category: "backend",
    instructor: "freeCodeCamp · Sarthaksavvy",
    tags: ["FastAPI", "Python", "APIs"],
    lessons: [
      { title: "Python API Development – Comprehensive Course", youtubeId: "0sOvCWFmrtA" },
      { title: "FastAPI – Full Course", youtubeId: "7t2alSnE2-I" },
    ],
  },
  {
    title: "Spring Boot",
    subtitle: "Production Java services without the XML.",
    description:
      "REST controllers, dependency injection, JPA and configuration. Spring Boot is the default choice for Java backends — learn how to stand up a real service quickly.",
    level: "Intermediate",
    category: "backend",
    instructor: "Amigoscode",
    tags: ["Java", "Spring Boot", "REST"],
    lessons: [{ title: "Spring Boot Tutorial – Full Course", youtubeId: "9SGDpanrc8U" }],
  },
  {
    title: "PostgreSQL",
    subtitle: "The database that scales from side project to unicorn.",
    description:
      "Schemas, indexes, joins and transactions. PostgreSQL is powerful, standards-compliant and free — this course takes you from first table to confident queries.",
    level: "Beginner",
    category: "backend",
    instructor: "freeCodeCamp",
    tags: ["PostgreSQL", "SQL", "Databases"],
    lessons: [
      { title: "Learn PostgreSQL – Full Course for Beginners", youtubeId: "qw--VYLpxG4" },
      { title: "PostgreSQL Tutorial for Beginners", youtubeId: "SpfIwlAYaKk" },
    ],
  },
  {
    title: "MongoDB",
    subtitle: "Flexible documents for apps that change shape.",
    description:
      "Collections, documents, queries and aggregation. Learn when a document database beats a relational one, and how to model data that evolves.",
    level: "Beginner",
    category: "backend",
    instructor: "Web Dev Simplified · Net Ninja",
    tags: ["MongoDB", "NoSQL", "Databases"],
    lessons: [
      { title: "MongoDB Crash Course", youtubeId: "ofme2o29ngU" },
      { title: "Complete MongoDB Tutorial – What Is MongoDB?", youtubeId: "ExcRbA7fy_A" },
    ],
  },
  {
    title: "Prisma ORM",
    subtitle: "A type-safe database client for TypeScript.",
    description:
      "Schemas, migrations and typed queries. Prisma gives Node and TypeScript projects autocomplete for the database and catches mistakes before they reach production.",
    level: "Intermediate",
    category: "backend",
    instructor: "Web Dev Simplified",
    tags: ["Prisma", "ORM", "TypeScript"],
    lessons: [{ title: "Learn Prisma in 60 Minutes", youtubeId: "RebA5J-rlwg" }],
  },
  {
    title: "Terraform",
    subtitle: "Describe your infrastructure, version it like code.",
    description:
      "Providers, resources, state and modules. Terraform lets you create cloud infrastructure repeatably instead of clicking through a console and hoping you remember what you did.",
    level: "Intermediate",
    category: "devops",
    instructor: "freeCodeCamp · DevOps Directive",
    tags: ["Terraform", "IaC", "Cloud"],
    lessons: [
      { title: "Terraform Course – Automate Your AWS Infrastructure", youtubeId: "SLB_c_ayRMo" },
      { title: "Complete Terraform Course – Beginner to Pro", youtubeId: "7xngnjfIlK4" },
    ],
  },
  {
    title: "GitHub Actions CI/CD",
    subtitle: "Test and deploy automatically on every push.",
    description:
      "Workflows, jobs, runners and secrets. Turn a manual release checklist into a pipeline that builds, tests and ships your code every time you merge.",
    level: "Intermediate",
    category: "devops",
    instructor: "TechWorld with Nana",
    tags: ["GitHub Actions", "CI/CD", "Automation"],
    lessons: [{ title: "GitHub Actions Tutorial – CI/CD with Docker", youtubeId: "R8_veQiYBjI" }],
  },
  {
    title: "Nginx",
    subtitle: "The quiet workhorse in front of most websites.",
    description:
      "Reverse proxies, static files, TLS and load balancing. Nginx sits in front of countless production apps — understand what it does and how to configure it.",
    level: "Intermediate",
    category: "devops",
    instructor: "Fireship",
    tags: ["Nginx", "Web Servers", "DevOps"],
    lessons: [{ title: "NGINX Explained in 100 Seconds", youtubeId: "JKxlsvZXG7c" }],
  },
  {
    title: "Ansible",
    subtitle: "Configuration management without agents.",
    description:
      "Inventories, playbooks, roles and idempotency. Ansible automates server setup over plain SSH, so the same playbook configures one machine or a hundred.",
    level: "Intermediate",
    category: "devops",
    instructor: "Rahul Wagh · Simplilearn",
    tags: ["Ansible", "Automation", "Linux"],
    lessons: [
      { title: "Ansible Full Course – Zero to Hero", youtubeId: "GROqwFFLl3s" },
      { title: "Ansible Full Course 2026", youtubeId: "GAv9I7atBG8" },
    ],
  },
  {
    title: "Azure Fundamentals",
    subtitle: "Cloud concepts and core services on Microsoft Azure.",
    description:
      "Compute, storage, networking and identity. A structured tour of Azure that also maps to the AZ-900 certification objectives — useful even if you never take the exam.",
    level: "Beginner",
    category: "devops",
    instructor: "freeCodeCamp",
    tags: ["Azure", "Cloud", "AZ-900"],
    lessons: [{ title: "Microsoft Azure Fundamentals (AZ-900) – Full Course", youtubeId: "NKEFWyqJ5XA" }],
  },
  {
    title: "Statistics for Data Science",
    subtitle: "The maths that makes data trustworthy.",
    description:
      "Distributions, sampling, hypothesis testing and regression. Before machine learning comes statistics — this course gives you the foundation to interpret results honestly.",
    level: "Beginner",
    category: "data-ai",
    instructor: "freeCodeCamp",
    tags: ["Statistics", "Data Science", "Probability"],
    lessons: [{ title: "Statistics – A Full University Course", youtubeId: "xxpc-HPKN28" }],
  },
  {
    title: "NumPy",
    subtitle: "Fast numerical computing in Python.",
    description:
      "Arrays, broadcasting, indexing and vectorised operations. NumPy is the layer under pandas, scikit-learn and PyTorch — learning it makes everything else faster.",
    level: "Beginner",
    category: "data-ai",
    instructor: "Derek Banas",
    tags: ["NumPy", "Python", "Data"],
    lessons: [{ title: "NumPy Full Course", youtubeId: "8Y0qQEh7dJg" }],
  },
  {
    title: "PyTorch",
    subtitle: "Build and train neural networks in Python.",
    description:
      "Tensors, autograd, training loops and model evaluation. PyTorch is the toolkit behind much of modern AI research and production — learn it by building real models.",
    level: "Advanced",
    category: "data-ai",
    instructor: "freeCodeCamp",
    tags: ["PyTorch", "Deep Learning", "Python"],
    lessons: [{ title: "PyTorch for Deep Learning & Machine Learning", youtubeId: "V_xro1bcAuA" }],
  },
  {
    title: "TensorFlow",
    subtitle: "Google's framework for production machine learning.",
    description:
      "Keras models, layers, training and deployment. A hands-on path through TensorFlow 2 for anyone who wants to build neural networks that run beyond a notebook.",
    level: "Advanced",
    category: "data-ai",
    instructor: "freeCodeCamp",
    tags: ["TensorFlow", "Keras", "Deep Learning"],
    lessons: [{ title: "TensorFlow 2.0 Complete Course", youtubeId: "tPYj3fFJGjk" }],
  },
  {
    title: "Natural Language Processing",
    subtitle: "Teaching machines to read, classify and generate text.",
    description:
      "Tokenisation, embeddings and sequence models with TensorFlow. Understand how text becomes numbers and how modern systems learn meaning from language.",
    level: "Advanced",
    category: "data-ai",
    instructor: "freeCodeCamp",
    tags: ["NLP", "TensorFlow", "AI"],
    lessons: [{ title: "Natural Language Processing with TensorFlow 2", youtubeId: "B2q5cRJvqI8" }],
  },
  {
    title: "Prompt Engineering",
    subtitle: "Getting reliable results out of large language models.",
    description:
      "Clear instructions, structured context and iterative refinement. Learn the practical techniques that turn a vague prompt into useful, repeatable output from ChatGPT and similar models.",
    level: "Beginner",
    category: "data-ai",
    instructor: "freeCodeCamp",
    tags: ["Prompt Engineering", "LLMs", "AI"],
    lessons: [{ title: "Prompt Engineering Tutorial – Master ChatGPT and LLMs", youtubeId: "_ZvnD73m40o" }],
  },
  {
    title: "Power BI",
    subtitle: "Turn spreadsheets into dashboards people trust.",
    description:
      "Data models, relationships, DAX basics and interactive reports. Power BI is how many businesses actually consume their data — learn to build dashboards that answer real questions.",
    level: "Beginner",
    category: "data-ai",
    instructor: "Avi Singh – PowerBIPro",
    tags: ["Power BI", "Dashboards", "Data"],
    lessons: [{ title: "Power BI Tutorial – Beginner to Pro", youtubeId: "AGrl-H87pRU" }],
  },
  {
    title: "SwiftUI",
    subtitle: "Declarative interfaces for iPhone, iPad and Mac.",
    description:
      "Views, state, navigation and previews. SwiftUI is Apple's modern UI framework — build real screens and see them update live as you type.",
    level: "Beginner",
    category: "mobile",
    instructor: "CodeWithChris · freeCodeCamp",
    tags: ["SwiftUI", "iOS", "Apple"],
    lessons: [
      { title: "SwiftUI Tutorial for Beginners", youtubeId: "F2ojC6TNwws" },
      { title: "SwiftUI Course for Beginners – Build an iOS App", youtubeId: "-VC3hIEL7eQ" },
    ],
  },
  {
    title: "iOS Development with Swift",
    subtitle: "From Xcode to your first app on a real phone.",
    description:
      "Swift syntax, Xcode projects, interface builder and app lifecycle. A friendly starting point for anyone who wants to ship something to the App Store.",
    level: "Beginner",
    category: "mobile",
    instructor: "CodeWithChris",
    tags: ["Swift", "iOS", "Xcode"],
    lessons: [{ title: "iOS Tutorial – Make Your First App", youtubeId: "09TeUXjzpKs" }],
  },
  {
    title: "Graphic Design Fundamentals",
    subtitle: "The visual rules behind work that looks intentional.",
    description:
      "Balance, contrast, alignment, hierarchy and colour. Learn the principles professional designers use so your layouts stop looking accidental.",
    level: "Beginner",
    category: "design",
    instructor: "LearnFree",
    tags: ["Design", "Layout", "Typography"],
    lessons: [{ title: "Beginning Graphic Design: Fundamentals", youtubeId: "YqQx75OPRa0" }],
  },
  {
    title: "Adobe Photoshop",
    subtitle: "Photo editing and compositing from first principles.",
    description:
      "Layers, masks, selections, retouching and export. A long-form tour of Photoshop for beginners who want to edit photos and build polished composite images.",
    level: "Beginner",
    category: "design",
    instructor: "Learn Skills Daily · Supercreator",
    tags: ["Photoshop", "Photo Editing", "Design"],
    lessons: [
      { title: "Photoshop Full Course Tutorial", youtubeId: "ZbvLJ5XtPpA" },
      { title: "Photoshop 2026 Full Course – Beginner to Advanced", youtubeId: "wj0EdUa1MmE" },
    ],
  },
  {
    title: "Operating Systems",
    subtitle: "What the OS actually does while your code runs.",
    description:
      "Processes, memory, scheduling and file systems. A crash course in the layer between your program and the hardware — essential context for performance and debugging.",
    level: "Beginner",
    category: "cs",
    instructor: "CrashCourse",
    tags: ["Operating Systems", "Computer Science"],
    lessons: [{ title: "Operating Systems: Crash Course Computer Science", youtubeId: "26QPDBe-NB8" }],
  },
  {
    title: "Computer Networking",
    subtitle: "How data actually gets from one machine to another.",
    description:
      "IP, TCP/UDP, DNS, HTTP, routing and subnetting. A full networking course that explains the stack behind every request your app makes.",
    level: "Beginner",
    category: "cs",
    instructor: "freeCodeCamp",
    tags: ["Networking", "TCP/IP", "DNS"],
    lessons: [{ title: "Computer Networking Course – Network Engineering", youtubeId: "qiQR5rTSshw" }],
  },
  {
    title: "System Design",
    subtitle: "Architecting software that survives real traffic.",
    description:
      "Caching, load balancing, queues, databases and trade-offs. Learn to reason about scale and structure before an interviewer — or an outage — forces you to.",
    level: "Advanced",
    category: "cs",
    instructor: "freeCodeCamp",
    tags: ["System Design", "Architecture", "Scalability"],
    lessons: [{ title: "System Design Concepts Course and Interview Prep", youtubeId: "F2FmTdLtb_4" }],
  },
  {
    title: "Cybersecurity",
    subtitle: "Think like an attacker, defend like an engineer.",
    description:
      "Threat models, common attacks and defensive habits. A practical overview of what security actually means for applications, accounts and networks.",
    level: "Beginner",
    category: "cs",
    instructor: "Simplilearn",
    tags: ["Security", "Cyber Security", "Threats"],
    lessons: [{ title: "What Is Cyber Security and How Does It Work?", youtubeId: "inWWhr5tnEA" }],
  },
  {
    title: "Advanced Git",
    subtitle: "The commands that separate Git users from Git wranglers.",
    description:
      "Rebasing, bisecting, reflog, stashing and recovery. Move past add-commit-push and learn the tools that get you out of trouble and keep history clean.",
    level: "Intermediate",
    category: "tools",
    instructor: "freeCodeCamp",
    tags: ["Git", "Version Control", "Workflow"],
    lessons: [{ title: "Git for Professionals – Mastering Version Control", youtubeId: "Uszj_k0DGsg" }],
  },
  {
    title: "Command Line & Bash Scripting",
    subtitle: "Automate the boring parts of your day.",
    description:
      "Navigation, pipes, permissions, environment variables and shell scripts. The terminal is faster than clicking once you know the handful of commands that matter.",
    level: "Beginner",
    category: "tools",
    instructor: "Traversy Media",
    tags: ["Bash", "Terminal", "Automation"],
    lessons: [{ title: "Command Line Crash Course for Beginners", youtubeId: "uwAqEzhyjtw" }],
  },
];

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

async function main() {
  const email = (process.env.ADMIN_EMAIL ?? "admin@coursehub.dev").toLowerCase();
  const password = process.env.ADMIN_PASSWORD ?? "admin123";
  const name = process.env.ADMIN_NAME ?? "Site Admin";

  const existingAdmin = await prisma.adminUser.findUnique({ where: { email } });
  if (!existingAdmin) {
    await prisma.adminUser.create({
      data: { email, name, passwordHash: await bcrypt.hash(password, 10) },
    });
    console.log(`✔ Admin account created: ${email}`);
  } else {
    console.log(`• Admin account already exists: ${email}`);
  }

  for (const [index, category] of categories.entries()) {
    await prisma.category.upsert({
      where: { slug: category.slug },
      update: { name: category.name, emoji: category.emoji, description: category.description, order: index },
      create: { ...category, order: index },
    });
  }
  console.log(`✔ ${categories.length} categories ready`);

  let created = 0;
  for (const course of courses) {
    const slug = slugify(course.title);
    const category = await prisma.category.findUnique({ where: { slug: course.category } });
    const saved = await prisma.course.upsert({
      where: { slug },
      update: {
        title: course.title,
        subtitle: course.subtitle,
        description: course.description,
        level: course.level,
        instructor: course.instructor,
        tagList: course.tags.join(","),
        featured: course.featured ?? false,
        published: true,
        categoryId: category?.id,
      },
      create: {
        title: course.title,
        slug,
        subtitle: course.subtitle,
        description: course.description,
        level: course.level,
        instructor: course.instructor,
        tagList: course.tags.join(","),
        featured: course.featured ?? false,
        published: true,
        categoryId: category?.id,
      },
    });

    const lessonCount = await prisma.lesson.count({ where: { courseId: saved.id } });
    if (lessonCount === 0) {
      await prisma.lesson.createMany({
        data: course.lessons.map((lesson, index) => ({
          courseId: saved.id,
          title: lesson.title,
          youtubeId: lesson.youtubeId,
          order: index,
        })),
      });
      created += course.lessons.length;
    }
  }
  console.log(`✔ ${courses.length} courses ready (${created} new lessons)`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
