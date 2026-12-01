"use client";

import Image from "next/image";
import Link from "next/link";
import { TypeAnimation } from "react-type-animation";
import { Github, Linkedin, ArrowRight } from "lucide-react";
import { useLanguage } from "./language-provider";

const Introduction = () => {
  const { locale } = useLanguage();
  const isEn = locale === "en";

  return (
    <section className="relative z-20 w-full min-h-screen flex items-center">
      <div className="w-full px-4 py-24 pt-32 sm:px-6 md:px-8 lg:px-12 md:py-20">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Profile Image */}
          <div className="flex justify-center md:order-1 order-1">
            <Image
              src="/home-4.png"
              className="w-48 h-48 sm:w-56 sm:h-56 md:w-72 md:h-72 lg:w-80 lg:h-80 rounded-full border-4 border-tech-500/30 shadow-glow-blue object-cover"
              alt="Mirco Calle — SaaS & AI Product Engineer"
              priority
              width={320}
              height={320}
            />
          </div>

          {/* Text Content */}
          <div className="flex flex-col justify-center order-2 md:order-2">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-tech-500/10 border border-tech-500/20 w-fit mb-3 mx-auto md:mx-0">
              <span className="w-2 h-2 rounded-full bg-intelligent-400 animate-pulse" aria-hidden="true" />
              <span className="text-xs font-semibold text-tech-400 tracking-wide uppercase">
                {isEn
                  ? "SaaS & AI Product Engineer · Remote (UTC-4)"
                  : "SaaS & AI Product Engineer · Remoto (UTC-4)"}
              </span>
            </div>

            <h1 className="mb-4 text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-tight text-center md:text-left font-bold">
              {isEn ? "Building secure SaaS," : "Diseño y construyo SaaS,"}
              <span className="block mt-2 text-gradient">
                {isEn
                  ? "mobile & AI products ready to scale."
                  : "apps móviles e IA listos para producción."}
              </span>
            </h1>

            <div className="mb-4 sm:mb-6 text-base sm:text-lg md:text-xl font-medium text-tech-400 text-center md:text-left min-h-[32px]">
              <TypeAnimation
                key={locale}
                sequence={
                  isEn
                    ? [
                        "Multi-Tenant SaaS & Backend Security",
                        2200,
                        "Mobile Apps + Azure & Supabase Backends",
                        2200,
                        "React, Next.js, TypeScript & Django DRF",
                        2200,
                        "Applied AI, Agents & Workflow Automation",
                        2200,
                        "MVP Audits, UI/UX Polish & Production Ops",
                        2200,
                      ]
                    : [
                        "SaaS Multi-Tenant & Seguridad Backend",
                        2200,
                        "Apps Móviles + Azure & Supabase",
                        2200,
                        "React, Next.js, TypeScript & Django DRF",
                        2200,
                        "Integraciones de IA, Agentes & Automatización",
                        2200,
                        "Auditoría de MVPs, UI/UX & Care Plans",
                        2200,
                      ]
                }
                wrapper="span"
                speed={50}
                repeat={Infinity}
                className="block"
              />
            </div>

            <p className="mb-6 text-sm sm:text-base md:text-lg text-slate-300 text-center md:text-left leading-relaxed">
              {isEn ? (
                <>
                  I&apos;m <strong className="text-white font-semibold">Mirco Calle</strong>, a Product Engineer combining full-stack execution (React, Next.js, TypeScript, Python/Django) with cloud operations on <strong className="text-white font-semibold">Microsoft Azure &amp; Supabase</strong>—turning early-stage MVPs and B2B ideas into reliable, production-grade products.
                </>
              ) : (
                <>
                  Soy <strong className="text-white font-semibold">Mirco Calle</strong>, Product Engineer enfocado en llevar plataformas SaaS, apps móviles e integraciones de IA desde MVP hasta producción segura, combinando UI/UX moderno con backend sólido en <strong className="text-white font-semibold">Azure, Supabase y PostgreSQL</strong>.
                </>
              )}
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-3 sm:gap-4">
              <Link
                href="/portfolio"
                className="btn-primary w-full sm:w-auto text-center text-sm sm:text-base inline-flex items-center justify-center gap-2"
              >
                <span>{isEn ? "View Case Studies" : "Ver Casos Técnicos"}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="btn-secondary w-full sm:w-auto text-center text-sm sm:text-base"
              >
                {isEn ? "Hire / Contact Me" : "Contactar / Entrevistas"}
              </Link>
            </div>

            {/* Quick Proof Links for Recruiters */}
            <div className="flex items-center justify-center md:justify-start gap-4 mt-4 text-xs text-slate-400">
              <a
                href="https://www.linkedin.com/in/mirco-calle"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-tech-400 transition-colors"
              >
                <Linkedin size={14} aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="https://github.com/mirco-calle"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-tech-400 transition-colors"
              >
                <Github size={14} aria-hidden="true" />
                <span>github.com/mirco-calle</span>
              </a>
            </div>

            {/* Technical Pillars Badges */}
            <div className="flex mt-6 pt-5 border-t border-slate-700/50 flex-wrap justify-center md:justify-start gap-2.5 text-xs text-slate-300">
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-800/80 border border-slate-700/70">
                <span className="text-tech-400 font-bold" aria-hidden="true">✓</span>
                <span>{isEn ? "Multi-Tenant SaaS Security" : "Seguridad SaaS Multi-Tenant"}</span>
              </div>
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-800/80 border border-slate-700/70">
                <span className="text-intelligent-400 font-bold" aria-hidden="true">✓</span>
                <span>{isEn ? "Mobile + Azure & Supabase" : "Mobile + Azure & Supabase"}</span>
              </div>
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-800/80 border border-slate-700/70">
                <span className="text-tech-400 font-bold" aria-hidden="true">✓</span>
                <span>{isEn ? "AI Workflows & Care Plans" : "IA & Soporte en Producción"}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Introduction;
