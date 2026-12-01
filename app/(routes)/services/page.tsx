"use client";

import { AvatarServices } from "@/components/servicesComponent/avatar-services";
import { CircleImage } from "@/components/circle-image";
import { SliderServices } from "@/components/servicesComponent/slider-services";
import TransitionPage from "@/components/TransitionPage";
import { MessageCircle, CheckCircle2, Shield, Briefcase } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/components/language-provider";

const Services = () => {
  const { locale } = useLanguage();
  const isEn = locale === "en";

  return (
    <>
      <TransitionPage />
      <CircleImage />
      <AvatarServices />

      <section className="relative z-10 min-h-screen flex items-center">
        <div className="container max-w-7xl mx-auto px-6 md:px-12 lg:px-20 pt-40 pb-24 md:py-32">
          {/* Header Section */}
          <div className="max-w-4xl mx-auto text-center mb-16 md:mb-20">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-tech-500/10 border border-tech-500/20 text-xs font-semibold text-tech-400 uppercase tracking-wider mb-4">
              {isEn ? "Services & Engagement Models" : "Servicios & Modalidades"}
            </div>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              {isEn ? "Product Engineering & " : "Ingeniería de Producto & "}
              <span className="text-gradient">
                {isEn ? "Cloud Operations" : "Operación Cloud"}
              </span>
            </h1>

            <div className="w-20 h-1 bg-gradient-accent mx-auto mb-8" />

            <p className="text-base md:text-lg text-slate-300 leading-relaxed max-w-3xl mx-auto">
              {isEn ? (
                <>
                  From auditing early-stage <strong className="text-white">Multi-Tenant SaaS MVPs</strong> for beta readiness to shipping <strong className="text-white">Mobile Apps, AI workflows, and Azure / Supabase</strong> infrastructure with ongoing Care Plans.
                </>
              ) : (
                <>
                  Desde auditar y pulir <strong className="text-white">MVPs SaaS Multi-Tenant</strong> antes de salir a beta, hasta desarrollar <strong className="text-white">Apps Móviles, flujos con IA e infraestructura en Azure / Supabase</strong> con Care Plans de soporte continuo.
                </>
              )}
            </p>
          </div>

          {/* Services Slider */}
          <div className="mb-16 md:mb-20">
            <SliderServices />
          </div>

          {/* Two Engagement Models: Remote Product Teams vs B2B Care Plans */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto mb-16 md:mb-20">
            <div className="card p-6 md:p-8 border-tech-500/30">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2.5 rounded-lg bg-tech-500/15 text-tech-400">
                  <Briefcase size={22} aria-hidden="true" />
                </div>
                <h2 className="text-xl font-bold text-white">
                  {isEn
                    ? "For Tech Teams & Startups (Remote)"
                    : "Para Equipos Tech & Startups (Remoto)"}
                </h2>
              </div>
              <p className="text-sm text-slate-300 mb-5 leading-relaxed">
                {isEn
                  ? "Embedded freelance or contract Product Engineer ready to ship features, harden multi-tenant security, and polish UI/UX autonomously."
                  : "Product Engineer remoto (por horas o contrato) para acelerar features, blindar seguridad multi-tenant y elevar el UI/UX del producto."}
              </p>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300">
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-tech-400 mt-0.5 flex-shrink-0" aria-hidden="true" />
                  <span>
                    {isEn
                      ? "MVP security audit (tenant isolation, RBAC, APIs)"
                      : "Auditoría de seguridad MVP (aislamiento, RBAC, APIs)"}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-tech-400 mt-0.5 flex-shrink-0" aria-hidden="true" />
                  <span>
                    {isEn
                      ? "Frontend polish & component architecture (React / Next.js)"
                      : "Pulido UI/UX y arquitectura modular (React / Next.js)"}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-tech-400 mt-0.5 flex-shrink-0" aria-hidden="true" />
                  <span>
                    {isEn
                      ? "Strategic technical recommendations & async-friendly workflow"
                      : "Recomendaciones técnicas estratégicas y comunicación asíncrona"}
                  </span>
                </li>
              </ul>
            </div>

            <div className="card p-6 md:p-8 border-intelligent-500/30">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2.5 rounded-lg bg-intelligent-500/15 text-intelligent-400">
                  <Shield size={22} aria-hidden="true" />
                </div>
                <h2 className="text-xl font-bold text-white">
                  {isEn
                    ? "For B2B Clients (Build + Care Plan)"
                    : "Para Clientes B2B (Desarrollo + Care Plan)"}
                </h2>
              </div>
              <p className="text-sm text-slate-300 mb-5 leading-relaxed">
                {isEn
                  ? "Turnkey SaaS, mobile, and AI builds deployed on client-owned Azure/Supabase accounts, backed by a structured monthly Care Plan."
                  : "Soluciones SaaS, apps móviles e IA desplegadas en cuentas Azure/Supabase del cliente, respaldadas por un Care Plan mensual claro."}
              </p>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300">
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-intelligent-400 mt-0.5 flex-shrink-0" aria-hidden="true" />
                  <span>
                    {isEn
                      ? "Client-owned cloud accounts (Azure, Supabase) with full IP & data control"
                      : "Cuentas cloud a nombre del cliente (Azure / Supabase) y control total"}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-intelligent-400 mt-0.5 flex-shrink-0" aria-hidden="true" />
                  <span>
                    {isEn
                      ? "Uptime monitoring, verified backups & mobile/SDK updates"
                      : "Monitoreo, backups verificados y actualización de SDKs móviles"}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-intelligent-400 mt-0.5 flex-shrink-0" aria-hidden="true" />
                  <span>
                    {isEn
                      ? "Fixed monthly support hours with transparent scope & SLA"
                      : "Bolsa mensual de horas de soporte con alcance y tiempos claros"}
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* CTA Section */}
          <div className="max-w-2xl mx-auto text-center">
            <div className="card p-8 md:p-10 border-tech-500/30">
              <h2 className="text-2xl md:text-3xl font-bold mb-3 text-white">
                {isEn
                  ? "Have an MVP to ship or a role to fill?"
                  : "¿Tienes un MVP por lanzar o una posición técnica abierta?"}
              </h2>
              <p className="text-slate-300 mb-6 text-sm md:text-base">
                {isEn
                  ? "Let's discuss architecture, product roadmap, or remote engineering availability."
                  : "Conversemos sobre arquitectura, alcance técnico o disponibilidad para sumarme a tu equipo."}
              </p>

              <div className="flex flex-col sm:flex-row justify-center gap-3">
                <a
                  href="https://wa.link/epmdlm"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary inline-flex items-center gap-2 justify-center text-sm"
                >
                  <MessageCircle size={18} aria-hidden="true" />
                  <span>{isEn ? "Chat on WhatsApp" : "Contactar por WhatsApp"}</span>
                </a>
                <Link
                  href="/contact"
                  className="btn-secondary inline-flex items-center gap-2 justify-center text-sm"
                >
                  <span>{isEn ? "Send Project / Role Details" : "Enviar Detalles del Proyecto"}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Services;
