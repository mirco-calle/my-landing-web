"use client";

import { useRef, useState } from "react";
import { CheckCircle, AlertCircle, Mail, MessageCircle } from "lucide-react";
import { useLanguage } from "@/components/language-provider";

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  website: string; // Honeypot field
}

interface FormStatus {
  type: "idle" | "loading" | "success" | "error" | "fallback";
  message?: string;
}

type FieldKey = "name" | "email" | "phone" | "subject" | "message";

export const ContactForm = () => {
  const { locale } = useLanguage();
  const isEn = locale === "en";

  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    website: "",
  });

  const [status, setStatus] = useState<FormStatus>({ type: "idle" });
  const [errors, setErrors] = useState<Partial<Record<FieldKey, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<FieldKey, boolean>>>({});

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const subjectRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const validateField = (field: FieldKey, value: string): string | undefined => {
    const trimmed = value.trim();
    switch (field) {
      case "name":
        if (!trimmed) {
          return isEn ? "Please enter your full name." : "Ingresa tu nombre completo.";
        }
        return undefined;
      case "email":
        if (!trimmed) {
          return isEn ? "Please enter your email address." : "Ingresa tu correo electrónico.";
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
          return isEn
            ? "Enter an email address in the format you@company.com."
            : "Ingresa un correo con formato nombre@empresa.com.";
        }
        return undefined;
      case "phone":
        if (trimmed && !/^\+?[\d\s\-()]{7,}$/.test(trimmed)) {
          return isEn
            ? "Enter a valid phone number (e.g. +1 555 123 4567)."
            : "Ingresa un número válido (ej. +591 63136673).";
        }
        return undefined;
      case "subject":
        if (!trimmed) {
          return isEn ? "Please enter a subject." : "Ingresa un asunto.";
        }
        return undefined;
      case "message":
        if (!trimmed || trimmed.length < 10) {
          return isEn
            ? "Please write at least 10 characters about your role or project."
            : "Escribe al menos 10 caracteres sobre tu proyecto o vacante.";
        }
        return undefined;
    }
  };

  const validateAll = (): boolean => {
    const fields: FieldKey[] = ["name", "email", "phone", "subject", "message"];
    const nextErrors: Partial<Record<FieldKey, string>> = {};
    let firstInvalidField: FieldKey | null = null;

    for (const field of fields) {
      const err = validateField(field, formData[field]);
      if (err) {
        nextErrors[field] = err;
        if (!firstInvalidField) firstInvalidField = field;
      }
    }

    setErrors(nextErrors);
    setTouched({ name: true, email: true, phone: true, subject: true, message: true });

    if (firstInvalidField) {
      const refMap = {
        name: nameRef,
        email: emailRef,
        phone: phoneRef,
        subject: subjectRef,
        message: messageRef,
      };
      refMap[firstInvalidField].current?.focus();
      return false;
    }

    return true;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (name !== "website") {
      const key = name as FieldKey;
      // Clear resolved error immediately on input without throwing premature errors while typing
      if (errors[key] && !validateField(key, value)) {
        setErrors((prev) => ({ ...prev, [key]: undefined }));
      }
    }
  };

  const handleBlur = (field: FieldKey) => {
    if (!formData[field] && !touched[field]) return;
    setTouched((prev) => ({ ...prev, [field]: true }));
    const err = validateField(field, formData[field]);
    setErrors((prev) => ({ ...prev, [field]: err }));
  };

  const buildMailtoHref = () => {
    const bodyText = `${formData.message}\n\n---\n${formData.name} (${formData.email}${
      formData.phone ? ` · ${formData.phone}` : ""
    })`;
    return `mailto:mirkex.guitar@gmail.com?subject=${encodeURIComponent(
      formData.subject || "SaaS & Product Engineering Inquiry"
    )}&body=${encodeURIComponent(bodyText)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateAll()) {
      setStatus({
        type: "error",
        message: isEn
          ? "Please review the highlighted fields before sending."
          : "Revisa los campos marcados antes de enviar.",
      });
      return;
    }

    setStatus({ type: "loading" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok && data.ok) {
        setStatus({
          type: "success",
          message: isEn
            ? "Message received! I will reply within 24 hours."
            : "¡Mensaje enviado! Te responderé en menos de 24 horas.",
        });
        setFormData({
          name: "",
          email: "",
          phone: "",
          subject: "",
          message: "",
          website: "",
        });
        setErrors({});
        setTouched({});
        return;
      }

      if (data.fallbackMailto) {
        setStatus({
          type: "fallback",
          message: isEn
            ? "Direct email API is not configured in this environment. Send your pre-filled message directly via email or WhatsApp below:"
            : "El envío directo por API no está activado en este entorno. Envía tu mensaje pre-llenado directamente por correo o WhatsApp:",
        });
        return;
      }

      setStatus({
        type: "error",
        message: isEn
          ? "Could not send your message. Please try again or use direct email."
          : "No se pudo enviar el mensaje. Intenta nuevamente o usa el correo directo.",
      });
    } catch {
      setStatus({
        type: "fallback",
        message: isEn
          ? "Network issue while submitting. You can send your pre-filled message directly via email or WhatsApp:"
          : "Ocurrió un problema de red. Puedes enviar tu mensaje pre-llenado directamente por correo o WhatsApp:",
      });
    }
  };

  if (status.type === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="card p-6 md:p-8 text-center max-w-2xl mx-auto border-l-4 border-l-intelligent-500"
      >
        <CheckCircle size={48} className="mx-auto mb-4 text-intelligent-500" aria-hidden="true" />
        <h3 className="text-2xl md:text-3xl font-bold mb-3">
          {isEn ? "Message Sent!" : "¡Mensaje Enviado!"}
        </h3>
        <p className="text-slate-300 text-base md:text-lg">{status.message}</p>
        <button
          type="button"
          onClick={() => setStatus({ type: "idle" })}
          className="btn-secondary mt-6 text-sm"
        >
          {isEn ? "Send another message" : "Enviar otro mensaje"}
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby="contact-form-heading"
      className="card p-6 md:p-8 max-w-2xl mx-auto"
    >
      {/* Accessible Honeypot */}
      <div className="visually-hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          type="text"
          id="website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={formData.website}
          onChange={handleChange}
        />
      </div>

      {/* Name */}
      <div className="mb-5">
        <label htmlFor="name" className="block text-sm font-semibold mb-2">
          {isEn ? "Full Name" : "Nombre Completo"} <span aria-hidden="true">*</span>
        </label>
        <input
          ref={nameRef}
          type="text"
          id="name"
          name="name"
          required
          autoComplete="name"
          enterKeyHint="next"
          value={formData.name}
          onChange={handleChange}
          onBlur={() => handleBlur("name")}
          aria-invalid={errors.name ? "true" : "false"}
          aria-describedby={errors.name ? "name-error" : undefined}
          placeholder={isEn ? "Your name" : "Tu nombre"}
          className={`w-full px-4 py-3 text-base min-h-[48px] bg-slate-700/50 border rounded-lg transition-colors text-white placeholder:text-slate-400 ${
            errors.name
              ? "border-red-500/70"
              : "border-slate-600/60 focus:border-tech-500"
          }`}
        />
        {errors.name && (
          <p id="name-error" className="text-red-400 text-sm mt-1.5 flex items-center gap-1.5">
            <AlertCircle size={15} aria-hidden="true" />
            <span>{errors.name}</span>
          </p>
        )}
      </div>

      {/* Email */}
      <div className="mb-5">
        <label htmlFor="email" className="block text-sm font-semibold mb-2">
          {isEn ? "Work Email" : "Correo Electrónico"} <span aria-hidden="true">*</span>
        </label>
        <input
          ref={emailRef}
          type="email"
          id="email"
          name="email"
          required
          autoComplete="email"
          autoCorrect="off"
          autoCapitalize="none"
          spellCheck={false}
          enterKeyHint="next"
          value={formData.email}
          onChange={handleChange}
          onBlur={() => handleBlur("email")}
          aria-invalid={errors.email ? "true" : "false"}
          aria-describedby={errors.email ? "email-error" : undefined}
          placeholder="you@company.com"
          className={`w-full px-4 py-3 text-base min-h-[48px] bg-slate-700/50 border rounded-lg transition-colors text-white placeholder:text-slate-400 ${
            errors.email
              ? "border-red-500/70"
              : "border-slate-600/60 focus:border-tech-500"
          }`}
        />
        {errors.email && (
          <p id="email-error" className="text-red-400 text-sm mt-1.5 flex items-center gap-1.5">
            <AlertCircle size={15} aria-hidden="true" />
            <span>{errors.email}</span>
          </p>
        )}
      </div>

      {/* Phone */}
      <div className="mb-5">
        <label htmlFor="phone" className="block text-sm font-semibold mb-2">
          {isEn ? "Phone / WhatsApp (Optional)" : "Teléfono / WhatsApp (Opcional)"}
        </label>
        <input
          ref={phoneRef}
          type="tel"
          id="phone"
          name="phone"
          autoComplete="tel"
          inputMode="tel"
          enterKeyHint="next"
          value={formData.phone}
          onChange={handleChange}
          onBlur={() => handleBlur("phone")}
          aria-invalid={errors.phone ? "true" : "false"}
          aria-describedby={errors.phone ? "phone-error" : undefined}
          placeholder="+1 555 000 0000"
          className={`w-full px-4 py-3 text-base min-h-[48px] bg-slate-700/50 border rounded-lg transition-colors text-white placeholder:text-slate-400 ${
            errors.phone
              ? "border-red-500/70"
              : "border-slate-600/60 focus:border-tech-500"
          }`}
        />
        {errors.phone && (
          <p id="phone-error" className="text-red-400 text-sm mt-1.5 flex items-center gap-1.5">
            <AlertCircle size={15} aria-hidden="true" />
            <span>{errors.phone}</span>
          </p>
        )}
      </div>

      {/* Subject */}
      <div className="mb-5">
        <label htmlFor="subject" className="block text-sm font-semibold mb-2">
          {isEn ? "Subject" : "Asunto"} <span aria-hidden="true">*</span>
        </label>
        <input
          ref={subjectRef}
          type="text"
          id="subject"
          name="subject"
          required
          enterKeyHint="next"
          value={formData.subject}
          onChange={handleChange}
          onBlur={() => handleBlur("subject")}
          aria-invalid={errors.subject ? "true" : "false"}
          aria-describedby={errors.subject ? "subject-error" : undefined}
          placeholder={
            isEn
              ? "e.g., Remote Product Engineer Role / SaaS MVP / Azure & Supabase"
              : "Ej: Posición Remota / Desarrollo SaaS / App Mobile + Azure & Supabase"
          }
          className={`w-full px-4 py-3 text-base min-h-[48px] bg-slate-700/50 border rounded-lg transition-colors text-white placeholder:text-slate-400 ${
            errors.subject
              ? "border-red-500/70"
              : "border-slate-600/60 focus:border-tech-500"
          }`}
        />
        {errors.subject && (
          <p id="subject-error" className="text-red-400 text-sm mt-1.5 flex items-center gap-1.5">
            <AlertCircle size={15} aria-hidden="true" />
            <span>{errors.subject}</span>
          </p>
        )}
      </div>

      {/* Message */}
      <div className="mb-6">
        <label htmlFor="message" className="block text-sm font-semibold mb-2">
          {isEn ? "Message" : "Mensaje"} <span aria-hidden="true">*</span>
        </label>
        <textarea
          ref={messageRef}
          id="message"
          name="message"
          required
          rows={5}
          value={formData.message}
          onChange={handleChange}
          onBlur={() => handleBlur("message")}
          aria-invalid={errors.message ? "true" : "false"}
          aria-describedby={errors.message ? "message-error" : undefined}
          placeholder={
            isEn
              ? "Share details about the role, timeline, stack, or product scope..."
              : "Cuéntame sobre la vacante, stack, alcance del SaaS/app o plan de soporte..."
          }
          className={`w-full px-4 py-3 text-base bg-slate-700/50 border rounded-lg transition-colors text-white placeholder:text-slate-400 ${
            errors.message
              ? "border-red-500/70"
              : "border-slate-600/60 focus:border-tech-500"
          }`}
        />
        {errors.message && (
          <p id="message-error" className="text-red-400 text-sm mt-1.5 flex items-center gap-1.5">
            <AlertCircle size={15} aria-hidden="true" />
            <span>{errors.message}</span>
          </p>
        )}
      </div>

      {/* Error / Mailto Fallback Status */}
      {status.type === "error" && status.message && (
        <div
          role="alert"
          className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-lg flex items-center gap-2 text-red-400"
        >
          <AlertCircle size={18} aria-hidden="true" />
          <p className="text-sm">{status.message}</p>
        </div>
      )}

      {status.type === "fallback" && status.message && (
        <div
          role="status"
          aria-live="polite"
          className="mb-6 p-4 bg-slate-800 border border-tech-500/40 rounded-lg space-y-3"
        >
          <p className="text-sm text-slate-200">{status.message}</p>
          <div className="flex flex-col sm:flex-row gap-2.5">
            <a
              href={buildMailtoHref()}
              className="btn-primary text-xs sm:text-sm py-2.5 px-4 inline-flex items-center justify-center gap-2"
            >
              <Mail size={16} aria-hidden="true" />
              <span>{isEn ? "Open Email Client" : "Enviar por Email"}</span>
            </a>
            <a
              href="https://wa.link/epmdlm"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary text-xs sm:text-sm py-2.5 px-4 inline-flex items-center justify-center gap-2"
            >
              <MessageCircle size={16} aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      )}

      {/* Submit button */}
      <button
        type="submit"
        disabled={status.type === "loading"}
        className="w-full btn-primary min-h-[48px] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {status.type === "loading" ? (
          <>
            <div
              className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"
              aria-hidden="true"
            />
            <span>{isEn ? "Sending..." : "Enviando..."}</span>
          </>
        ) : (
          <span>{isEn ? "Send Message" : "Enviar Mensaje"}</span>
        )}
      </button>

      <p className="text-xs text-slate-400 text-center mt-4">
        {isEn
          ? "* Required fields. Your email is only used to reply to your inquiry."
          : "* Campos requeridos. Tu correo solo se usará para responder tu consulta."}
      </p>
    </form>
  );
};
