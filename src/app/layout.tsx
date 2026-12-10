import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const space = Space_Grotesk({ subsets: ["latin"], variable: "--font-space" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" });

export const metadata: Metadata = {
  title: "Minhaj Asghar — AI Engineer",
  description:
    "Minhaj Asghar is an AI Engineer at TNT Innovations and an AI/ML Engineer & Full-Stack Developer building multi-agent AI systems, computer vision pipelines, and full-stack products — from model to deployment.",
  keywords: [
    "Minhaj Asghar",
    "AI Engineer",
    "Computer Vision",
    "Multi-Agent Systems",
    "CrewAI",
    "YOLOv11",
    "Stafflytics AI",
    "Chaty-Waty",
    "Brandflux",
    "TNT Innovations",
  ],
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "Minhaj Asghar — AI Engineer",
    description:
      "AI/ML Engineer & Full-Stack Developer building multi-agent AI systems, computer vision pipelines, and full-stack products — from model to deployment.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${space.variable} ${jetbrains.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
