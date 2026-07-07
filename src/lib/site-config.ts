function env(key: string, fallback = ""): string {
  return process.env[key]?.trim() || fallback;
}

function envBool(key: string, fallback = false): boolean {
  const value = process.env[key]?.trim().toLowerCase();
  if (value === "true") return true;
  if (value === "false") return false;
  return fallback;
}

export const siteConfig = {
  name: env("NEXT_PUBLIC_SITE_NAME", "Adam"),
  surname: env("NEXT_PUBLIC_SITE_SURNAME", "Paśniewski"),
  email: env("NEXT_PUBLIC_CONTACT_EMAIL", "hello@example.com"),
  github: env("NEXT_PUBLIC_GITHUB_URL", "https://github.com/yourusername"),
  linkedin: env("NEXT_PUBLIC_LINKEDIN_URL", "https://linkedin.com/in/yourusername"),
  url: env("NEXT_PUBLIC_SITE_URL", "http://localhost:3000"),
  showGithub: envBool("NEXT_PUBLIC_SHOW_GITHUB", false),
  showLinkedin: envBool("NEXT_PUBLIC_SHOW_LINKEDIN", false),
};
