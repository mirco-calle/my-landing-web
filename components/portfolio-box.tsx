"use client";

import Link from "next/link";
import { PortfolioProject } from "@/data";
import { PortfolioCarousel } from "@/components/portfolio-carousel";
import { ExternalLink, Github, Lock, Sparkles } from "lucide-react";
import { useLanguage } from "./language-provider";

interface PortfolioBoxProps {
  data: PortfolioProject;
}

export const PortfolioBox = ({ data }: PortfolioBoxProps) => {
  const { locale } = useLanguage();
  const isEn = locale === "en";

  const {
    title,
    subtitle,
    categoryLabel,
    image,
    images,
    urlGithub,
    urlDemo,
    demoLabel,
    description,
    tags,
    featured,
    isPrivateClient,
    highlights,
  } = data;

  const projectImages = images?.length ? images : image ? [image] : [];
  const hasDemo = urlDemo && urlDemo !== "#!" && urlDemo !== "#";
  const hasGithub = urlGithub && urlGithub !== "#!" && urlGithub !== "#";

  return (
    <article
      className={`group card p-5 sm:p-6 flex flex-col justify-between transition-all duration-300 hover:border-tech-500/60 hover:shadow-glow-blue relative ${
        featured ? "border-tech-500/40 bg-slate-800/70" : "border-slate-700/50"
      }`}
    >
      <div>
        {/* Image Container */}
        <div className="relative overflow-hidden rounded-lg mb-4 bg-slate-900 border border-slate-700/50">
          <PortfolioCarousel images={projectImages} title={title} />
          <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-navy-950/90 via-navy-950/30 to-transparent opacity-70 group-hover:opacity-40 transition-opacity duration-300" />

          {/* Category Badge */}
          <div className="pointer-events-none absolute top-3 left-3 z-10 px-3 py-1 bg-slate-900/90 backdrop-blur-md border border-slate-700/60 rounded-full text-xs font-semibold text-slate-200">
            {categoryLabel}
          </div>

          {/* Status Badge */}
          {isPrivateClient ? (
            <div className="pointer-events-none absolute top-3 right-3 z-10 px-3 py-1 bg-emerald-500/90 text-slate-950 font-bold backdrop-blur-md rounded-full text-xs flex items-center gap-1 shadow-md">
              <Lock size={12} aria-hidden="true" />
              <span>{isEn ? "Client / NDA" : "Cliente / NDA"}</span>
            </div>
          ) : featured ? (
            <div className="pointer-events-none absolute top-3 right-3 z-10 px-3 py-1 bg-tech-500/90 text-white font-semibold backdrop-blur-md rounded-full text-xs flex items-center gap-1 shadow-md">
              <Sparkles size={12} aria-hidden="true" />
              <span>{isEn ? "Featured" : "Destacado"}</span>
            </div>
          ) : null}
        </div>

        {/* Content */}
        <div className="mb-4">
          <h2 className="text-xl sm:text-2xl font-bold mb-1.5 text-white group-hover:text-tech-300 transition-colors">
            {title}
          </h2>
          {subtitle && (
            <p className="text-xs font-semibold text-tech-400 mb-3 uppercase tracking-wider">
              {subtitle}
            </p>
          )}

          <p className="text-slate-300 text-sm leading-relaxed mb-4">
            {description}
          </p>

          {/* Architectural Highlights */}
          {highlights && highlights.length > 0 && (
            <ul className="mb-4 space-y-1.5 border-l-2 border-tech-500/40 pl-3">
              {highlights.map((h, i) => (
                <li key={i} className="text-xs text-slate-300 flex items-start gap-1.5">
                  <span className="text-tech-400 font-bold" aria-hidden="true">›</span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          )}

          {/* Tags */}
          {tags && tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-5">
              {tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-0.5 rounded text-[11px] font-medium bg-slate-900/60 border border-slate-700/50 text-slate-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="pt-4 border-t border-slate-700/50 flex flex-wrap gap-3">
        {hasDemo ? (
          <a
            href={urlDemo}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 btn-primary text-center text-xs sm:text-sm py-2.5 px-4 flex items-center justify-center gap-1.5"
          >
            <span>{demoLabel ?? (isEn ? "Live Demo" : "Ver Demo")}</span>
            <ExternalLink size={14} aria-hidden="true" />
          </a>
        ) : isPrivateClient ? (
          <Link
            href="/contact"
            className="flex-1 py-2.5 px-4 text-center text-xs sm:text-sm font-medium bg-slate-800/90 hover:bg-slate-700/90 border border-intelligent-500/30 text-intelligent-400 rounded-lg transition-colors flex items-center justify-center gap-1.5"
          >
            <Lock size={14} aria-hidden="true" />
            <span>
              {isEn
                ? "Architecture Walkthrough on Call"
                : "Solicitar Walkthrough Técnico"}
            </span>
          </Link>
        ) : (
          <span className="flex-1 py-2.5 px-4 text-center text-xs text-slate-400 bg-slate-800/40 rounded-lg">
            {isEn ? "Private deployment" : "Demo privada"}
          </span>
        )}

        {hasGithub && (
          <a
            href={urlGithub}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 rounded-lg transition-all duration-300 text-xs sm:text-sm font-medium flex items-center gap-1.5"
          >
            <Github size={15} aria-hidden="true" />
            <span>{isEn ? "Code" : "Código"}</span>
          </a>
        )}
      </div>
    </article>
  );
};
