import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  style: ["normal", "italic"],
});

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
    "Brandflux",
    "Stafflytics AI",
    "Chaty-Waty",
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
      <body className={`${inter.variable} ${fraunces.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
