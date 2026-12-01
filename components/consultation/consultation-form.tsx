"use client";

import { useState } from "react";
import { Calendar, CheckCircle, AlertCircle, Mail } from "lucide-react";
import { useLanguage } from "@/components/language-provider";

interface ConsultationFormData {
  name: string;
  email: string;
  phone: string;
  company: string;
  challenge: string;
}

export const ConsultationForm = () => {
  const { locale } = useLanguage();
  const isEn = locale === "en";

  const [formData, setFormData] = useState<ConsultationFormData>({
    name: "",
    email: "",
    phone: "",
    company: "",
    challenge: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "submitted" | "fallback" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          subject: `Technical Discovery Call${formData.company ? ` - ${formData.company}` : ""}`,
          message: formData.challenge,
        }),
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        setStatus("submitted");
        return;
      }
      if (data.fallbackMailto) {
        setStatus("fallback");
        return;
      }
      setStatus("error");
    } catch {
      setStatus("fallback");
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const mailtoHref = `mailto:mirkex.guitar@gmail.com?subject=${encodeURIComponent(
    `Technical Discovery Call${formData.company ? ` - ${formData.company}` : ""}`
  )}&body=${encodeURIComponent(
    `${formData.challenge}\n\n---\n${formData.name} (${formData.email} · ${formData.phone})`
  )}`;

  if (status === "submitted") {
    return (
      <div role="status" aria-live="polite" className="card p-8 text-center">
        <CheckCircle size={64} className="mx-auto mb-4 text-intelligent-500" aria-hidden="true" />
        <h2 className="text-3xl font-bold mb-4">
          {isEn ? "Request Received!" : "¡Solicitud Recibida!"}
        </h2>
        <p className="text-lg text-slate-300 mb-6">
          {isEn
            ? "I will reply within 24 hours to schedule our technical discovery call."
            : "Te contactaré en menos de 24 horas para coordinar la llamada técnica."}
        </p>
      </div>
    );
  }

  return (
    <div className="card p-8">
      <div className="text-center mb-8">
        <Calendar size={48} className="mx-auto mb-4 text-tech-500" aria-hidden="true" />
        <h1 className="text-3xl font-bold mb-2">
          {isEn
            ? "30-Minute Technical Discovery Call"
            : "Llamada Técnica de Diagnóstico (30 min)"}
        </h1>
        <p className="text-lg text-slate-300">
          {isEn
            ? "Review your SaaS MVP, mobile architecture (Azure/Supabase), AI integrations, or Care Plan needs."
            : "Evaluamos tu MVP SaaS, arquitectura móvil (Azure/Supabase), integraciones de IA o plan de soporte."}
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-4 mb-8">
        <div className="text-center p-4 bg-slate-800/50 rounded-lg">
          <p className="text-2xl font-bold text-tech-400">30 min</p>
          <p className="text-sm text-slate-400">{isEn ? "Focused Audit" : "Diagnóstico"}</p>
        </div>
        <div className="text-center p-4 bg-slate-800/50 rounded-lg">
          <p className="text-2xl font-bold text-tech-400">UTC-4</p>
          <p className="text-sm text-slate-400">{isEn ? "US & EU Overlap" : "Horario US & EU"}</p>
        </div>
        <div className="text-center p-4 bg-slate-800/50 rounded-lg">
          <p className="text-2xl font-bold text-tech-400">Remote</p>
          <p className="text-sm text-slate-400">{isEn ? "Google Meet / Zoom" : "Meet / Zoom"}</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="consult-name" className="block text-sm font-medium mb-1.5">
              {isEn ? "Full Name" : "Nombre Completo"} *
            </label>
            <input
              id="consult-name"
              type="text"
              name="name"
              autoComplete="name"
              placeholder={isEn ? "Your full name" : "Tu nombre completo"}
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 text-base min-h-[48px] bg-slate-700/50 border border-slate-600 rounded-lg focus:border-tech-500 text-white"
            />
          </div>
          <div>
            <label htmlFor="consult-email" className="block text-sm font-medium mb-1.5">
              {isEn ? "Work Email" : "Email"} *
            </label>
            <input
              id="consult-email"
              type="email"
              name="email"
              autoComplete="email"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              placeholder="you@company.com"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 text-base min-h-[48px] bg-slate-700/50 border border-slate-600 rounded-lg focus:border-tech-500 text-white"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="consult-phone" className="block text-sm font-medium mb-1.5">
              {isEn ? "Phone / WhatsApp" : "Teléfono (WhatsApp)"} *
            </label>
            <input
              id="consult-phone"
              type="tel"
              name="phone"
              autoComplete="tel"
              placeholder="+1 555 000 0000"
              value={formData.phone}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 text-base min-h-[48px] bg-slate-700/50 border border-slate-600 rounded-lg focus:border-tech-500 text-white"
            />
          </div>
          <div>
            <label htmlFor="consult-company" className="block text-sm font-medium mb-1.5">
              {isEn ? "Company / Startup" : "Empresa / Startup"}
            </label>
            <input
              id="consult-company"
              type="text"
              name="company"
              autoComplete="organization"
              placeholder={isEn ? "Company name" : "Nombre de tu empresa"}
              value={formData.company}
              onChange={handleChange}
              className="w-full px-4 py-3 text-base min-h-[48px] bg-slate-700/50 border border-slate-600 rounded-lg focus:border-tech-500 text-white"
            />
          </div>
        </div>

        <div>
          <label htmlFor="consult-challenge" className="block text-sm font-medium mb-1.5">
            {isEn ? "Technical Scope or Challenge" : "Desafío Técnico o Alcance"} *
          </label>
          <textarea
            id="consult-challenge"
            name="challenge"
            placeholder={
              isEn
                ? "Describe your MVP, multi-tenant security goals, Azure/Supabase setup, or role..."
                : "Cuéntame sobre tu MVP, seguridad multi-tenant, arquitectura Azure/Supabase o vacante..."
            }
            value={formData.challenge}
            onChange={handleChange}
            required
            minLength={10}
            rows={4}
            className="w-full px-4 py-3 text-base bg-slate-700/50 border border-slate-600 rounded-lg focus:border-tech-500 text-white"
          />
        </div>

        {status === "error" && (
          <div role="alert" className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg flex items-center gap-2 text-red-400 text-sm">
            <AlertCircle size={16} aria-hidden="true" />
            <span>
              {isEn
                ? "Please verify your details and try again."
                : "Verifica los datos e intenta nuevamente."}
            </span>
          </div>
        )}

        {status === "fallback" && (
          <div role="status" aria-live="polite" className="p-4 bg-slate-800 border border-tech-500/40 rounded-lg space-y-2">
            <p className="text-sm text-slate-200">
              {isEn
                ? "Direct API mail is disabled in this environment. Send your request directly:"
                : "El envío por API no está configurado aquí. Envía tu solicitud directo por correo:"}
            </p>
            <a
              href={mailtoHref}
              className="btn-secondary inline-flex items-center gap-2 text-sm py-2 px-4"
            >
              <Mail size={16} aria-hidden="true" />
              <span>{isEn ? "Send via Email" : "Enviar por Email"}</span>
            </a>
          </div>
        )}

        <button
          type="submit"
          disabled={status === "loading"}
          className="w-full btn-primary py-4 text-lg disabled:opacity-50"
        >
          {status === "loading"
            ? isEn
              ? "Sending..."
              : "Enviando..."
            : isEn
            ? "Request Discovery Call"
            : "Solicitar Llamada Técnica"}
        </button>

        <p className="text-xs text-center text-slate-400">
          {isEn
            ? "Your details are strictly used to coordinate this technical call."
            : "Tus datos se usarán únicamente para coordinar esta llamada técnica."}
        </p>
      </form>
    </div>
  );
};
