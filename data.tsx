import { StaticImageData } from "next/image";
import {
  BookText,
  HomeIcon,
  Linkedin,
  Github,
  Rocket,
  ContactRound,
  Layers,
  Smartphone,
  Bot,
  ShieldCheck,
  ServerCog,
} from "lucide-react";
import { Locale } from "@/components/language-provider";

import hpressPresupuestos from "@/assets/hpres_portafolio/presupuestos.png";
import hpressComputos from "@/assets/hpres_portafolio/computos.png";
import hpressCurvaS from "@/assets/hpres_portafolio/curva s.png";
import hpressAgente from "@/assets/hpres_portafolio/agente.png";
import loveArtImage3 from "@/assets/loveARt_portafolio/image-3.png";
import digiCardImage1 from "@/assets/DigiCard_portafolio/1.png";
import digiCardImage2 from "@/assets/DigiCard_portafolio/2.png";
import digiCardImage3 from "@/assets/DigiCard_portafolio/3.png";
import digiCardImage4 from "@/assets/DigiCard_portafolio/4.png";
import digiCardImage5 from "@/assets/DigiCard_portafolio/5.png";
import digiCardImage6 from "@/assets/DigiCard_portafolio/6.png";
import digiCardImage7 from "@/assets/DigiCard_portafolio/7.png";
import webPageImage1 from "@/assets/paginaweb_portafolio/image-1.jpg";

export const socialNetworks = [
  {
    id: 1,
    name: "LinkedIn",
    logo: <Linkedin size={22} strokeWidth={1.75} aria-hidden="true" />,
    src: "https://www.linkedin.com/in/mirco-calle",
  },
  {
    id: 2,
    name: "GitHub",
    logo: <Github size={22} strokeWidth={1.75} aria-hidden="true" />,
    src: "https://github.com/mirco-calle",
  },
];

export const getItemsNavbar = (locale: Locale) => [
  {
    id: 1,
    title: locale === "en" ? "Home" : "Inicio",
    icon: <HomeIcon size={22} color="#fff" strokeWidth={1.6} aria-hidden="true" />,
    link: "/",
  },
  {
    id: 2,
    title: locale === "en" ? "Projects" : "Proyectos",
    icon: <BookText size={22} color="#fff" strokeWidth={1.6} aria-hidden="true" />,
    link: "/portfolio",
  },
  {
    id: 3,
    title: locale === "en" ? "Services" : "Servicios",
    icon: <Rocket size={22} color="#fff" strokeWidth={1.6} aria-hidden="true" />,
    link: "/services",
  },
  {
    id: 4,
    title: locale === "en" ? "Contact" : "Contacto",
    icon: <ContactRound size={22} color="#fff" strokeWidth={1.6} aria-hidden="true" />,
    link: "/contact",
  },
];

export const itemsNavbar = getItemsNavbar("es");

export interface TechStackGroup {
  id: string;
  title: string;
  items: string[];
}

export const getTechStackGroups = (locale: Locale): TechStackGroup[] => [
  {
    id: "frontend-mobile",
    title: locale === "en" ? "Frontend & Mobile" : "Frontend & Mobile",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "Mobile Apps",
      "Tailwind CSS",
      "HeroUI / UI Systems",
    ],
  },
  {
    id: "backend-security",
    title:
      locale === "en"
        ? "Backend & Multi-Tenant Security"
        : "Backend & Seguridad Multi-Tenant",
    items: [
      "Python / Django DRF",
      "Node.js / Next APIs",
      "REST APIs",
      "RBAC & Tenant Isolation",
      "PostgreSQL & RLS",
      "OAuth / Webhooks",
    ],
  },
  {
    id: "cloud-ops",
    title:
      locale === "en"
        ? "Cloud, Infrastructure & Ops"
        : "Cloud, Infraestructura & Operación",
    items: [
      "Microsoft Azure",
      "Supabase",
      "Docker & Linux VPS",
      "Railway / Netlify",
      "Backups & Monitoring",
      "CI/CD & Production Support",
    ],
  },
  {
    id: "ai-automation",
    title: locale === "en" ? "AI & Automation" : "IA & Automatización",
    items: [
      "LLM Integrations",
      "AI Workflows & Agents",
      "n8n",
      "CRM / API Sync",
      "Event Pipelines",
    ],
  },
];

