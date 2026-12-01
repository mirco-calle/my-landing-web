"use client";

import Link from "next/link";
import { ShieldCheck, Layers, CloudCog, ArrowRight, CheckCircle2 } from "lucide-react";
import { getTechStackGroups } from "@/data";
import { useLanguage } from "./language-provider";

export const AboutProfile = () => {
  const { locale } = useLanguage();
  const isEn = locale === "en";
  const stackGroups = getTechStackGroups(locale);

  const steps = isEn
    ? [
        {
          number: "01",
          icon: <Layers className="text-tech-400" size={26} aria-hidden="true" />,
          title: "Product UI/UX & Mobile Apps",
          subtitle: "Frontend & Client Experience",
          description:
            "Polishing early-stage MVPs into intuitive, fast, responsive products—combining clean React/Next.js interfaces, TypeScript discipline, and mobile app workflows.",
          points: [
            "React, Next.js, TypeScript & Tailwind CSS",
            "Mobile client apps & responsive component systems",
            "Beta-ready UX: loading/error states & accessibility",
          ],
        },
        {
          number: "02",
          icon: <ShieldCheck className="text-intelligent-400" size={26} aria-hidden="true" />,
          title: "Multi-Tenant SaaS & Security",
          subtitle: "Backend Architecture & Data Integrity",
          description:
            "Designing multi-tenant backends where customer data isolation, role permissions, and financial or operational rules are strictly enforced server-side.",
          points: [
            "Tenant isolation, RBAC & object-level permissions",
            "Python / Django DRF, Node APIs & PostgreSQL RLS",
            "Secure OAuth integrations, webhooks & validation",
          ],
        },
        {
          number: "03",
          icon: <CloudCog className="text-purple-400" size={26} aria-hidden="true" />,
          title: "Azure, Supabase, AI & Ops",
          subtitle: "Cloud Infrastructure & Support",
          description:
            "End-to-end ownership from cloud setup to ongoing production reliability—deploying on Microsoft Azure, Supabase, and VPS with applied AI automation.",
          points: [
            "Microsoft Azure & Supabase production architectures",
            "LLM integrations, AI agents & n8n pipelines",
            "Monitoring, automated backups & monthly Care Plans",
          ],
        },
      ]
    : [
        {
          number: "01",
          icon: <Layers className="text-tech-400" size={26} aria-hidden="true" />,
          title: "UI/UX de Producto & Apps Móviles",
          subtitle: "Frontend & Experiencia de Usuario",
          description:
            "Transformo MVPs funcionales en productos pulidos, rápidos y confiables: arquitectura modular en React/Next.js, TypeScript y aplicaciones móviles centradas en usabilidad.",
          points: [
            "React, Next.js, TypeScript & Tailwind CSS",
            "Apps móviles y sistemas de componentes reutilizables",
            "Pulido para beta: estados, accesibilidad y fluidez",
          ],
        },
        {
          number: "02",
          icon: <ShieldCheck className="text-intelligent-400" size={26} aria-hidden="true" />,
          title: "Arquitectura SaaS & Seguridad",
          subtitle: "Multi-Tenancy & Integridad Backend",
          description:
            "Diseño backends multi-tenant donde el aislamiento entre clientes, el control de permisos y las reglas críticas de negocio viven protegidas en el servidor.",
          points: [
            "Aislamiento de inquilinos, RBAC y permisos por objeto",
            "Python / Django DRF, APIs Node & PostgreSQL RLS",
            "Integraciones seguras con OAuth, webhooks y CRMs",
          ],
        },
        {
          number: "03",
          icon: <CloudCog className="text-purple-400" size={26} aria-hidden="true" />,
          title: "Azure, Supabase, IA & Operación",
          subtitle: "Infraestructura Cloud & Soporte",
          description:
            "Responsabilidad completa desde el despliegue hasta la operación diaria: servidores en Microsoft Azure, Supabase y VPS, integrando IA y planes de soporte continuo.",
          points: [
            "Arquitecturas reales en Microsoft Azure & Supabase",
            "Integraciones de IA, agentes y automatización (n8n)",
            "Backups, monitoreo y Care Plans mensuales bajo SLA",
          ],
        },
      ];

  return (
    <section
      id="sobre-mi"
      className="relative z-20 py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto"
    >
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-14">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-tech-500/10 border border-tech-500/20 text-xs font-semibold text-tech-400 uppercase tracking-wider mb-4">
          {isEn ? "Engineering Capabilities" : "Capacidades de Ingeniería"}
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 tracking-tight">
          {isEn ? "From MVP to Production: " : "De MVP a Producción: "}
          <span className="text-gradient">
            {isEn ? "Product, Security & Scale" : "Producto, Seguridad y Escala"}
          </span>
        </h2>
        <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
          {isEn
            ? "Built for product teams that need an autonomous engineer—and for B2B clients that need reliable SaaS, mobile, cloud, and AI systems."
            : "Pensado para equipos tech que buscan un ingeniero autónomo, y para empresas que necesitan SaaS, apps móviles, nube e IA confiables en producción."}
        </p>
      </div>

      {/* Grid of 3 Engineering Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-12">
        {steps.map((step) => (
          <div
            key={step.number}
            className="card p-6 md:p-7 relative flex flex-col justify-between hover:border-tech-500/50 hover:shadow-glow-blue transition-all duration-300 group"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-slate-800 border border-slate-700/80 flex items-center justify-center group-hover:scale-110 transition-transform">
                  {step.icon}
                </div>
                <span className="text-2xl font-mono font-bold text-slate-600 group-hover:text-tech-400 transition-colors">
                  {step.number}
                </span>
              </div>

              <h3 className="text-xl font-bold text-white mb-1 group-hover:text-tech-300 transition-colors">
                {step.title}
              </h3>
              <p className="text-xs font-medium text-slate-400 mb-4 uppercase tracking-wider">
                {step.subtitle}
              </p>

              <p className="text-sm text-slate-300 leading-relaxed mb-6">
                {step.description}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-700/50 space-y-2">
              {step.points.map((pt, pIdx) => (
                <div key={pIdx} className="flex items-start gap-2 text-xs text-slate-300">
                  <CheckCircle2
                    size={14}
                    className="text-tech-400 flex-shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{pt}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Tech Stack Matrix for Fast Recruiter Scanning */}
      <div className="card p-6 md:p-8 mb-12 border-slate-700/60 bg-slate-900/60">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
          <div>
            <h3 className="text-xl font-bold text-white">
              {isEn ? "Core Technical Stack" : "Stack Tecnológico Principal"}
            </h3>
            <p className="text-xs sm:text-sm text-slate-400">
              {isEn
                ? "Production-tested technologies across frontend, mobile, backend, cloud, and AI."
                : "Tecnologías aplicadas en producción entre frontend, mobile, backend, cloud e IA."}
            </p>
          </div>
          <span className="text-xs font-mono text-intelligent-400 px-2.5 py-1 rounded bg-intelligent-500/10 border border-intelligent-500/20 w-fit">
            {isEn ? "Production-Ready" : "En Producción"}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {stackGroups.map((group) => (
            <div
              key={group.id}
              className="p-4 rounded-xl bg-slate-800/50 border border-slate-700/50"
            >
              <h4 className="text-xs font-semibold uppercase tracking-wider text-tech-400 mb-3">
                {group.title}
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md text-xs font-medium bg-slate-900/80 border border-slate-700/60 text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Narrative Callout */}
      <div className="card p-6 md:p-8 bg-gradient-to-r from-slate-900/90 via-slate-800/80 to-slate-900/90 border-tech-500/30">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="max-w-2xl text-center md:text-left">
            <h3 className="text-lg md:text-xl font-bold text-white mb-2">
              {isEn
                ? "Looking for an autonomous Product Engineer or an end-to-end SaaS partner?"
                : "¿Buscas un Product Engineer autónomo o un partner técnico de punta a punta?"}
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              {isEn
                ? "Whether you need to audit and polish a SaaS MVP before beta, or build a mobile & cloud platform on Azure/Supabase with ongoing support, explore my production work below."
                : "Ya sea para auditar y pulir un MVP antes de beta, o para construir tu plataforma SaaS/móvil en Azure y Supabase con soporte continuo, explora los casos reales."}
            </p>
          </div>
          <Link
            href="/portfolio"
            className="btn-primary flex items-center gap-2 text-sm whitespace-nowrap"
          >
            <span>{isEn ? "Explore SaaS & Cloud Work" : "Explorar Proyectos SaaS"}</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
};
