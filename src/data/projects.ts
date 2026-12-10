import type { Project } from "@/types/project";

export const projects: Project[] = [
  {
    slug: "mobil-1-bentonville",
    title: "Mobil 1 Bentonville",
    category: "Professional",
    description:
      "A custom employee relocation website introducing employees to Bentonville, Arkansas.",
    overview:
      "Built an interactive website to help employees explore and learn about their potential new home.",
    role: "Developed the entire website from scratch, contributing creative input and translating the design brief into a responsive digital experience.",
    technologies: [
      "Next.js",
      "React",
      "Material UI",
      "Tailwind CSS",
      "Google Analytics",
    ],
    features: [
      "Video hero banner",
      "Interactive dialogs",
      "Image galleries",
      "Rotating testimonials",
      "Interactive hover effects",
      "Password-protection overlay",
      "Responsive layouts",
      "Analytics integration",
    ],
    featured: true,
  },
  {
    slug: "mobil-1-campaigns",
    title: "Mobil 1 Digital Campaigns",
    category: "Professional",
    description:
      "Developed and maintained more than 35 digital promotional campaigns for Mobil 1.",
    overview:
      "A collection of promotional websites supporting marketing campaigns and consumer engagement initiatives.",
    role: "Handled development, deployment, maintenance, and ongoing campaign updates while creating reusable components and templates.",
    technologies: [
      "React",
      "Next.js",
      "Tailwind CSS",
      "Cognito Forms",
      "Google Analytics",
    ],
    features: [
      "Reusable campaign templates",
      "Custom-styled forms",
      "Responsive promotional landing pages",
      "Analytics integration",
      "Campaign-specific branding",
      "Reusable UI components",
    ],
    outcome:
      "Developed and maintained more than 35 campaigns using reusable components and templates.",
    featured: true,
  },
  {
    slug: "oil-ordering-platform",
    title: "Oil Ordering Platform",
    category: "Professional",
    description:
      "A custom product ordering platform designed to streamline an existing spreadsheet-based workflow.",
    challenge:
      "The existing platform was underutilized, with users frequently relying on Excel spreadsheets to submit and manage product orders.",
    role: "Rebuilt the entire ordering interface, including customer information forms, product catalogs, cart management, and order submission workflows.",
    technologies: ["SendGrid"],
    features: [
      "Custom customer information form",
      "Catalog of approximately 100 products",
      "Categorized product listings",
      "Featured product sections",
      "Dynamic cart management",
      "Adjustable product quantities",
      "Multi-step order review",
      "Editable customer and order information",
      "Order confirmation and error handling",
      "Automated email notifications",
    ],
    outcome:
      "Modernized the ordering experience and provided a streamlined alternative to spreadsheet-based ordering.",
    featured: true,
  },
  {
    slug: "offline-survey-applications",
    title: "Offline Survey Applications",
    category: "Professional",
    description:
      "Offline-capable iPad applications for collecting survey responses at events.",
    challenge:
      "Survey data needed to be collected in environments where internet connectivity could be unreliable or unavailable.",
    role: "Developed mobile applications with local data persistence, custom form validation, conditional logic, and controlled data submission workflows.",
    technologies: ["React Native", "Expo", "AsyncStorage"],
    features: [
      "Offline survey functionality",
      "Persistent local storage",
      "Custom form validation",
      "Conditional survey logic",
      "Staff-controlled batch uploads",
      "iPad-optimized interfaces",
    ],
    outcome:
      "Enabled survey collection without requiring continuous internet connectivity.",
    featured: true,
  },
  {
    slug: "road-scholars-adventures",
    title: "Road Scholars Adventures",
    category: "Professional",
    description:
      "An event management platform featuring custom administrative tools and applicant approval workflows.",
    role: "Developed platform functionality for managing applicants and administrative workflows, including a custom dashboard and authentication.",
    technologies: ["Google OAuth", "Google Sign-In"],
    features: [
      "Custom administrative dashboard",
      "Applicant management",
      "Application approval workflows",
      "Google authentication",
      "Domain-restricted access",
    ],
    featured: true,
  },
  {
    slug: "mobil-1-touchscreen-experiences",
    title: "Mobil 1 Interactive Touchscreen Experiences",
    category: "Professional",
    description:
      "Interactive touchscreen applications developed for Mobil 1 and O'Reilly conferences.",
    role: "Developed reusable digital experiences designed for touchscreen displays and offline event environments.",
    technologies: ["React", "Next.js", "Tailwind CSS"],
    features: [
      "Touchscreen-oriented interfaces",
      "Offline functionality",
      "Reusable application components",
      "Interactive conference experiences",
    ],
    featured: true,
  },
  {
    slug: "digital-asset-migration",
    title: "Large-Scale Digital Asset Migration",
    category: "Professional",
    description:
      "A large-scale migration involving more than 61,000 digital assets.",
    overview:
      "Migrated digital assets between Air and Box to support a transition between asset management platforms.",
    technologies: ["Air", "Box"],
    outcome: "Supported the migration of more than 61,000 digital assets.",
    featured: true,
  },
  {
    slug: "double-z-games",
    title: "Double Z Games",
    category: "Freelance",
    description:
      "A custom website for an independent game development studio and its game, Zombiology.",
    role: "Independently designed and developed the website, including its responsive interface, interactive elements, hosting, and domain configuration.",
    features: [
      "Custom website design",
      "Responsive layouts",
      "Interactive visual elements",
      "Game promotion",
      "Hosting configuration",
      "Domain setup",
    ],
    featured: true,
  },
  {
    slug: "viento-verse-studios",
    title: "Viento Verse Studios",
    category: "Freelance",
    description: "A custom website for an independent game development studio.",
    role: "Independently designed, developed, and maintained the studio's website.",
    features: [
      "Custom website design",
      "Responsive layouts",
      "Interactive visual elements",
      "Ongoing website maintenance",
    ],
    featured: true,
  },
  {
    slug: "lifestyle",
    title: "Lifestyle",
    category: "Personal",
    description:
      "A modular lifestyle application bringing everyday organization and personal development tools into a unified platform.",
    overview:
      "A personal software development project designed around practical tools for managing different aspects of daily life.",
    role: "Application concept, branding, interface design, and development.",
    features: [
      "Get Good — personal development",
      "Budget Baddie — personal finance and budgeting",
      "PlanToPlate — meal planning",
      "Planimal — task scheduling and organization",
      "Individual module branding",
      "Unified application experience",
    ],
    featured: true,
  },
];