export const getServiceData = (locale: Locale) =>
  locale === "en"
    ? [
        {
          icon: <Layers size={34} aria-hidden="true" />,
          title: "Multi-Tenant SaaS Engineering",
          description:
            "End-to-end SaaS platforms built with React/Next.js, TypeScript, and Django/PostgreSQL—featuring tenant data isolation, role-based access control, and server-side financial integrity.",
          category: "SaaS Architecture",
        },
        {
          icon: <Smartphone size={34} aria-hidden="true" />,
          title: "Mobile Apps & Azure / Supabase Backends",
          description:
            "Production mobile and web applications backed by Microsoft Azure and Supabase (Auth, PostgreSQL Row-Level Security, Storage, and scalable REST APIs).",
          category: "Mobile & Cloud",
        },
        {
          icon: <ShieldCheck size={34} aria-hidden="true" />,
          title: "MVP Audit, Security & UI/UX Polish",
          description:
            "Technical evaluation of early-stage MVPs before beta launch: closing multi-tenant security gaps, refactoring brittle flows, and upgrading UI/UX consistency.",
          category: "Beta Readiness",
        },
        {
          icon: <Bot size={34} aria-hidden="true" />,
          title: "Applied AI & Workflow Automation",
          description:
            "Practical LLM integrations, intelligent assistants, and automated data pipelines with n8n, webhooks, and third-party business APIs.",
          category: "AI & Integrations",
        },
        {
          icon: <ServerCog size={34} aria-hidden="true" />,
          title: "Managed Cloud & Support Care Plans",
          description:
            "Post-launch reliability for B2B products: server & database administration on Azure, Supabase, or VPS, automated backups, dependency updates, and monthly support retainers.",
          category: "Production Ops",
        },
      ]
    : [
        {
          icon: <Layers size={34} aria-hidden="true" />,
          title: "Desarrollo SaaS Multi-Tenant",
          description:
            "Plataformas SaaS de punta a punta con React/Next.js, TypeScript y Django/PostgreSQL: aislamiento estricto de datos por cliente, control de roles (RBAC) y lógica crítica protegida en backend.",
          category: "Arquitectura SaaS",
        },
        {
          icon: <Smartphone size={34} aria-hidden="true" />,
          title: "Apps Móviles & Backends en Azure / Supabase",
          description:
            "Aplicaciones móviles y web conectadas a infraestructura real en Microsoft Azure y Supabase (Auth, PostgreSQL con Row-Level Security, Storage y APIs escalables).",
          category: "Mobile & Cloud",
        },
        {
          icon: <ShieldCheck size={34} aria-hidden="true" />,
          title: "Auditoría de MVP, Seguridad & Pulido UI/UX",
          description:
            "Evaluación técnica de MVPs antes de lanzar a beta: detección de brechas de seguridad multi-tenant, refactorización de cuellos de botella y mejora integral de experiencia frontend.",
          category: "Beta Readiness",
        },
        {
          icon: <Bot size={34} aria-hidden="true" />,
          title: "Integraciones de IA & Automatización",
          description:
            "Integración práctica de modelos de IA, asistentes y flujos automatizados con n8n, webhooks y APIs empresariales para eliminar trabajo manual.",
          category: "IA & Integraciones",
        },
        {
          icon: <ServerCog size={34} aria-hidden="true" />,
          title: "Operación Cloud & Care Plans de Soporte",
          description:
            "Continuidad operativa para clientes B2B: administración en Azure, Supabase o VPS, copias de seguridad verificadas, monitoreo, actualizaciones y soporte mensual bajo alcance claro.",
          category: "Operación & Soporte",
        },
      ];

export const serviceData = getServiceData("es");

export type PortfolioImageSource = string | StaticImageData;

export type PortfolioCategory = "saas" | "mobile-cloud" | "ai-automation" | "web";

