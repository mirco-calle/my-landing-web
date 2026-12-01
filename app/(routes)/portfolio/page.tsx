"use client";

import { useState } from "react";
import { AvatarPortfolio } from "@/components/avatar-portfolio";
import { CircleImage } from "@/components/circle-image";
import { PortfolioBox } from "@/components/portfolio-box";
import TransitionPage from "@/components/TransitionPage";
import { getPortfolioProjects } from "@/data";
import { Layers, Cloud, Sparkles, Bot, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/components/language-provider";

type FilterType = "all" | "saas" | "mobile-cloud" | "ai-automation";

const PortfolioPage = () => {
  const [filter, setFilter] = useState<FilterType>("all");
  const { locale } = useLanguage();
  const isEn = locale === "en";
  const projects = getPortfolioProjects(locale);

  const filteredProjects = projects.filter((item) => {
    if (filter === "all") return true;
    if (filter === "saas") return item.category === "saas" || item.category === "web";
    return item.category === filter;
  });

  return (
    <>
      <TransitionPage />
      <AvatarPortfolio />
      <CircleImage />

      <section className="relative z-10 min-h-screen pt-36 pb-24 md:py-36">
        <div className="container max-w-6xl mx-auto px-4 md:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-10 md:mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-tech-500/10 border border-tech-500/20 text-xs font-semibold text-tech-400 uppercase tracking-wider mb-4">
              {isEn ? "Case Studies & Production Code" : "Casos Técnicos & Producción"}
            </div>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4">
              {isEn ? "SaaS, Mobile & " : "SaaS, Mobile & "}
              <span className="text-gradient">
                {isEn ? "Cloud Engineering" : "Ingeniería Cloud"}
              </span>
            </h1>
            <p className="text-slate-300 text-sm md:text-base leading-relaxed">
              {isEn
                ? "Selected platforms demonstrating multi-tenant backend security, React/Next.js product UI, mobile & Azure/Supabase ecosystems, and applied AI workflows."
                : "Proyectos seleccionados que demuestran arquitectura multi-tenant, seguridad backend, UI/UX de producto en React/Next.js, ecosistemas móviles en Azure/Supabase e IA aplicada."}
            </p>
            <div className="w-20 h-1 bg-gradient-accent mx-auto mt-6" />
          </div>

          {/* Category Filter Tabs */}
          <div
            role="group"
            aria-label={isEn ? "Project category filters" : "Filtros de proyectos"}
            className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12"
          >
            <button
              type="button"
              aria-pressed={filter === "all"}
              onClick={() => setFilter("all")}
              className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all duration-300 flex items-center gap-2 min-h-[44px] ${
                filter === "all"
                  ? "bg-gradient-accent text-white shadow-glow-blue"
                  : "bg-slate-800/80 text-slate-300 hover:bg-slate-700/80 border border-slate-700/50"
              }`}
            >
              <Sparkles size={15} aria-hidden="true" />
              <span>
                {isEn ? `All Projects (${projects.length})` : `Todos (${projects.length})`}
              </span>
            </button>

            <button
              type="button"
              aria-pressed={filter === "saas"}
              onClick={() => setFilter("saas")}
              className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all duration-300 flex items-center gap-2 min-h-[44px] ${
                filter === "saas"
                  ? "bg-gradient-accent text-white shadow-glow-blue"
                  : "bg-slate-800/80 text-slate-300 hover:bg-slate-700/80 border border-slate-700/50"
              }`}
            >
              <Layers size={15} aria-hidden="true" />
              <span>{isEn ? "Multi-Tenant SaaS & Web" : "SaaS Multi-Tenant & Web"}</span>
            </button>

            <button
              type="button"
              aria-pressed={filter === "mobile-cloud"}
              onClick={() => setFilter("mobile-cloud")}
              className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all duration-300 flex items-center gap-2 min-h-[44px] ${
                filter === "mobile-cloud"
                  ? "bg-gradient-accent text-white shadow-glow-blue"
                  : "bg-slate-800/80 text-slate-300 hover:bg-slate-700/80 border border-slate-700/50"
              }`}
            >
              <Cloud size={15} aria-hidden="true" />
              <span>{isEn ? "Mobile & Cloud (Azure / Supabase)" : "Mobile & Cloud (Azure / Supabase)"}</span>
            </button>

            <button
              type="button"
              aria-pressed={filter === "ai-automation"}
              onClick={() => setFilter("ai-automation")}
              className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all duration-300 flex items-center gap-2 min-h-[44px] ${
                filter === "ai-automation"
                  ? "bg-gradient-accent text-white shadow-glow-blue"
                  : "bg-slate-800/80 text-slate-300 hover:bg-slate-700/80 border border-slate-700/50"
              }`}
            >
              <Bot size={15} aria-hidden="true" />
              <span>{isEn ? "Media & AI Systems" : "Multimedia & Sistemas IA"}</span>
            </button>
          </div>

          {/* Projects Grid */}
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-2 max-w-5xl mx-auto">
            {filteredProjects.map((data) => (
              <PortfolioBox key={data.id} data={data} />
            ))}
          </div>

          {/* Bottom Technical Callout */}
          <div className="mt-16 md:mt-20 card p-6 md:p-8 max-w-4xl mx-auto text-center border-tech-500/30">
            <h2 className="text-xl md:text-2xl font-bold text-white mb-3">
              {isEn
                ? "Need a Product Engineer to audit your MVP or build on Azure & Supabase?"
                : "¿Necesitas auditar tu MVP o desarrollar un SaaS/App sobre Azure y Supabase?"}
            </h2>
            <p className="text-sm text-slate-300 max-w-2xl mx-auto mb-6">
              {isEn
                ? "Available for remote product engineering contracts (hourly/part-time/full-time) and turnkey B2B SaaS + Mobile builds with ongoing Care Plans."
                : "Disponible para contratos remotos de ingeniería de producto y proyectos B2B llave en mano con Care Plans mensuales de operación y soporte."}
            </p>
            <Link
              href="/contact"
              className="btn-primary inline-flex items-center gap-2 text-sm"
            >
              <span>{isEn ? "Schedule a Technical Call" : "Coordinar Llamada Técnica"}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default PortfolioPage;
