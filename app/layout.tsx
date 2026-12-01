import type { Metadata } from "next";
import { Urbanist } from "next/font/google";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/scrollbar";

import "./globals.css";

import Navbar from "@/components/navbar";
import Header from "@/components/header";
import CoverParticles from "@/components/cover-particles";
import { LanguageProvider } from "@/components/language-provider";

const urbanist = Urbanist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Mirco Calle | SaaS & AI Product Engineer",
  description:
    "SaaS & AI Product Engineer specialized in Multi-Tenant Web Platforms, Mobile Apps, Microsoft Azure, Supabase, Backend Security & Production Operations.",
  keywords: [
    "SaaS Product Engineer",
    "AI Software Engineer",
    "Full Stack Engineer",
    "React",
    "Next.js",
    "TypeScript",
    "Django",
    "PostgreSQL",
    "Supabase",
    "Microsoft Azure",
    "Multi-Tenant SaaS",
    "Mobile Apps",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={urbanist.className} suppressHydrationWarning>
        <LanguageProvider>
          {/* Skip link for keyboard navigation */}
          <a
            href="#main-content"
            className="visually-hidden focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-tech-600 focus:text-white focus:font-semibold"
          >
            Skip to main content
          </a>

          {/* Global Animated Particles Background */}
          <CoverParticles />

          {/* Content Layer - z-index: 10 */}
          <div className="relative z-10">
            <Header />
            <main id="main-content" tabIndex={-1}>
              {children}
            </main>
            <Navbar />
          </div>
        </LanguageProvider>
      </body>
    </html>
  );
}