export interface PortfolioProject {
  id: number;
  title: string;
  subtitle?: string;
  category: PortfolioCategory;
  categoryLabel: string;
  image?: PortfolioImageSource;
  images: PortfolioImageSource[];
  urlGithub: string;
  urlDemo: string;
  demoLabel?: string;
  description: string;
  tags: string[];
  featured?: boolean;
  isPrivateClient?: boolean;
  highlights?: string[];
}

export const getPortfolioProjects = (locale: Locale): PortfolioProject[] =>
  locale === "en"
    ? [
        {
          id: 1,
          title: "HPress — Multi-Tenant B2B Costing SaaS",
          subtitle: "Multi-Tenant Architecture · FinOps & Catalog Engine",
          category: "saas",
          categoryLabel: "SaaS Multi-Tenant",
          images: [
            hpressPresupuestos,
            hpressComputos,
            hpressCurvaS,
            hpressAgente,
          ],
          urlGithub: "https://github.com/mirco-calle/Hpress_portafolio",
          urlDemo: "https://hpress.netlify.app/",
          demoLabel: "Live Demo",
          description:
            "Production multi-tenant SaaS platform enabling organizations to clone resources from a global master catalog into isolated company workspaces, manage complex cost breakdowns, and enforce backend financial accuracy.",
          tags: [
            "React",
            "TypeScript",
            "Django DRF",
            "PostgreSQL",
            "Multi-Tenant",
            "RBAC",
          ],
          featured: true,
          highlights: [
            "Tenant isolation & custom object-level permissions (IsGlobalOrOwnCompany)",
            "Server-side Decimal financial engine preventing client-side tampering",
            "Service-layer catalog cloning & modular frontend custom hooks",
          ],
        },
        {
          id: 2,
          title: "DigiCard — Multi-Tenant Digital Platform",
          subtitle: "Tenant Isolation · Admin Panels & REST APIs",
          category: "saas",
          categoryLabel: "SaaS Platform",
          images: [
            digiCardImage1,
            digiCardImage2,
            digiCardImage3,
            digiCardImage4,
            digiCardImage5,
            digiCardImage6,
            digiCardImage7,
          ],
          urlGithub: "https://github.com/mirco-calle/DigiCard_Portafolio",
          urlDemo: "https://digicardbo.netlify.app/",
          demoLabel: "Live Demo",
          description:
            "Multi-tenant SaaS architecture built for independent client workspaces, featuring strict per-tenant data partitioning, dedicated administrative consoles, and real-time operational reporting.",
          tags: [
            "SaaS Multi-Tenant",
            "Full Stack",
            "REST APIs",
            "PostgreSQL",
            "Admin UI",
          ],
          featured: true,
          highlights: [
            "Strict multi-tenant workspace separation and role boundaries",
            "Independent admin dashboards with responsive UI components",
          ],
        },
        {
          id: 3,
          title: "Client SaaS & Mobile Ecosystem (Azure + Supabase)",
          subtitle: "Mobile + Cloud Backend + AI Workflows + Care Plan",
          category: "mobile-cloud",
          categoryLabel: "Mobile & Cloud (NDA)",
          images: [loveArtImage3],
          urlGithub: "#!",
          urlDemo: "#!",
          description:
            "End-to-end delivery of client-facing SaaS and mobile applications backed by Microsoft Azure services and Supabase (Auth, PostgreSQL with Row-Level Security, Storage), AI-assisted workflows, and ongoing production support.",
          tags: [
            "Microsoft Azure",
            "Supabase",
            "Mobile App",
            "PostgreSQL RLS",
            "AI Integrations",
            "Production Ops",
          ],
          featured: true,
          isPrivateClient: true,
          highlights: [
            "Client-owned cloud infrastructure on Azure & Supabase with RLS security",
            "Mobile + Web synchronization, AI workflow automation & API integrations",
            "Operated under structured Care Plan (monitoring, backups & updates)",
          ],
        },
        {
          id: 4,
          title: "LoveArt — Interactive Media & 3D Platform",
          subtitle: "Multimedia Asset Management · Client Application",
          category: "ai-automation",
          categoryLabel: "Multimedia & 3D",
          images: [loveArtImage3],
          urlGithub: "https://github.com/mirco-calle/loveARt-web",
          urlDemo: "https://loveartweb.netlify.app/",
          demoLabel: "Live Demo",
          description:
            "Application and web portal engineered to manage, package, and deploy interactive audiovisual and 3D experiences—handling large media assets, local caching validation, and real-time playback reliability.",
          tags: [
            "Multimedia",
            "3D Assets",
            "Desktop / Web",
            "Asset Caching",
            "Interactive UI",
          ],
          highlights: [
            "Validated media asset caching & resilient async download handling",
            "Structured separation between UI layer and media/rendering controllers",
          ],
        },
        {
          id: 5,
          title: "High-Performance Responsive Web UI",
          subtitle: "Next.js · Tailwind CSS · Conversion-Focused UX",
          category: "web",
          categoryLabel: "Frontend & UI/UX",
          images: [webPageImage1],
          urlGithub: "https://github.com/mirco-calle/RestaurantPageByMirco.git",
          urlDemo: "https://pizza-page-by-mircodev.netlify.app/",
          demoLabel: "Live Demo",
          description:
            "Responsive frontend implementation focused on visual polish, fluid animations, mobile-first navigation, and fast load performance.",
          tags: ["Next.js", "React", "Tailwind CSS", "Responsive UI"],
        },
      ]
    : [
        {
          id: 1,
          title: "HPress — SaaS Multi-Tenant de Presupuestos y Gestión",
          subtitle: "Arquitectura Multi-Tenant · Motor Financiero & Catálogos",
          category: "saas",
          categoryLabel: "SaaS Multi-Tenant",
          images: [
            hpressPresupuestos,
            hpressComputos,
            hpressCurvaS,
            hpressAgente,
          ],
          urlGithub: "https://github.com/mirco-calle/Hpress_portafolio",
          urlDemo: "https://hpress.netlify.app/",
          demoLabel: "Ver Demo",
          description:
            "Plataforma SaaS multi-tenant en producción que permite a empresas clonar recursos desde un catálogo maestro global hacia espacios aislados, con control estricto de permisos y cálculo financiero en backend.",
          tags: [
            "React",
            "TypeScript",
            "Django DRF",
            "PostgreSQL",
            "Multi-Tenant",
            "RBAC",
          ],
          featured: true,
          highlights: [
            "Aislamiento por empresa y permisos granulares (IsGlobalOrOwnCompany)",
            "Cálculos monetarios en backend con DecimalField para integridad total",
            "Clonación en capa de servicios y lógica desacoplada en Custom Hooks",
          ],
        },
        {
          id: 2,
          title: "DigiCard — Plataforma SaaS Multi-Tenant",
          subtitle: "Aislamiento de Inquilinos · Paneles & APIs REST",
          category: "saas",
          categoryLabel: "SaaS Platform",
          images: [
            digiCardImage1,
            digiCardImage2,
            digiCardImage3,
            digiCardImage4,
            digiCardImage5,
            digiCardImage6,
            digiCardImage7,
          ],
          urlGithub: "https://github.com/mirco-calle/DigiCard_Portafolio",
          urlDemo: "https://digicardbo.netlify.app/",
          demoLabel: "Ver Demo",
          description:
            "Arquitectura SaaS multi-inquilino diseñada para gestionar múltiples organizaciones de forma independiente, con aislamiento seguro de datos, paneles administrativos y reportería operativa.",
          tags: [
            "SaaS Multi-Tenant",
            "Full Stack",
            "APIs REST",
            "PostgreSQL",
            "Admin UI",
          ],
          featured: true,
          highlights: [
            "Separación segura de workspaces y control de acceso por rol",
            "Panel de control responsivo orientado a operación en tiempo real",
          ],
        },
        {
          id: 3,
          title: "Ecosistema SaaS + App Mobile (Azure & Supabase)",
          subtitle: "Mobile + Backend Cloud + IA + Care Plan de Soporte",
          category: "mobile-cloud",
          categoryLabel: "Mobile & Cloud (NDA)",
          images: [loveArtImage3],
          urlGithub: "#!",
          urlDemo: "#!",
          description:
            "Desarrollo y operación de soluciones SaaS y aplicaciones móviles para clientes sobre Microsoft Azure y Supabase (Auth, PostgreSQL con Row-Level Security, Storage), integrando flujos con IA y mantenimiento continuo.",
          tags: [
            "Microsoft Azure",
            "Supabase",
            "App Mobile",
            "PostgreSQL RLS",
            "IA & Webhooks",
            "Care Plan",
          ],
          featured: true,
          isPrivateClient: true,
          highlights: [
            "Infraestructura en Azure & Supabase bajo propiedad del cliente con RLS",
            "Sincronización Mobile/Web, automatizaciones con IA e integraciones API",
            "Operación bajo Care Plan mensual: monitoreo, backups y evolución",
          ],
        },
        {
          id: 4,
          title: "LoveArt — Plataforma Multimedia & Assets 3D",
          subtitle: "Gestión de Contenido Multimedia · App Cliente & Web",
          category: "ai-automation",
          categoryLabel: "Multimedia & 3D",
          images: [loveArtImage3],
          urlGithub: "https://github.com/mirco-calle/loveARt-web",
          urlDemo: "https://loveartweb.netlify.app/",
          demoLabel: "Ver Demo",
          description:
            "Sistema de gestión y despliegue de experiencias audiovisuales e interactivas en 3D, con manejo robusto de caché local, validación de archivos multimedia y separación limpia entre interfaz y controladores.",
          tags: [
            "Multimedia",
            "Assets 3D",
            "Desktop / Web",
            "Caché & Storage",
            "UI Interactiva",
          ],
          highlights: [
            "Validación de caché local y manejo resiliente de descargas asíncronas",
            "Separación estricta entre capa UI y controladores de reproducción",
          ],
        },
        {
          id: 5,
          title: "Interfaz Web Moderna & Alta Conversión",
          subtitle: "Next.js · Tailwind CSS · UX Responsiva",
          category: "web",
          categoryLabel: "Frontend & UI/UX",
          images: [webPageImage1],
          urlGithub: "https://github.com/mirco-calle/RestaurantPageByMirco.git",
          urlDemo: "https://pizza-page-by-mircodev.netlify.app/",
          demoLabel: "Ver Demo",
          description:
            "Desarrollo frontend enfocado en estética moderna, rendimiento, animaciones suaves y experiencia optimizada para dispositivos móviles y escritorio.",
          tags: ["Next.js", "React", "Tailwind CSS", "Responsive UI"],
        },
      ];

