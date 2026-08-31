export type ProjectVisibility = "public" | "private";

export type ProjectRole =
  | "Developer"
  | "Full-stack Engineer"
  | "Technical Lead"
  | "CTO / AI Engineer"
  | "CTO / Full-stack Engineer"
  | "Technical Lead / Full-stack Engineer"
  | "Founder / Technical Lead";

export interface Project {
  slug: string;
  name: string;
  url: string | null;
  role: ProjectRole;
  category: string;
  description: string;
  tags: string[];
  image: string;
  imageAlt: string;
  featured: boolean;
  visibility: ProjectVisibility;
}

export const allProjects: Project[] = [
  {
    slug: "xum-ai",
    name: "XUM AI",
    url: "https://xumai.app",
    role: "CTO / AI Engineer",
    category: "Artificial intelligence",
    description:
      "A human data company helping AI systems understand the languages, cultures, and lived context that generic datasets leave behind.",
    tags: ["Human data", "AI systems", "Product architecture"],
    image: "/projects/xum-ai.jpg",
    imageAlt: "XUM AI global intelligence platform homepage",
    featured: true,
    visibility: "public",
  },
  {
    slug: "lingualink-ai",
    name: "LinguaLink AI",
    url: "https://www.lingualink.ai",
    role: "CTO / AI Engineer",
    category: "Language intelligence",
    description:
      "An inclusive language platform collecting and validating local voice data to support translation, cultural preservation, and better AI models.",
    tags: ["Voice AI", "Machine learning", "Data platform"],
    image: "/projects/lingualink-ai.jpg",
    imageAlt: "LinguaLink AI voice and language platform homepage",
    featured: true,
    visibility: "public",
  },
  {
    slug: "dovesmind",
    name: "DovesMind",
    url: "https://www.dovesmind.com",
    role: "Technical Lead / Full-stack Engineer",
    category: "Recovery technology",
    description:
      "A private digital recovery companion that helps people understand addiction patterns, find support, and take practical steps toward lasting change.",
    tags: ["Digital health", "Support systems", "Web platform"],
    image: "/projects/dovesmind.jpg",
    imageAlt: "DovesMind addiction recovery and support homepage",
    featured: true,
    visibility: "public",
  },
  {
    slug: "trustpay",
    name: "TrustPay",
    url: "https://trustpayhq.com",
    role: "Technical Lead / Full-stack Engineer",
    category: "Financial technology",
    description:
      "A payments product focused on dependable money movement, clear transaction experiences, and the infrastructure required for financial trust.",
    tags: ["Payments", "Ledger systems", "Platform engineering"],
    image: "/projects/trustpay.jpg",
    imageAlt: "TrustPay financial technology product homepage",
    featured: true,
    visibility: "public",
  },
  {
    slug: "top100-africa",
    name: "Top100 Africa Future Leaders",
    url: "https://top100afl.com",
    role: "Founder / Technical Lead",
    category: "Leadership platform",
    description:
      "A continent-wide platform celebrating high-achieving African graduates, innovators, and community leaders while connecting them to opportunities.",
    tags: ["Product leadership", "Community platform", "Content systems"],
    image: "/projects/top100-africa.jpg",
    imageAlt: "Top100 Africa Future Leaders application homepage",
    featured: true,
    visibility: "public",
  },
  {
    slug: "labx-code-editor",
    name: "LabX Code Editor",
    url: null,
    role: "Technical Lead",
    category: "Developer tools",
    description:
      "A focused code-editing environment exploring better workflows for building, reviewing, and iterating on modern software products.",
    tags: ["Developer tooling", "Code intelligence", "Product engineering"],
    image: "/projects/labx-code-editor.jpg",
    imageAlt: "Editorial artwork representing the LabX code editor",
    featured: true,
    visibility: "private",
  },
  {
    slug: "world-robotic-system",
    name: "World Robotic System",
    url: "https://worldroboticsystem.com",
    role: "Technical Lead",
    category: "Robotics",
    description:
      "A robotics-focused digital platform connecting technical learning, intelligent systems, and practical innovation for a growing community.",
    tags: ["Robotics", "Platform architecture", "Education"],
    image: "/projects/world-robotic-system.jpg",
    imageAlt: "World Robotic System website homepage",
    featured: false,
    visibility: "public",
  },
  {
    slug: "help-on-hire",
    name: "HelpOnHire",
    url: "https://helponhire.com",
    role: "Full-stack Engineer",
    category: "Home support",
    description:
      "A trusted home support service that makes it easier to find trained, verified professionals for everyday household care and assistance.",
    tags: ["Service marketplace", "Operations", "Full-stack"],
    image: "/projects/help-on-hire.jpg",
    imageAlt: "HelpOnHire professional home support service homepage",
    featured: false,
    visibility: "public",
  },
  {
    slug: "circlepay",
    name: "CirclePay",
    url: null,
    role: "Full-stack Engineer",
    category: "Payments",
    description:
      "A payment product shaped around straightforward transfers, dependable transaction states, and accessible financial experiences across devices.",
    tags: ["Fintech", "Transactions", "Mobile"],
    image: "/projects/circlepay.jpg",
    imageAlt: "Editorial artwork representing the CirclePay product",
    featured: false,
    visibility: "private",
  },
  {
    slug: "edutu",
    name: "Edutu",
    url: "https://edutu.org",
    role: "Developer",
    category: "Education technology",
    description:
      "An AI guide helping ambitious learners discover global fellowships, scholarships, and practical opportunities matched to their goals.",
    tags: ["AI guidance", "Fellowships", "Education"],
    image: "/projects/edutu.jpg",
    imageAlt: "Edutu AI guide for global fellowship opportunities",
    featured: false,
    visibility: "public",
  },
  {
    slug: "turnve",
    name: "TURNVE",
    url: "https://turnve.com",
    role: "Developer",
    category: "Career technology",
    description:
      "An AI-guided experience platform where people practise real workplace scenarios, build confidence, and prove career-ready skills.",
    tags: ["Career simulation", "AI guidance", "Product development"],
    image: "/projects/turnve.jpg",
    imageAlt: "TURNVE AI-guided career experience platform homepage",
    featured: false,
    visibility: "public",
  },
  {
    slug: "myappceo",
    name: "MyAppCEO",
    url: null,
    role: "CTO / Full-stack Engineer",
    category: "Business software",
    description:
      "A product-building platform designed to help founders organize execution, connect technical work, and move software ideas toward launch.",
    tags: ["Product systems", "Technical leadership", "Full-stack"],
    image: "/projects/myappceo.jpg",
    imageAlt: "MyAppCEO product-building platform interface",
    featured: false,
    visibility: "private",
  },
  {
    slug: "cresciva-capital",
    name: "Cresciva Capital",
    url: null,
    role: "Full-stack Engineer",
    category: "Investment technology",
    description:
      "A capital and investment experience built to present financial opportunities with clarity while supporting secure, structured digital workflows.",
    tags: ["Investment", "Fintech", "Web platform"],
    image: "/projects/cresciva-capital.jpg",
    imageAlt: "Editorial artwork representing Cresciva Capital",
    featured: false,
    visibility: "private",
  },
  {
    slug: "mobile-apps",
    name: "Mobile Applications",
    url: null,
    role: "Developer",
    category: "Mobile engineering",
    description:
      "A wider body of mobile product work spanning focused utilities, customer experiences, and connected services, including projects protected by NDAs.",
    tags: ["Mobile", "Product engineering", "NDA work"],
    image: "/projects/mobile-apps.jpg",
    imageAlt: "Editorial collage representing mobile application work",
    featured: false,
    visibility: "private",
  },
];

export const featuredProjects = allProjects.filter(({ featured }) => featured);
export const archiveProjects = allProjects.filter(({ featured }) => !featured);
