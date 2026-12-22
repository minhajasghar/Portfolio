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
  metadataBase: new URL("https://minhajasghar.vercel.app"),
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  verification: { google: "YxSAUEpbwaHs0odOftg_Dle5mc5oKKcEQEUbBjPawz8" },
  authors: [{ name: "Minhaj Asghar", url: "https://minhajasghar.vercel.app" }],
  title: "Minhaj Asghar — AI Engineer in Lahore, Pakistan",
  description:
    "Minhaj Asghar is an AI Engineer in Lahore, Pakistan, at TNT Innovations — building multi-agent AI systems, computer vision pipelines, and full-stack products, from model to deployment.",
  keywords: [
    "Minhaj Asghar",
    "minhajasgharr",
    "AI Engineer Lahore",
    "AI Engineer Pakistan",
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
    url: "https://minhajasghar.vercel.app",
    siteName: "Minhaj Asghar",
    locale: "en_US",
    title: "Minhaj Asghar — AI Engineer in Lahore, Pakistan",
    description:
      "Minhaj Asghar, AI Engineer in Lahore, Pakistan — multi-agent AI systems, computer vision pipelines, and full-stack products, from model to deployment.",
    type: "profile",
    images: [{ url: "/me.jpeg", alt: "Minhaj Asghar — AI Engineer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Minhaj Asghar — AI Engineer in Lahore, Pakistan",
    description:
      "Minhaj Asghar, AI Engineer in Lahore, Pakistan — multi-agent AI systems, computer vision pipelines, and full-stack products.",
    images: ["/me.jpeg"],
  },
};


const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: "https://minhajasghar.vercel.app",
  mainEntity: {
    "@type": "Person",
    name: "Minhaj Asghar",
    alternateName: "minhajasgharr",
    image: "https://minhajasghar.vercel.app/me.jpeg",
    jobTitle: "AI Engineer",
    worksFor: { "@type": "Organization", name: "TNT Innovations" },
    address: { "@type": "PostalAddress", addressLocality: "Lahore", addressCountry: "PK" },
    email: "minhajasghar5@gmail.com",
    url: "https://minhajasghar.vercel.app",
    sameAs: [
      "https://github.com/minhajasghar",
      "https://www.linkedin.com/in/minhajasghar",
      "https://www.instagram.com/minhajasgharr/",
    ],
    knowsAbout: ["Artificial Intelligence", "Computer Vision", "Multi-Agent Systems", "Full-Stack Development"],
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
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
        {children}
      </body>
    </html>
  );
}
