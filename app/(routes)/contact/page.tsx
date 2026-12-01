"use client";

import TransitionPage from "@/components/TransitionPage";
import { CircleImage } from "@/components/circle-image";
import { ContactForm } from "@/components/contact/contact-form";
import { FAQSection } from "@/components/contact/faq-section";
import { getContactInfo, getContactSocial, getContactFAQ } from "@/data";
import { MessageCircle, Clock, ExternalLink } from "lucide-react";
import { useLanguage } from "@/components/language-provider";

const ContactPage = () => {
  const { locale } = useLanguage();
  const isEn = locale === "en";
  const contactInfo = getContactInfo(locale);
  const contactSocial = getContactSocial(locale);
  const faqs = getContactFAQ(locale);

  return (
    <>
      <TransitionPage />
      <CircleImage />

      <section className="relative z-10 min-h-fit md:min-h-screen flex items-center pt-40 pb-24 md:py-32">
        <div className="container max-w-6xl mx-auto px-4 md:px-6 lg:px-8">
          {/* Header */}
          <div className="max-w-3xl mx-auto text-center mb-12 md:mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-tech-500/10 border border-tech-500/20 text-xs font-semibold text-tech-400 uppercase tracking-wider mb-4">
              {isEn ? "Contact & Hiring" : "Contacto & Contratación"}
            </div>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4 md:mb-6">
              {isEn ? "Let's Talk About Your " : "Conversemos sobre tu "}
              <span className="text-gradient block">
                {isEn ? "Product or Role" : "Producto o Vacante"}
              </span>
            </h1>
            <p className="text-base md:text-lg text-slate-300 leading-relaxed">
              {isEn
                ? "Reach out for remote Product Engineering roles, SaaS MVP audits, or Mobile & Cloud (Azure / Supabase) projects with ongoing support."
                : "Escríbeme para roles remotos de ingeniería de producto, auditorías de MVP o proyectos SaaS y móviles sobre Azure y Supabase con soporte continuo."}
            </p>
          </div>

          {/* Contact Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-12 md:mb-16">
            {contactInfo.map(({ id, icon, label, value, description, link }) => {
              const isActionable = link && link !== "#";
              const CardContent = (
                <>
                  <div className="text-4xl md:text-5xl mb-3" aria-hidden="true">
                    {icon}
                  </div>
                  <h2 className="font-semibold text-white text-sm md:text-base mb-1">
                    {label}
                  </h2>
                  <p className="text-tech-400 font-semibold text-sm md:text-base mb-2 break-all">
                    {value}
                  </p>
                  <p className="text-slate-400 text-xs md:text-sm">{description}</p>
                  {isActionable && (
                    <div className="mt-3 inline-block text-tech-400 group-hover:translate-x-1 transition-transform">
                      <ExternalLink size={16} aria-hidden="true" />
                    </div>
                  )}
                </>
              );

              return isActionable ? (
                <a
                  key={id}
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card p-5 md:p-6 text-center hover:border-tech-500/50 hover:shadow-glow-blue transition-all duration-300 group cursor-pointer"
                >
                  {CardContent}
                </a>
              ) : (
                <div key={id} className="card p-5 md:p-6 text-center">
                  {CardContent}
                </div>
              );
            })}
          </div>

          {/* Two Column Section: Form + Social */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12 mb-16 md:mb-20">
            <div className="lg:col-span-2">
              <h2
                id="contact-form-heading"
                className="text-2xl md:text-3xl font-bold mb-6 md:mb-8"
              >
                {isEn ? "Send a Direct Message" : "Envíame tu Mensaje"}
              </h2>
              <ContactForm />
            </div>

            <div className="lg:col-span-1">
              <h2 className="text-2xl md:text-3xl font-bold mb-6 md:mb-8">
                {isEn ? "Profiles & Code" : "Perfiles & Código"}
              </h2>
              <div className="space-y-4">
                {contactSocial.map(({ id, name, icon, url, description }) => (
                  <a
                    key={id}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="card p-4 md:p-5 flex items-start gap-4 hover:border-tech-500/50 hover:bg-slate-700/30 transition-all duration-300 group"
                  >
                    <div className="text-2xl flex-shrink-0 mt-1" aria-hidden="true">
                      {icon}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-semibold text-white text-sm md:text-base group-hover:text-tech-400 transition-colors">
                        {name}
                      </h3>
                      <p className="text-slate-400 text-xs md:text-sm leading-relaxed">
                        {description}
                      </p>
                    </div>
                    <ExternalLink
                      size={16}
                      aria-hidden="true"
                      className="flex-shrink-0 text-tech-400 mt-1 group-hover:translate-x-1 transition-transform"
                    />
                  </a>
                ))}
              </div>

              {/* Availability Banner - Consistent UTC-4 Bolivia Timezone */}
              <div className="card p-5 md:p-6 mt-6 md:mt-8 bg-gradient-to-br from-intelligent-500/10 to-tech-500/10 border-l-4 border-l-intelligent-500">
                <div className="flex gap-3">
                  <Clock
                    size={20}
                    aria-hidden="true"
                    className="text-intelligent-400 flex-shrink-0 mt-0.5"
                  />
                  <div>
                    <p className="text-xs md:text-sm font-semibold text-white mb-1">
                      {isEn ? "Remote Availability" : "Disponibilidad Remota"}
                    </p>
                    <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
                      {isEn
                        ? "Mon–Fri, 08:30–18:00 BOT (UTC-4). Full daily overlap with US EST/PST and European morning/afternoon windows."
                        : "Lunes a viernes, 08:30–18:00 BOT (UTC-4). Amplio solapamiento horario con EE. UU. y Europa."}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* FAQ Section */}
          <section aria-labelledby="faq-heading" className="mb-16 md:mb-20">
            <div className="max-w-4xl mx-auto">
              <h2 id="faq-heading" className="text-2xl md:text-3xl font-bold text-center mb-8 md:mb-10">
                {isEn ? "Frequently Asked Questions" : "Preguntas Frecuentes"}
              </h2>
              <FAQSection faqs={faqs} />
            </div>
          </section>

          {/* Final CTA */}
          <section className="max-w-3xl mx-auto text-center mb-8 md:mb-12">
            <div className="card p-6 md:p-10 bg-gradient-to-br from-tech-500/5 to-intelligent-500/5">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                {isEn ? "Need a fast response?" : "¿Necesitas coordinación rápida?"}
              </h2>
              <p className="text-slate-300 mb-6 text-sm md:text-base">
                {isEn
                  ? "Message me directly on WhatsApp or LinkedIn for interview scheduling."
                  : "Escríbeme directo por WhatsApp o LinkedIn para coordinar una llamada."}
              </p>
              <a
                href="https://wa.link/epmdlm"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex items-center gap-2"
              >
                <MessageCircle size={20} aria-hidden="true" />
                <span>{isEn ? "Chat on WhatsApp" : "Chat por WhatsApp"}</span>
              </a>
            </div>
          </section>
        </div>
      </section>
    </>
  );
};

export default ContactPage;
