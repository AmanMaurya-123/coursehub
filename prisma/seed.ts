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
