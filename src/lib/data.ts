import { NavLink, PortfolioData } from '../types';

export const NAV_LINKS: NavLink[] = [
  { href: "#about", label: "01.About" },
  { href: "#skills", label: "02.Skills" },
  { href: "#projects", label: "03.Projects" },
  { href: "#contact", label: "04.Contact" },
];

export const PORTFOLIO_DATA: PortfolioData = {
  hero: {
    greeting: "Hello, world! I'm",
    name: "Jamie Chen",
    role: "Full-Stack Web Developer",
    typedPrefix: "Passionate about",
    typedStrings: ["Building APIs.", "Responsive UI.", "Interactive Docs.", "Clean Code."],
    cta: "View My Projects",
    secondaryCta: "Get In Touch",
    statusBadge: "Available for Full-time Roles",
    githubUrl: "https://github.com",
    linkedinUrl: "https://linkedin.com",
    email: "jamie.chen.dev@example.com",
  },
  about: {
    text1: "A recent Computer Science graduate with a strong foundation in full-stack web development. I love turning complex logic into user-friendly digital products.",
    text2: "My curiosity drives my learning; currently, I am diving deep into Next.js server actions and D3.js data visualizations.",
    highlights: [
      { label: "Degree", value: "B.S. Computer Science", icon: "GraduationCap" },
      { label: "GPA", value: "3.85 / 4.0", icon: "Award" },
      { label: "Focus", value: "Full-Stack & Systems", icon: "Code2" },
      { label: "Location", value: "San Francisco, CA (Open to Remote)", icon: "MapPin" },
    ]
  },
  skills: {
    technical: [
      { name: "TypeScript", icon: "TsIcon", category: "frontend", level: 90, description: "Strong static typing, generics, complex interfaces & utility types" },
      { name: "React / Next.js", icon: "ReactIcon", category: "frontend", level: 92, description: "Hooks, Server Components, State Management, Performance Optimization" },
      { name: "Node.js / Express", icon: "NodeIcon", category: "backend", level: 85, description: "REST APIs, Middleware, JWT Auth, Microservice architectures" },
      { name: "PostgreSQL / Prisma", icon: "DbIcon", category: "database", level: 82, description: "Relational Modeling, Query Optimization, Migrations & ORM abstractions" },
      { name: "Three.js / RTF", icon: "ThreeIcon", category: "three", level: 78, description: "3D Viewports, WebGL Shaders, Particle Systems, Physics & Lighting" },
    ],
    tools: ["Git & GitHub", "Docker", "AWS Essentials", "Vercel", "Figma", "Postman", "CI/CD Pipelines", "Tailwind CSS"],
  },
  projects: [
    {
      id: 1,
      title: "TaskFlow Pro (Agile PM Tool)",
      type: "Full-Stack Internship Project",
      tech: ["Next.js", "Trpc", "Postgres"],
      description: "Implemented drag-and-drop kanban boards, real-time team comments, and secure user authentication.",
      longDescription: "Engineered a high-throughput project management tool during a 12-week internship. Designed to replace clunky legacy software with end-to-end type safety, optimistic UI updates, and instant WebSocket notifications.",
      architecture: [
        "End-to-end type safety with tRPC & Zod validation",
        "PostgreSQL database managed via Prisma ORM with connection pooling",
        "Optimistic UI rendering using React Query for latency-free dragging",
        "Session authentication backed by HTTP-only cookies and bcrypt"
      ],
      keyFeatures: [
        "Interactive drag-and-drop Kanban columns",
        "Live presence indicators for active team members",
        "Markdown-enabled task descriptions with image attachments",
        "Automated sprint activity logs and burndown analytics"
      ],
      metrics: "Reduced API latency by 35% using tRPC batching",
      githubUrl: "https://github.com/jamiechen/taskflow-pro",
      liveUrl: "https://taskflow-demo.example.com",
      featured: true,
    },
    {
      id: 2,
      title: "SoundScape (Music Discovery)",
      type: "Academic Capstone",
      tech: ["React", "Spotify API", "Tailwind"],
      description: "Visualizes music listening habits and suggests emerging artists based on genre proximity.",
      longDescription: "Developed as a Senior Capstone Project. SoundScape analyzes user listening telemetry via OAuth and renders dynamic node graph visualizations connecting similar musical audio features.",
      architecture: [
        "Spotify OAuth2 Authorization Code flow with PKCE",
        "Custom Canvas radar and cluster charts for audio metrics (Energy, Acousticness, Tempo)",
        "Debounced audio preview player with waveform canvas spectrum",
        "Client-side caching with LocalStorage for fast repeat sessions"
      ],
      keyFeatures: [
        "3D Audio feature cluster space visualization",
        "Emerging indie artist recommendation algorithm based on acoustic similarity",
        "Exportable custom playlist creation directly to Spotify account",
        "Responsive dark mode interface with glassmorphism aesthetics"
      ],
      metrics: "Awarded 'Best Technical Design' at University Tech Showcase 2025",
      githubUrl: "https://github.com/jamiechen/soundscape-discovery",
      liveUrl: "https://soundscape.example.com",
      featured: true,
    },
    {
      id: 3,
      title: "Interactive Markdown Editor",
      type: "Open Source Contribution",
      tech: ["Zustand", "Codemirror"],
      description: "Built a side-by-side markdown renderer with instant preview functionality.",
      longDescription: "A lightweight, browser-based Markdown workspace featuring syntax highlighting, custom theme toggling, outline navigation, and live HTML/PDF export capabilities.",
      architecture: [
        "CodeMirror 6 editor engine paired with unified/remark markdown parser",
        "Zustand state store for managing document trees and autosave state",
        "Web Worker background thread for rendering heavy math equations (KaTeX)",
        "Zero-dependency local persistent store for offline editing"
      ],
      keyFeatures: [
        "Synchronized dual-pane scrolling between source and live DOM preview",
        "Distraction-free focus mode with dark syntax highlighting",
        "Custom code block copying and syntax language detection",
        "Keyboard shortcut engine for table & list formatting"
      ],
      metrics: "150+ Stars on GitHub & active community contributions",
      githubUrl: "https://github.com/jamiechen/interactive-md-editor",
      liveUrl: "https://md-editor.example.com",
      featured: false,
    },
  ],
  experience: [
    {
      id: "exp-1",
      role: "Software Engineering Intern",
      organization: "Nexus Tech Solutions",
      period: "Jun 2025 – Sep 2025",
      location: "San Jose, CA",
      badge: "Internship",
      points: [
        "Architected and deployed 4 RESTful microservices in Node.js/TypeScript serving over 10k daily API requests.",
        "Refactored legacy React frontend components to Next.js App Router, boosting Lighthouse performance score from 68 to 96.",
        "Collaborated with senior engineers on CI/CD pipeline automation using GitHub Actions and AWS ECS."
      ]
    },
    {
      id: "exp-2",
      role: "Undergraduate Teaching Assistant",
      organization: "Department of Computer Science",
      period: "Jan 2025 – May 2025",
      location: "University Campus",
      badge: "Academic",
      points: [
        "Mentored 60+ students in Data Structures, Algorithms, and Object-Oriented Programming in C++ & Java.",
        "Hosted weekly lab sessions and code reviews focusing on clean code practices and complexity analysis.",
        "Automated grading script workflows in Python, saving teaching staff 8 hours per week."
      ]
    }
  ],
  education: {
    degree: "Bachelor of Science in Computer Science",
    institution: "University of California",
    period: "2021 – 2025",
    location: "California, USA",
    gpa: "3.85 / 4.0 (Dean's Honor List)",
    coursework: [
      "Data Structures & Algorithms",
      "Full-Stack Web Development",
      "Database Management Systems",
      "Operating Systems & Computer Networks",
      "Software Engineering & Agile Methodologies",
      "Computer Graphics (WebGL / 3D Geometry)"
    ],
    honors: ["Summa Cum Laude", "Best Capstone Technical Award 2025", "Hackathon Winner"]
  }
};