export const dataPortfolio = getPortfolioProjects("es");

// ==================== CONTACT PAGE DATA ====================

export const getContactInfo = (locale: Locale) => [
  {
    id: 1,
    icon: "📧",
    label: "Email",
    value: "mirkex.guitar@gmail.com",
    description:
      locale === "en" ? "Direct email for roles & projects" : "Correo directo para entrevistas o proyectos",
    link: "mailto:mirkex.guitar@gmail.com",
  },
  {
    id: 2,
    icon: "📱",
    label: "WhatsApp",
    value: "+591 63136673",
    description:
      locale === "en" ? "Fast coordination & quick calls" : "Coordinación ágil por WhatsApp",
    link: "https://wa.link/epmdlm",
  },
  {
    id: 3,
    icon: "⏱️",
    label: locale === "en" ? "Response Time" : "Respuesta",
    value: locale === "en" ? "< 24 hours" : "Menos de 24h",
    description:
      locale === "en" ? "Async-friendly remote workflow" : "Trabajo remoto ágil y asíncrono",
    link: "#",
  },
  {
    id: 4,
    icon: "🌎",
    label: locale === "en" ? "Timezone" : "Zona Horaria",
    value: "UTC-4 (BOT)",
    description:
      locale === "en"
        ? "La Paz, Bolivia · Overlap with US & EU"
        : "La Paz, Bolivia · Solapamiento con US & EU",
    link: "#",
  },
];

