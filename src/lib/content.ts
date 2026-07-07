export const heroBadges = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "PostgreSQL",
  "Tailwind CSS",
];

export const techStack = {
  frontend: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML", "CSS"],
  backend: ["Node.js", "Express", "REST API"],
  database: ["PostgreSQL", "MySQL", "Neon", "Prisma", "Supabase"],
  tools: ["Git", "GitHub", "Vercel", "Netlify"],
} as const;

export type TechCategory = keyof typeof techStack;

export const techCategoryOrder: TechCategory[] = [
  "frontend",
  "backend",
  "database",
  "tools",
];

export const projects = [
  {
    name: "Atelier Booking",
    stack: ["React", "TypeScript", "Supabase", "Tailwind CSS"],
    url: "https://atelier-booking.netlify.app",
    icon: "calendar",
  },
  {
    name: "InventoryOS",
    stack: ["Next.js", "TypeScript", "Prisma", "Neon", "Tailwind CSS"],
    url: "https://inventoryos-dun.vercel.app/dashboard",
    icon: "package",
  },
  {
    name: "Voltix",
    stack: ["HTML", "CSS", "JavaScript"],
    url: "https://voltix-portfolio.netlify.app",
    icon: "zap",
  },
] as const;

export const benefitIconKeys = ["rocket", "layers", "smartphone", "code"] as const;

export const navLinks = [
  { key: "about" as const, href: "#about" },
  { key: "techStack" as const, href: "#tech-stack" },
  { key: "projects" as const, href: "#projects" },
  { key: "process" as const, href: "#process" },
  { key: "contact" as const, href: "#contact" },
];
