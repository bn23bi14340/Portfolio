import React from "react";
import { Project, Experience, Skill, Education } from "./types";
import {
  Code2,
  Palette,
  Terminal,
  Database,
  Layout,
  Cpu,
  Globe,
  Server,
  Layers,
  Figma,
  GitBranch,
} from "lucide-react";

export const NAV_LINKS = [
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "E-Commerce Dashboard",
    category: "Web App",
    description: "Omni-channel sales management system with real-time charts.",
    longDescription:
      "A comprehensive administration platform for SMEs, allowing real-time tracking of inventory, orders, and revenue analysis.",
    challenge:
      "Handling thousands of data updates per second without slowing down the UI. Ensuring data consistency across multiple devices.",
    solution:
      "Used React Query for server state management and WebSockets for real-time updates. Optimized rendering with React.memo and virtualization for large data tables.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
    ],
    tech: ["React", "TypeScript", "Recharts", "Tailwind", "Node.js"],
    link: "#",
    github: "#",
  },
  {
    id: 2,
    title: "AI Image Generator",
    category: "AI",
    description:
      "Art generation app using Gemini Vision API and Stable Diffusion.",
    longDescription:
      "A tool allowing users to input text descriptions and receive unique digital artworks in seconds, integrating AI-powered image editing.",
    challenge:
      "Integrating complex AI APIs with low latency and building an intuitive in-browser image editing interface.",
    solution:
      "Built microservices on Next.js to handle AI requests. Used HTML5 Canvas and WebGL for smooth client-side image editing features.",
    image:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1547954575-855750c57bd3?q=80&w=800&auto=format&fit=crop",
    ],
    tech: ["Next.js", "Gemini API", "WebGL", "Vercel"],
    link: "#",
    github: "#",
  },
  {
    id: 3,
    title: "Crypto Wallet Mobile",
    category: "Mobile",
    description:
      "Decentralized crypto wallet supporting multi-chain and biometric security.",
    longDescription:
      "Cross-platform mobile application allowing users to store, send, and receive cryptocurrency securely. Integrated Web3 DApp browser.",
    challenge:
      "Ensuring absolute security for private keys and optimizing performance on low-end mobile devices.",
    solution:
      "Used React Native Reanimated for smooth animations. Military-grade data encryption and FaceID/TouchID integration.",
    image:
      "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=1600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1621416894569-0f39ed31d247?q=80&w=800&auto=format&fit=crop",
    ],
    tech: ["React Native", "Ethers.js", "Redux", "Firebase"],
    link: "#",
    github: "#",
  },
  {
    id: 4,
    title: "Travel Booking UI",
    category: "Web App",
    description: "Hotel booking interface with interactive 3D experience.",
    longDescription:
      "Premium resort booking website with interactive 3D map, allowing users to view rooms from every angle.",
    challenge:
      "Creating a smooth 3D experience on the web without burdening the browser.",
    solution:
      "Used Three.js and React Three Fiber to render lightweight 3D models, optimizing textures and polygon counts.",
    image:
      "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=1600&auto=format&fit=crop",
    gallery: [],
    tech: ["React", "Three.js", "GSAP", "Styled Components"],
    link: "#",
    github: "#",
  },
];

export const EXPERIENCES: Experience[] = [
  {
    id: 1,
    role: "Member – Technical Committee",
    company: "SPOFY Club",
    period: "High School",
    description:
      "Participated in organizing scientific research activities and freshman welcoming events. Developed teamwork and effective time management skills.",
  },
  {
    id: 2,
    role: "Head of Media & Design",
    company: "Science and Arts Club",
    period: "University",
    description:
      "Participated in the STEM media project for Thieu Nien Tien Phong newspaper. Practiced creativity and communication design skills.",
  },
];

export const EDUCATIONS: Education[] = [
  {
    id: 1,
    degree: "B.Sc. in Information and Communication Technology (Expected)",
    school: "University of Science and Technology of Hanoi",
    period: "2023 - Present",
    description:
      "Currently in the 3rd year (Semester 3 of Year 3 in 2026). Studying computer science fundamentals, software engineering, and modern web technologies.",
  },
  {
    id: 2,
    degree: "High School Diploma (Physics Specialized Class)",
    school: "High School for Gifted Students, VNU University of Science",
    period: "2020 - 2023",
    description:
      "Completed 3-year specialized high school program in Physics. Strong focus on mathematics, physics, and scientific thinking.",
  },
];

export const SKILLS: Skill[] = [
  {
    name: "React / Next.js",
    level: 95,
    icon: <Code2 className="w-6 h-6" />,
    category: "frontend",
  },
  {
    name: "TypeScript",
    level: 90,
    icon: <Terminal className="w-6 h-6" />,
    category: "frontend",
  },
  {
    name: "Tailwind CSS",
    level: 95,
    icon: <Palette className="w-6 h-6" />,
    category: "frontend",
  },
  {
    name: "Node.js",
    level: 80,
    icon: <Server className="w-6 h-6" />,
    category: "backend",
  },
  {
    name: "PostgreSQL",
    level: 75,
    icon: <Database className="w-6 h-6" />,
    category: "backend",
  },
  {
    name: "Figma",
    level: 85,
    icon: <Figma className="w-6 h-6" />,
    category: "tool",
  },
  {
    name: "Git / CI/CD",
    level: 85,
    icon: <GitBranch className="w-6 h-6" />,
    category: "tool",
  },
  {
    name: "Gemini / AI",
    level: 80,
    icon: <Cpu className="w-6 h-6" />,
    category: "tool",
  },
];
