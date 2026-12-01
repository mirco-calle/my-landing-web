"use client";

import { ConsultationForm } from "@/components/consultation/consultation-form";
import TransitionPage from "@/components/TransitionPage";
import { CircleImage } from "@/components/circle-image";
import { useLanguage } from "@/components/language-provider";

export default function ConsultoriaPage() {
  const { locale } = useLanguage();
  const isEn = locale === "en";

  const benefits = isEn
    ? [
        {
          icon: "🛡️",
          title: "MVP & Security Review",
          description:
            "Identify multi-tenant isolation gaps, permission flaws, and backend bottlenecks before beta launch.",
        },
        {
          icon: "☁️",
          title: "Cloud Architecture Plan",
          description:
            "Clear recommendations on Microsoft Azure, Supabase RLS, authentication, and mobile synchronization.",
        },
        {
          icon: "✨",
          title: "UI/UX Polish Roadmap",
          description:
            "Actionable priorities to turn a functional prototype into a reliable, user-ready product.",
        },
        {
          icon: "⚙️",
          title: "Care Plan & Support Scope",
          description:
            "Transparent monthly maintenance, backups, monitoring, and SLA options after launch.",
        },
      ]
    : [
        {
          icon: "🛡️",
          title: "Revisión de MVP & Seguridad",
          description:
            "Detectamos brechas de aislamiento multi-tenant, permisos y cuellos de botella antes de salir a beta.",
        },
        {
          icon: "☁️",
          title: "Plan de Arquitectura Cloud",
          description:
            "Recomendaciones claras sobre Microsoft Azure, Supabase RLS, autenticación y sincronización móvil.",
        },
        {
          icon: "✨",
          title: "Hoja de Ruta UI/UX",
          description:
            "Prioridades concretas para convertir un prototipo funcional en un producto pulido y confiable.",
        },
        {
          icon: "⚙️",
          title: "Alcance de Care Plan & Soporte",
          description:
            "Opciones transparentes de monitoreo, backups, actualizaciones y soporte mensual post-lanzamiento.",
        },
      ];

  return (
    <>
      <TransitionPage />
      <CircleImage />

      <div className="container max-w-4xl mx-auto px-6 pt-36 pb-24">
        <ConsultationForm />

        <section className="mt-16">
          <h2 className="text-2xl font-bold text-center mb-8">
            {isEn
              ? "What You Get in This Technical Call"
              : "¿Qué obtendrás en esta llamada técnica?"}
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {benefits.map((item) => (
              <div key={item.title} className="card p-6">
                <div className="text-3xl mb-3" aria-hidden="true">
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                <p className="text-sm text-slate-300">{item.description}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
