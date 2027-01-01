export interface Project {
  title: string;
  subtitle?: string;
  url?: string;
  domain?: string;
  media?: {
    type: "image" | "video";
    src: string;
  };
  stack: string[];
  highlights: string[];
  featured?: boolean;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const portfolioData = {
  name: "Ayesha Saddiqa",
  role: "Full-Stack Developer",
  location: "Lahore, Pakistan",
  summary:
    "Building responsive full-stack web apps with MERN, Nuxt/Vue, and TypeScript—specializing in bilingual (EN/AR RTL) interfaces and headless CMS.",
  contact: {
    email: "asaddiqa36@gmail.com",
    phone: "+923254947350",
    linkedin: "https://linkedin.com/in/asaddiqa",
    linkedinLabel: "linkedin.com/in/asaddiqa",
    github: "https://github.com/Ayesha991",
    githubLabel: "github.com/Ayesha991",
  },
  skills: [
    {
      category: "Frontend",
      items: [
        "HTML",
        "CSS",
        "JavaScript",
        "TypeScript",
        "React",
        "Vue 3",
        "Nuxt",
        "Tailwind CSS",
      ],
    },
    {
      category: "Backend",
      items: ["Node.js", "Express.js", "FastAPI (Python)", "Nitro"],
    },
    {
      category: "Databases",
      items: ["MongoDB", "Firebase", "Firestore", "SQL"],
    },
    {
      category: "Tools & CMS",
      items: [
        "Git/GitHub",
        "Docker",
        "Vercel",
        "Sanity CMS",
        "Figma",
        "Office 365",
      ],
    },
    {
      category: "Languages & Others",
      items: ["Python", "Java", "C", "Flutter"],
    },
  ] satisfies SkillGroup[],
  projects: [
    {
      title: "Teddy’s Crepes",
      domain: "teddyscrepes.ae",
      url: "https://teddyscrepes.ae",
      media: {
        type: "video",
        src: "/videos/teddy's crepes.mp4",
      },
      featured: true,
      stack: [
        "Nuxt 4",
        "Vue 3",
        "TypeScript",
        "Sanity CMS",
        "Nitro",
        "Nodemailer",
        "Vercel",
      ],
      highlights: [
        "Built a server-rendered bilingual (English/Arabic RTL) web app for a Dubai-based specialty café, with menu filtering, product details, saved favourites, and WhatsApp sharing.",
        "Designed Sanity CMS schemas so non-technical admins can manage products, categories, prices, translations, and images.",
        "Built a server-side SMTP contact API with Nitro and Nodemailer, and deployed the app to Vercel.",
      ],
    },
    {
      title: "LegalLens",
      subtitle: "Digital Forensics & Case Evidence Platform (Final Year Project)",
      media: {
        type: "video",
        src: "/videos/legallens.mp4",
      },
      featured: true,
      stack: [
        "React",
        "TypeScript",
        "Vite",
        "TanStack Query",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Python",
        "Cloudinary",
        "RapidAPI",
      ],
      highlights: [
        "Built a role-based legal evidence platform for lawyers and admins with JWT authentication, bar-ID verification, quota management, and audit logging.",
        "Integrated a Python image-forensics pipeline (EXIF, error-level, copy-move, noise, splicing, compression, lighting, and shadow analysis) with an authenticity score and heatmaps.",
        "Added SHA-256 evidence hashing, reverse image search, and exportable PDF forensic reports.",
      ],
    },
    {
      title: "Inspire Life Skills (ILE)",
      domain: "inspirelifeskills.com",
      url: "https://inspirelifeskills.com",
      media: {
        type: "video",
        src: "/videos/inspirelifeskills.mp4",
      },
      stack: [
        "MongoDB",
        "Express.js",
        "React",
        "Node.js",
        "Framer Motion",
        "Cloudinary",
      ],
      highlights: [
        "Migrated a WordPress site to a custom MERN application, improving responsiveness, maintainability, and media delivery.",
        "Engineered an accessible, light-themed interface with subtle animations designed to minimize sensory overload for autistic children.",
      ],
    },
    {
      title: "IPTS Global",
      domain: "iptsglobal.com",
      url: "https://iptsglobal.com",
      media: {
        type: "video",
        src: "/videos/ipts.mp4",
      },
      stack: [
        "React",
        "Node.js",
        "Express.js",
        "MongoDB Atlas",
        "Tailwind CSS",
        "Cloudinary",
      ],
      highlights: [
        "Developed and deployed a full-stack business website for a real client using the MERN stack.",
        "Built a responsive, mobile-first UI and integrated Cloudinary for optimized image upload, storage, and delivery.",
      ],
    },
    {
      title: "Nukhbat Al Itqan Technical Works (NAI)",
      domain: "naitechnical.com",
      url: "https://naitechnical.com",
      media: {
        type: "video",
        src: "/videos/nai.mp4",
      },
      stack: [
        "React 19",
        "TypeScript",
        "Vite",
        "Node.js",
        "Vercel Serverless Functions",
        "Nodemailer",
      ],
      highlights: [
        "Built and deployed a bilingual (English/Arabic RTL) corporate website for a Dubai-based HVAC contractor.",
        "Implemented a serverless quote-request API with form validation and formatted email delivery.",
      ],
    },
  ] satisfies Project[],
  education: [
    {
      degree: "Bachelor of Computer Science",
      institution: "COMSATS University Islamabad, Lahore Campus",
      period: "09/2023 – Present",
      location: "Lahore, Pakistan",
    },
  ],
};
