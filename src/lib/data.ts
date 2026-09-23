export const siteConfig = {
  name: "Mihir Maheta",
  role: "React Native Mobile Application Developer",
  shortRole: "React Native Mobile Application Developer",
  location: "Ahmedabad, Gujarat, India",
  experience: "2.5+ Years",
  tagline:
    "Building production-ready Android & iOS apps end-to-end — from code to App Store.",
  profileSummary:
    "I build, ship, and manage production Android & iOS apps end-to-end — from development to Play Store and App Store deployment. Hands-on experience with Google Play Console account setup & management, App Store Connect release delivery, payment gateway integrations (Razorpay), and cross-platform UI/UX collaboration using Figma.",
  workingStyle:
    "Quick to adapt to new tools and workflows — comfortable using AI-assisted development tools to speed up debugging, boilerplate, and research, while keeping full ownership of code quality. Thrives in collaborative, fast-paced teams — comfortable owning a feature from planning through App Store release.",
  email: "mahetamihir7300@gmail.com",
  phone: null as string | null,
  whatsapp: "",
  resumeUrl: "/resume",
  socials: {
    linkedin: "https://www.linkedin.com/in/mihir-maheta-a5313317b",
    github: "https://github.com/Vilen7300",
    email: "mailto:mahetamihir7300@gmail.com",
  },
} as const;

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#services", label: "Services" },
  { href: "#contact", label: "Contact" },
] as const;

export const aboutFocus = [
  {
    title: "End-to-End Delivery",
    text: "Own features from planning through Play Store and App Store release.",
  },
  {
    title: "Play Store Management",
    text: "Google Play Console account setup, listings, uploads, and production releases.",
  },
  {
    title: "App Store Releases",
    text: "App Store Connect submission, certificates/provisioning, and release management.",
  },
  {
    title: "React Native Expertise",
    text: "Cross-platform apps with Redux, clean architecture, and production-ready UI.",
  },
] as const;

export const skillCategories = [
  {
    title: "Core",
    skills: ["React Native", "React", "JavaScript", "TypeScript", "Redux"],
  },
  {
    title: "Platforms",
    skills: ["Android", "iOS", "Android Studio", "Xcode"],
  },
  {
    title: "Backend / Services",
    skills: [
      "Firebase",
      "REST APIs",
      "Google Maps",
      "Push Notifications",
      "Razorpay",
    ],
  },
  {
    title: "Deployment & Tools",
    skills: [
      "Google Play Console",
      "App Store Connect",
      "Git",
      "GitHub",
      "Figma",
    ],
  },
] as const;

/** Grouped skills for the professional CV */
export const resumeSkillGroups = [
  {
    title: "Core",
    skills: ["React Native", "React", "JavaScript", "TypeScript", "Redux"],
  },
  {
    title: "Platforms",
    skills: ["Android", "iOS", "Android Studio", "Xcode"],
  },
  {
    title: "Backend / Services",
    skills: [
      "Firebase",
      "REST APIs",
      "Google Maps",
      "Push Notifications",
      "Razorpay Integration",
    ],
  },
  {
    title: "Deployment",
    skills: [
      "Google Play Console (account setup & management)",
      "App Store Connect (release delivery)",
    ],
  },
  {
    title: "Tools",
    skills: ["Git", "GitHub", "Figma"],
  },
] as const;

export const languages = [
  { name: "English", level: "Professional" },
  { name: "Hindi", level: "Native" },
  { name: "Gujarati", level: "Native" },
] as const;

export const softSkills = [
  "Team Collaboration & Cross-functional Communication",
  "Problem Solving & Debugging under Deadlines",
  "Client Communication & Requirement Gathering",
  "Adaptability to New Tools & Technologies",
] as const;

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  overview: string;
  features: readonly string[];
  tech: readonly string[];
  screenshots: readonly string[];
  theme?: "orange" | "teal" | "green" | "blue";
  playStore?: string;
  appStore?: string;
  website?: string;
};

