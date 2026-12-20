import type { Metadata } from "next";
import Link from "next/link";

import ThemeToggle from "./components/themeToggle";
import MotionSystem from "./components/MotionSystem";
import Providers from "./provider";
import "./drafting.css";

const productionUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(productionUrl),
  title: {
    default: "Irian Durian — Software Engineer",
    template: "%s — Irian Durian",
  },
  description:
    "Creative software engineer building interactive web experiences, graphics, simulations, and game systems.",
  openGraph: {
    type: "website",
    title: "Irian Durian — Software Engineer",
    description:
      "Creative development, graphics, simulations, and game systems.",
    images: [{ url: "/og.png", width: 1733, height: 907, alt: "Irian Software Engineer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Irian Durian — Software Engineer",
    description:
      "Creative development, graphics, simulations, and game systems.",
    images: ["/og.png"],
  },
};

const navigation = [
  { label: "Overview", href: "/" },
  { label: "Programs", href: "/pages/projects" },
  { label: "Personnel", href: "/pages/about" },
  { label: "Systems", href: "/pages/skills" },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>
        <Providers>
          <MotionSystem />
          <a className="skipLink" href="#main-content">
            Skip to content
          </a>

          <header className="siteHeader">
            <Link className="wordmark" href="/" aria-label="Irian Durian, home">
              Irian Durian
            </Link>

            <nav className="siteNav" aria-label="Primary navigation">
              <ol>
                {navigation.map((item, index) => (
                  <li key={item.href}>
                    <Link href={item.href}>
                      <span aria-hidden="true">0{index + 1}</span> {item.label}
                    </Link>
                  </li>
                ))}
              </ol>
            </nav>

            <ThemeToggle />
          </header>

          {children}

          <footer className="siteFooter">
            <div className="footerMeta">
              <span>© {new Date().getFullYear()} IRIAN DURIAN</span>
              <span>DESIGNED + BUILT INDEPENDENTLY</span>
            </div>

            <nav className="footerLinks" aria-label="Portfolio links">
              <a href="/Irian-Durian-Resume.pdf" target="_blank" rel="noreferrer">
                Resume ↗
              </a>
              <a href="https://github.com/saucypilot" target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
              <a
                href="https://www.linkedin.com/in/iriandurian/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn ↗
              </a>
              <a href="https://codepen.io/saucypilot" target="_blank" rel="noreferrer">
                CodePen ↗
              </a>
            </nav>
          </footer>
        </Providers>
      </body>
    </html>
  );
}
