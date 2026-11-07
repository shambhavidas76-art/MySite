import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shambhavi Das — Undergraduate Engineer & Systems Explorer",
  description:
    "Portfolio of Shambhavi Das, undergraduate engineering student at SRM University (9.84 CGPA). Building systems, natural language tooling, and full-stack applications.",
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
  ],
  authors: [{ name: "Shambhavi Das", url: "https://github.com/shambhavidas76-art" }],
  creator: "Shambhavi Das",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Shambhavi Das — Undergraduate Engineer",
    description:
      "Undergraduate engineer at SRM University (9.84 CGPA). Focusing on systems, NLP tooling, and algorithmic problem solving.",
    siteName: "Shambhavi Das",
  },
};

export const viewport: Viewport = {
  themeColor: "#0d060b",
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
          href="https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,opsz,wght@0,8..60,300..900;1,8..60,300..900&family=Young+Serif&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-[100svh] bg-[#0d060b] text-white selection:bg-[#ff488b] selection:text-[#0d060b]">
        {children}
      </body>
    </html>
  );
}