export const projects: readonly Project[] = [
  {
    slug: "hey-couriers",
    title: "Hey Couriers",
    subtitle: "Courier Delivery App",
    overview:
      "A bulk delivery application for Australia, enabling efficient courier operations, driver workflows, and logistics management across major cities.",
    features: [
      "Bulk delivery & parcel management",
      "Driver assignment workflows",
      "Real-time tracking & logistics",
      "Production Android & iOS release",
    ],
    tech: ["React Native", "Redux", "Google Maps", "REST APIs", "Push Notifications"],
    theme: "orange",
    screenshots: [
      "/projects/hey-couriers/screen-1.png",
      "/projects/hey-couriers/screen-2.png",
      "/projects/hey-couriers/screen-3.png",
      "/projects/hey-couriers/screen-4.png",
    ],
    playStore: "https://play.google.com/store/apps/details?id=com.heycouriers",
    appStore: "https://apps.apple.com/au/app/hey-couriers/id6737922418",
    website: "https://heycouriers.com.au",
  },
  {
    slug: "epromt",
    title: "ePrompt",
    subtitle: "Cab Booking Application",
    overview:
      "A cab booking mobile application for requesting rides, managing bookings, and tracking trips across Android and iOS.",
    features: [
      "Ride booking & trip requests",
      "Pickup and drop workflows",
      "Live ride status updates",
      "Cross-platform mobile UI",
    ],
    tech: ["React Native", "Redux", "REST APIs", "Firebase", "Google Maps"],
    theme: "blue",
    screenshots: [],
    playStore: "",
    appStore: "",
  },
  {
    slug: "vibegreet",
    title: "Vibegreet",
    subtitle: "Android & iOS App",
    overview:
      "A festival poster and greeting application for creating, customizing, and sharing branded digital content on Android and iOS.",
    features: [
      "Festival poster creation",
      "Custom branding templates",
      "Image & name customization",
      "Share-ready mobile exports",
    ],
    tech: ["React Native", "TypeScript", "Firebase", "Redux"],
    theme: "green",
    screenshots: [
      "/projects/vibegreet/screen-1.png",
      "/projects/vibegreet/screen-2.png",
      "/projects/vibegreet/screen-3.png",
      "/projects/vibegreet/screen-4.png",
      "/projects/vibegreet/screen-5.png",
      "/projects/vibegreet/screen-6.png",
    ],
    playStore: "https://play.google.com/store/apps/details?id=com.kharipiyotech.vibegreet",
    appStore: "https://apps.apple.com/in/app/vibegreet/id6752636171",
  },
  {
    slug: "outdoorx",
    title: "OutdoorX",
    subtitle: "OOH Advertising Platform",
    overview:
      "An IoT-powered mobile app for monitoring, automating, and managing outdoor advertising hoardings with smart switching and live insights.",
    features: [
      "Smart hoarding ON/OFF control",
      "Live device monitoring",
      "Campaign management",
      "Role-based secure access",
    ],
    tech: ["React Native", "REST APIs", "Firebase", "Real-time sync", "Maps"],
    theme: "teal",
    screenshots: [
      "/projects/outdoorx/screen-1.png",
      "/projects/outdoorx/screen-2.png",
      "/projects/outdoorx/screen-3.png",
    ],
    playStore: "https://play.google.com/store/apps/details?id=com.eswitchmobile",
    appStore: "https://apps.apple.com/in/app/outdoorx/id6760884998",
    website: "https://outdoorx.ai",
  },
];

export const experience = [
  {
    title: "React Native Mobile Application Developer",
    company: "Nivzen Technologies",
    type: "Full-time",
    period: "Jun 2024 — Present",
    location: "Ahmedabad, Gujarat, India · On-site",
    description:
      "Building and shipping production Android & iOS applications with React Native — from development through store release.",
    highlights: [
      "Developing cross-platform mobile apps with React Native for production use",
      "End-to-end delivery: development -> testing -> Play Store & App Store release",
      "Google Play Console account setup, app management, and production releases",
      "App Store Connect submission, certificates/provisioning, and release management",
      "Integrated payment gateways (Razorpay) for in-app transactions",
      "Collaborated with designers using Figma to implement pixel-accurate UI",
      "Feature development, debugging, and performance-focused mobile UI",
    ],
  },
  {
    title: "Web Developer",
    company: "Royal Technosoft Pvt Ltd",
    type: "Internship",
    period: "Dec 2022 — Jun 2023",
    location: "Ahmedabad, Gujarat, India",
    description:
      "Internship focused on frontend implementation and responsive web UI.",
    highlights: [
      "Built and styled responsive web pages during a 7-month internship",
      "Collaborated on frontend implementation and UI improvements",
      "Strengthened foundations in modern web development workflows",
    ],
  },
] as const;

export const education = [
  {
    school: "SAL Engineering and Technical Institute",
    degree: "BE — Computer Engineering",
    period: "Jan 2018 — Jul 2023",
    location: "Ahmedabad, Gujarat, India",
  },
] as const;

export const services = [
  {
    title: "React Native App Development",
    description: "End-to-end cross-platform apps with native performance and clean architecture.",
  },
  {
    title: "Android App Development",
    description: "Production-ready Android experiences tuned for devices and Play Store quality.",
  },
  {
    title: "iOS App Development",
    description: "Polished iOS builds with React Native and platform-aware interactions.",
  },
  {
    title: "Cross-Platform Development",
    description: "One codebase, consistent UX, and faster delivery across mobile platforms.",
  },
  {
    title: "Firebase Integration",
    description: "Auth, Firestore, Cloud Messaging, storage, and realtime sync wired correctly.",
  },
  {
    title: "API Integration",
    description: "Reliable REST integrations with robust error handling and offline resilience.",
  },
  {
    title: "App Performance Optimization",
    description: "Profiling, render optimization, and smoother interactions under real load.",
  },
  {
    title: "UI Implementation",
    description: "Pixel-precise mobile interfaces with thoughtful motion and accessibility.",
  },
  {
    title: "App Maintenance",
    description: "Ongoing updates, dependency health, crash fixes, and feature improvements.",
  },
] as const;