export const dataContactInfo = getContactInfo("es");

export const getContactSocial = (locale: Locale) => [
  {
    id: 1,
    name: "LinkedIn",
    icon: "🔗",
    url: "https://www.linkedin.com/in/mirco-calle",
    description:
      locale === "en"
        ? "Experience, background & direct recruiter messages"
        : "Perfil profesional, experiencia y contacto directo",
  },
  {
    id: 2,
    name: "GitHub",
    icon: "💻",
    url: "https://github.com/mirco-calle",
    description:
      locale === "en"
        ? "Open repositories, SaaS codebases & architecture"
        : "Repositorios públicos, SaaS y código fuente",
  },
  {
    id: 3,
    name: "YouTube",
    icon: "▶️",
    url: "https://youtube.com/@mircodev",
    description:
      locale === "en"
        ? "Automation & technical walkthroughs"
        : "Tutoriales técnicos y automatización",
  },
];

export const dataContactSocial = getContactSocial("es");

export const getContactFAQ = (locale: Locale) =>
  locale === "en"
    ? [
        {
          id: 1,
          question: "Are you available for remote roles or hourly freelance contracts?",
          answer:
            "Yes. I work 100% remotely from Bolivia (UTC-4) with strong daily overlap across US (EST/PST) and European morning/afternoon hours—ideal for product teams, early-stage startups, and platforms like Braintrust.",
        },
        {
          id: 2,
          question: "What is your core stack for SaaS and Mobile projects?",
          answer:
            "On the frontend and mobile side I build with React, Next.js, TypeScript, and modern UI systems (Tailwind / HeroUI). On the backend and cloud side I work with Python (Django DRF), Node.js, PostgreSQL, Supabase (Auth/RLS), and Microsoft Azure.",
        },
        {
          id: 3,
          question: "Can you audit and polish an existing MVP before beta launch?",
          answer:
            "Yes. I regularly review existing codebases to spot multi-tenant security gaps (IDOR, RBAC, tenant isolation), stabilize APIs, refactor brittle frontend flows, and elevate UI/UX so the product is beta-ready.",
        },
        {
          id: 4,
          question: "How do you handle Azure / Supabase hosting ownership for B2B clients?",
          answer:
            "For production SaaS and mobile apps, I recommend deploying Azure and Supabase under the client's own billing account with admin access for operations. That guarantees full data ownership for the client and clean long-term scalability.",
        },
        {
          id: 5,
          question: "What does a monthly Care Plan / Support retainer include?",
          answer:
            "It covers uptime monitoring, automated backups, security patches, dependency/mobile SDK updates, and a fixed monthly bucket of engineering hours for support and minor improvements under clear response-time boundaries.",
        },
      ]
    : [
        {
          id: 1,
          question: "¿Estás disponible para roles remotos o contratos freelance por hora?",
          answer:
            "Sí. Trabajo 100% remoto desde Bolivia (UTC-4), con amplio solapamiento horario con Estados Unidos (EST/PST) y mañanas/tardes de Europa, ideal para startups, equipos de producto y contratos remotos.",
        },
        {
          id: 2,
          question: "¿Cuál es tu stack principal para SaaS y Apps Móviles?",
          answer:
            "En frontend y mobile trabajo con React, Next.js, TypeScript y sistemas de diseño modernos (Tailwind / HeroUI). En backend y nube trabajo con Python (Django DRF), Node.js, PostgreSQL, Supabase (Auth/RLS) y Microsoft Azure.",
        },
        {
          id: 3,
          question: "¿Puedes auditar y pulir un MVP existente antes de lanzar a beta?",
          answer:
            "Sí. Evalúo aplicaciones existentes para detectar brechas de seguridad multi-tenant (fugas entre clientes, RBAC, validación en backend), estabilizar APIs y mejorar la experiencia UI/UX para dejar el producto listo para usuarios reales.",
        },
        {
          id: 4,
          question: "¿Cómo manejas las cuentas de Azure y Supabase con clientes B2B?",
          answer:
            "En proyectos SaaS y apps móviles serias recomiendo configurar Azure y Supabase a nombre y facturación del cliente, manteniéndome como administrador técnico. Así el cliente conserva el 100% de propiedad sobre sus datos e infraestructura.",
        },
        {
          id: 5,
          question: "¿Qué incluye un Care Plan mensual de operación y soporte?",
          answer:
            "Incluye monitoreo, copias de seguridad verificadas, parches de seguridad, actualización de dependencias/SDKs móviles y una bolsa mensual fija de horas para soporte y mejoras menores bajo acuerdos claros.",
        },
      ];

export const dataContactFAQ = getContactFAQ("es");
