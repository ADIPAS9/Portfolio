import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { translations } from "@/lib/i18n/translations";
import { siteConfig } from "@/lib/site-config";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} ${siteConfig.surname} — ${translations.en.meta.title}`,
    template: `%s | ${siteConfig.name} ${siteConfig.surname}`,
  },
  description: translations.en.meta.description,
  keywords: [
    "web developer",
    "full stack developer",
    "website development",
    "web application",
    "React",
    "Next.js",
    "freelance developer",
  ],
  authors: [{ name: `${siteConfig.name} ${siteConfig.surname}` }],
  creator: `${siteConfig.name} ${siteConfig.surname}`,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    title: `${siteConfig.name} ${siteConfig.surname} — ${translations.en.meta.title}`,
    description: translations.en.meta.description,
    siteName: `${siteConfig.name} ${siteConfig.surname} Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} ${siteConfig.surname} — ${translations.en.meta.title}`,
    description: translations.en.meta.description,
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/apple-icon.svg", type: "image/svg+xml" }],
  },
};

const socialProfiles = [
  siteConfig.showGithub ? siteConfig.github : null,
  siteConfig.showLinkedin ? siteConfig.linkedin : null,
].filter(Boolean);

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: `${siteConfig.name} ${siteConfig.surname}`,
  jobTitle: translations.en.meta.title,
  description: translations.en.meta.description,
  url: siteConfig.url,
  email: siteConfig.email,
  ...(socialProfiles.length > 0 && { sameAs: socialProfiles }),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
