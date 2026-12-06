import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shambhavi Das — Undergraduate Systems & Software Engineer",
  description:
    "Portfolio of Shambhavi Das, undergraduate engineering student at SRM University (9.84 CGPA). Building natural language pipelines, developer tooling protocols, and algorithmic systems.",
  keywords: [
    "Shambhavi Das",
    "SRM University",
    "Software Engineer",
    "Systems",
    "NLP",
    "TypeScript",
    "C++",
    "Algorithms",
    "NitroStack",
    "Model Context Protocol",
  ],
  authors: [{ name: "Shambhavi Das", url: "https://github.com/shambhavidas76-art" }],
  creator: "Shambhavi Das",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Shambhavi Das — Undergraduate Systems & Software Engineer",
    description:
      "Undergraduate engineer at SRM University (9.84 CGPA). Focusing on systems, NLP tooling, and algorithmic problem solving.",
    siteName: "Shambhavi Das",
  },
};

export const viewport: Viewport = {
  themeColor: "#F4F4F0",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=IBM+Plex+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400&family=JetBrains+Mono:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-[100dvh] bg-[var(--paper)] text-[var(--ink)] antialiased">
        <div className="blueprint-grain" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
