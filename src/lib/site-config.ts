export const siteConfig = {
  name: process.env.NEXT_PUBLIC_SITE_NAME?.trim() || "Adam",
  surname: process.env.NEXT_PUBLIC_SITE_SURNAME?.trim() || "Paśniewski",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "hello@example.com",
  github: process.env.NEXT_PUBLIC_GITHUB_URL?.trim() || "https://github.com/yourusername",
  linkedin:
    process.env.NEXT_PUBLIC_LINKEDIN_URL?.trim() ||
    "https://linkedin.com/in/yourusername",
  url: process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000",
  showGithub: process.env.NEXT_PUBLIC_SHOW_GITHUB?.trim().toLowerCase() === "true",
  showLinkedin:
    process.env.NEXT_PUBLIC_SHOW_LINKEDIN?.trim().toLowerCase() === "true",
};
