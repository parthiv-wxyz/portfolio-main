import type { LucideIcon } from "lucide-react";
import { Brain, Braces, Database, Server, Wrench } from "lucide-react";

export const profile = {
  name: "Parthiv Prakash",
  role: "Full-stack developer & ML enthusiast",
  email: "uysvh56bscf5@mail.dpdns.org",
  location: "India",
  bio: "I design and ship thoughtful digital products, bridging reliable software engineering with practical machine learning.",
  objective:
    "To build useful, accessible products with teams that care about craft, curiosity, and real-world impact.",
};

export type SkillGroup = {
  name: string;
  icon: LucideIcon;
  description: string;
  skills: string[];
};
export const skillGroups: SkillGroup[] = [
  {
    name: "Languages",
    icon: Braces,
    description: "Writing clear, maintainable code across the stack.",
    skills: ["JavaScript", "TypeScript", "Python", "SQL"],
  },
  {
    name: "Frontend",
    icon: Wrench,
    description: "Building responsive interfaces with a focus on usability.",
    skills: ["React", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    name: "Backend",
    icon: Server,
    description: "Designing dependable APIs and application foundations.",
    skills: ["Node.js", "Express", "Python"],
  },
  {
    name: "Databases",
    icon: Database,
    description: "Modeling and querying data for reliable products.",
    skills: ["PostgreSQL", "MongoDB", "MySQL"],
  },
  {
    name: "Machine Learning",
    icon: Brain,
    description: "Turning data and models into useful product capabilities.",
    skills: ["PyTorch", "OpenCV", "YOLOv5", "TensorFlow"],
  },
  {
    name: "Tools",
    icon: Wrench,
    description:
      "Keeping development workflows fast, consistent, and shippable.",
    skills: ["Git", "GitHub", "VS Code", "Linux", "Docker"],
  },
];

export const milestones = [
  {
    date: "Present",
    title: "Building useful software",
    org: "Independent projects",
    copy: "Deepening full-stack engineering and machine learning skills through focused product work.",
  },
  {
    date: "2025-2027",
    title: "Master’s degree",
    org: "Kannur University",
    copy: "Pursuing advanced studies in computer science, specializing in machine learning and AI applications.",
  },
  {
    date: "2023 – 2025",
    title: "Bachelor’s degree",
    org: "Kannur University",
    copy: "Studied computer science fundamentals, data structures, software engineering, and applied AI.",
  },
];

export type Project = {
  title: string;
  category: "Web" | "Machine Learning" | "AI";
  description: string;
  stack: string[];
  features: string[];
  github: string;
  demo: string;
  gradient: string;
};
export const projects: Project[] = [
  {
    title: "Deepfake Audio Detector",
    category: "Machine Learning",
    description:
      "An audio forensics system that detects synthetic speech, voice clones, and spliced audio.",
    stack: ["Python", "PyTorch", "TensorFlow", "HuggingFace"],
    features: [
      "Dual-model detection",
      "Tamper localization",
      "Gradio dashboard",
    ],
    github: "https://github.com/parthiv-wxyz/audiodetect",
    demo: "https://huggingface.co/spaces/iAmNewUserOkay/audio-deepfake-detector",
    gradient: "linear-gradient(135deg, #4d5bd5, #9b6cff)",
  },
  {
    title: "Multi-Road Object Detection",
    category: "Machine Learning",
    description:
      "An enhanced YOLOv5 system for road hazards, traffic signs, vehicles, and pedestrians.",
    stack: ["Python", "PyTorch", "YOLOv5", "FastAPI", "React"],
    features: [
      "Three detection models",
      "Small-object detection",
      "Interactive viewer",
    ],
    github: "https://github.com/parthiv-wxyz/multi-road-object-detection",
    demo: "https://road-detect-seven.vercel.app/",
    gradient: "linear-gradient(135deg, #168d78, #5dd4b1)",
  },
  {
    title: "Link Shortener",
    category: "Web",
    description:
      "A serverless URL shortener that creates compact shareable links with atomic click tracking and secure redirects.",
    stack: [
      "React",
      "TypeScript",
      "Supabase PostgreSQL",
      "Vercel",
    ],
    features: [
      "Unique 6-character short links",
      "Secure URL validation",
      "Serverless redirect API",
    ],
    github: "https://github.com/parthiv-wxyz/link-shortener",
    demo: "https://lkkt.vercel.app/",
    gradient: "linear-gradient(135deg, #2563eb, #7c3aed)",
  },
];

export const socials = {
  github: "https://github.com/parthiv-wxyz",
  linkedin: "https://www.linkedin.com/in/parthiv-prakash-4100a532a/",
  instagram: "https://www.instagram.com/parthiv_prakash/",
};
