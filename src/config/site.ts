export type Project = {
  title: string;
  blurb: string;
  story?: string;
  stack: string[];
  year: string;
  links: { live?: string; source?: string };
  featured?: boolean;
  status?: string;
  image?: string;
  categories?: ("Frontend" | "Backend" | "Fullstack")[];
};

export type Job = {
  company: string;
  role: string;
  period: string;
  blurb: string;
  url?: string;
  stats?: { value: string; label: string }[];
};


export type Post = {
  title: string;
  summary: string;
  date: string;
  url: string;
  readingTime?: string;
};

export type Certification = {
  title: string;
  issuer: string;
  date: string;
  url?: string;
  /** Optional @iconify/react icon name, e.g. "simple-icons:github", "simple-icons:oracle", "simple-icons:microsoft" */
  icon?: string;
};

export const site = {
  name: "Maitri Vaghasiya",
  firstName: "Maitri",
  url: "https://maitri-vv.github.io/Maitri-Vaghasiya",
  quote: {
    text: "Clarity in design, purpose in code.",
    author: "Maitri Vaghasiya",
  },
  profileImages: [
    "/profile.jpg",
    "/profile2.png",
  ],
  bannerImage: "/images/cover.jpg",
  coverMedia: [
    "/images/coverr.png"
    // add your own .mp4 cover files here too, e.g. "/covers/loop.mp4"
  ],
  socialBannerImage: "/social-banner.png",
  initials: "MV",
  role: "Full-Stack Developer & Designer",
  location: "India", // TODO: replace with your actual city
  timezone: "Asia/Kolkata",
  email: "maitrivaghasiya99@gmail.com",
  greeting: "Hey, I'm Maitri",
  tagline: "I build intelligent digital experiences with clarity and purpose.",
  about: [
    "Hey, I'm Maitri — a full-stack developer & designer crafting AI-powered products, delightful interfaces, and scalable systems that make an impact.",
    "I enjoy the intersection of design, code, and AI. From crafting delightful user experiences to architecting scalable backend systems, I focus on building products that are thoughtful, efficient, and impactful.",
    "Currently exploring: AI Agents, System Design, 3D Web Experiences, and Generative UI.",
  ],
  tldr: [
    "I'm someone for whom nothing happens for decades—and then decades happen in weeks.",
    "Technology is my playground, and I love to build tragic things.",
    "I believe in the power beyond AI and Science.",
    "I enjoy making theories and short abbreviations.",
  ],
  status: {
    available: true,
    availableText: "open to opportunities",
    nowLearning: "AI Agents • System Design • 3D Web Experiences • Generative UI",
    nowBuilding: "The Chroma Weaver",
    nowListening: "focus playlists",
  },
  socials: {
    github: "https://github.com/maitri-vv",
    twitter: "https://x.com/maitrivv",
    linkedin: "https://linkedin.com/in/maitrivaghasiya",
    email: "mailto:maitrivaghasiya99@gmail.com",
    resume: "",
    discord: "",
    medium: "https://actjava.hashnode.dev/", // her Hashnode blog (ActJava)
  },
  experience: [
    {
      company: "Independent / Freelance",
      role: "Full-stack Developer & AI Engineer",
      period: "2026 — Present", // TODO: set the real start date
      blurb:
        "Working hands-on with frontier LLMs — GPT-5 and Claude — to design and refine prompt architectures, evaluate model behavior, and build AI-assisted workflows, covering prompt engineering, model evaluation, and applied LLM tooling for real products.",
      url: "",
      stats: [
        // TODO: swap these for your real numbers
        { value: "2+", label: "LLM Platforms" },
        { value: "50+", label: "Prompts Engineered" },
        { value: "10+", label: "AI Workflows Built" },
        { value: "100%", label: "Prompt-Driven" },
      ],
    },
    {
      company: "Accenture",
      role: "Backend Developer",
      period: "Present",
      blurb:
        "I drive backend development and system stability across critical applications for major global clients, including a Fortune 500 US Financial Services leader and a major Indian Energy conglomerate. My core expertise lies in architecting robust RESTful APIs and microservices using Java 17/21 and Spring Boot, alongside comprehensive management of the data layer utilizing PostgreSQL, Mongosh, and advanced SQL scripting.",
      url: "",
      stats: [
        { value: "10+", label: "User stories Shipped" },
        { value: "10+", label: "APIs Built" },
        { value: "50+", label: "GitHub Commits" },
        { value: "1", label: "Context-Engineered" },
      ],
    },
  ] as Job[], // TODO: replace with your real job/internship history if you have one
  projects: [
    {
      title: "Trivox — 3D Memory Game",
      blurb:
        "A cinematic spot-the-difference game with immersive 3D environments, interactive GLB scenes, smooth previews, and a real-time leaderboard system.",
      stack: ["Three.js", "GLB", "Cloudflare D1", "Multiplayer", "Strudel"],
      year: "2026",
      links: {
        live: "https://maitri-vv.github.io/trivox-gameplay/",
      },
      featured: true,
      image: "/project-images/trivox.jpg",
      categories: ["Frontend", "Fullstack"],
    },
    {
      title: "PayShield",
      blurb:
        "An on-chain payments and security experiment built for Solana Colosseum Frontier on top of pay.sh, exploring wallet-native flows and trust-aware payment experiences.",
      stack: ["Solana", "pay.sh", "On-chain"],
      year: "2026",
      links: {
        live: "https://payshield-dashboard.vercel.app/",
      },
      featured: true,
      status: "Hackathon",
      image: "/project-images/payshield.jpg",
      categories: ["Fullstack"],
    },
    {
      title: "The Chroma Weaver",
      blurb:
        "A generative image playground built from Gemini AI Studio, combining Gemini, FLUX, and Hugging Face APIs to orchestrate creative image workflows.",
      stack: ["Gemini AI", "FLUX", "Hugging Face", "TypeScript"],
      year: "2026",
      links: {
        source: "https://github.com/maitri-vv/the-chroma-weaver",
      },
      featured: true,
      image: "/project-images/chromaweaver.jpg",
      categories: ["Fullstack"],
    },
    {
      title: "Analytics ATR",
      blurb:
        "Scalable analytics pipeline with optimized reporting flows and robust data processing, built as part of client backend systems work.",
      stack: ["Java", "Spring Boot", "PostgreSQL", "AWS"],
      year: "2026",
      links: {},
      featured: false,
      image: "/project-images/analytics.jpg",
      categories: ["Backend"],
    },
  ] as Project[], // TODO: exact years weren't listed on the old site — double check these
  skills: [
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Python",
    "OpenCV",
    "Three.js",
    "Tailwind CSS",
    "PostgreSQL",
    "AWS",
    "TouchDesigner",
  ],
  writing: [] as Post[], // her old site's posts were "coming soon" placeholders except the Hashnode blog itself — add real posts here once published
  certifications: [
  {
    title: "GitHub Actions",
    issuer: "GitHub",
    date: "2026",
    url: "https://learn.microsoft.com/en-us/users/maitri-v/credentials/738db2bbabb11b35",
    icon: "simple-icons:github",
  },
  {
    title: "GitHub Copilot",
    issuer: "Microsoft",
    date: "2026",
    url: "https://learn.microsoft.com/en-us/users/maitri-v/credentials/1d23ab53edf94730",
    icon: "simple-icons:microsoft",
  },
  
  {
    title: "Oracle Cloud Infrastructure 2025 AI Foundations Associate",
    issuer: "Oracle",
    date: "2025",
    url: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=FAF0C0F808D76820E66CE934D54BE70633810B8F48908337ABA8070782D49D6C",
    icon: "simple-icons:oracle",
  },
  {
    title: "Certified Partner Specialist Gemini Enterprise Agent Development",
    issuer: "Google Cloud",
    date: "2026",
    url: "https://www.credly.com/badges/6dcd6253-05f6-4bf1-9901-81a522a3c5f8/public_url",
    icon: "simple-icons:googlecloud",
  },] as Certification[],
  github: {
    username: "maitri-vv",
    contributionsLastYear: "—",
  },
  footerNote: "Built with AI and creativity."
} as const;
 
export type Site = typeof site;