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
import moonStudiosHeader from "@/assets/Moon studios web-3D/hader.png";
import moonStudiosPart2 from "@/assets/Moon studios web-3D/parte 2.png";
import moonStudiosPart3 from "@/assets/Moon studios web-3D/part 3.png";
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

export type PortfolioCategory = "saas" | "mobile-cloud" | "ai-automation" | "web" | "3d-web";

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
        title: "HPress — Civil Construction Budgeting & Progress Suite",
        subtitle: "Local-First Desktop (Tauri v2) · GPS Mobile App · Multi-Tenant SaaS",
        category: "saas",
        categoryLabel: "AEC Suite · Multi-Tenant",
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
          "Comprehensive cost-engineering and construction-control ecosystem built across four layers: a 100% offline Desktop workstation (Tauri v2 + Rust + SQLite), a mobile field app (Expo SDK 58) for GPS-verified B-1 progress reports, a multi-tenant Django DRF + PostgreSQL backend, and a React 19 web portal with a live simulator and a Gemini-powered AI Copilot.",
        tags: [
          "React 19",
          "TypeScript",
          "Tauri v2 (Rust)",
          "Expo / React Native",
          "Django DRF",
          "PostgreSQL",
          "SQLite",
          "Gemini AI",
        ],
        featured: true,
        highlights: [
          "Offline-first Desktop engine with portable .hpress projects, snapshot-based SQLite catalog, and strict decimal precision (Decimal.js / i128) for unit price analysis (Phases 1–4), CPM Gantt, and S-Curve",
          "Mobile field app (Expo) with voice dictation, Haversine geofencing, SHA-256 GPS photo verification, and an offline queue with idempotent sync",
          "Schema-based PostgreSQL multitenancy (django-tenants), Google OAuth + OTP via Gmail API, official PDF/Excel exports with live formulas, and AI Copilot",
        ],
      },
      {
        id: 2,
        title: "DigiCard — Multi-Tenant Restaurant SaaS",
        subtitle: "QR Menus · Order Management, Recipes & Inventory",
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
          "Full-stack multi-tenant SaaS platform for restaurants that unifies public QR digital menus, table-based ordering, payments, staff management, and ingredient-level inventory with recipe costing and menu engineering. Built with Django REST Framework, PostgreSQL, React, HeroUI, and AWS S3, it isolates every tenant by organization slug across both the admin console and diner-facing flows.",
        tags: [
          "Multi-Tenant SaaS",
          "Django REST",
          "React + Vite",
          "PostgreSQL",
          "AWS S3",
          "JWT & Google OAuth",
          "Inventory & Costing",
          "Docker",
        ],
        featured: true,
        highlights: [
          "Strict multi-tenant architecture isolating menus, orders, staff, and inventory per restaurant",
          "End-to-end QR ordering flow with live order alerts, payments, and table management",
          "Automated inventory & recipe costing engine with atomic stock deduction and margin analytics",
          "JWT + Google OAuth, AWS S3 WebP media pipeline, and documented Django REST API",
        ],
      },
      {
        id: 3,
        title: "Moon Studios — Interactive 3D Drum School & Studio",
        subtitle: "Astro + Three.js + Web Audio API + Scroll Choreography",
        category: "3d-web",
        categoryLabel: "Interactive 3D Web",
        images: [moonStudiosHeader, moonStudiosPart2, moonStudiosPart3],
        urlGithub: "https://github.com/mirco-calle/moonstudios.github.io",
        urlDemo: "https://moonstudios.mircodev.com/",
        description:
          "High-performance commercial website for a drum school and recording studio in La Paz. Features an interactive 3D acoustic drum kit optimized from Blender with deferred hydration, scroll-guided camera choreography, a real-time A/B audio player (Raw vs. Mixed) built with the Web Audio API, and technical local SEO.",
        tags: [
          "Astro",
          "Three.js",
          "TypeScript",
          "GSAP & Lenis",
          "Web Audio API",
          "Blender / GLB",
        ],
        featured: true,
        isPrivateClient: false,
        highlights: [
          "Deferred 3D hydration with a 17 KB WebP LCP poster, adaptive device-tier degradation, and strict gzip budgets (≤ 20 KB initial JS, zero WebGL in the main bundle)",
          "Blender-to-web pipeline optimized with glTF-Transform and Meshopt (~1.3 MB / ~810 KB low-tier), typed node loader, raycasting drum hits, and synced Raw vs. Mixed audio",
          "Automated E2E testing with Playwright (hydration, WebGL memory, no-WebGL and reduced-motion fallbacks, axe-core accessibility) and local SEO with typed JSON-LD @graph",
        ],
      },
      {
        id: 4,
        title: "LoveArt — AR Image-to-Video Platform",
        subtitle: "Full-Stack Web Portal · AR Asset & Activation API",
        category: "ai-automation",
        categoryLabel: "AR & Full-Stack",
        images: [loveArtImage3],
        urlGithub: "https://github.com/mirco-calle/loveARt-web",
        urlDemo: "https://loveartweb.netlify.app/",
        demoLabel: "Live Demo",
        description:
          "Full-stack platform for image-to-video Augmented Reality experiences connected to a Unity/Vuforia mobile app. Creators manage target images and videos from a React portal, while a dockerized Django REST API handles image optimization, PIN/QR activation kit generation, cloud asset storage via S3, and APK distribution.",
        tags: [
          "React & TypeScript",
          "Django REST",
          "Supabase / S3",
          "AR / Unity API",
          "Docker & Azure",
        ],
        highlights: [
          "Auto-generated 6-character PIN and QR activation codes with a rate-limited mobile endpoint (10/min)",
          "Automatic AR target optimization (Pillow JPEG, aspect-ratio validation) and Unity-ready metadata",
          "JWT authentication with token rotation and blacklisting, Google OAuth, and email OTP verification (Gmail API/SMTP)",
          "Hybrid storage: Supabase Storage (S3) for images/videos and streaming disk uploads for APKs up to 250 MB",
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
        title: "HPress — Calculo de presupuestos y avance de obra civil",
        subtitle: "Desktop Local-First (Tauri v2) · App Móvil GPS · SaaS Multi-Tenant",
        category: "saas",
        categoryLabel: "Suite AEC · Multi-Tenant",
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
          "Ecosistema integral de ingeniería de costos y control de obra compuesto por cuatro capas: estación de trabajo Desktop 100% offline (Tauri v2 + Rust + SQLite), app móvil (Expo SDK 58) para reportes de avance B-1 con GPS, backend multi-tenant en Django DRF + PostgreSQL y portal web en React 19 con simulador en vivo y Copiloto IA con Gemini.",
        tags: [
          "React 19",
          "TypeScript",
          "Tauri v2 (Rust)",
          "Expo / React Native",
          "Django DRF",
          "PostgreSQL",
          "SQLite",
          "Gemini AI",
        ],
        featured: true,
        highlights: [
          "Motor Desktop offline-first con proyectos portables .hpress, catálogo SQLite por snapshot y precisión decimal estricta (Decimal.js / i128) para APUs (Fases 1–4), Gantt CPM y Curva S",
          "App móvil de campo (Expo) con dictado inteligente, geocerca Haversine, verificación fotográfica GPS con hash SHA-256 y cola offline con sincronización idempotente",
          "Multitenancy por schemas en PostgreSQL (django-tenants), Google OAuth + OTP vía Gmail API, exportación oficial PDF/Excel con fórmulas vivas y Copiloto IA",
        ],
      },
      {
        id: 2,
        title: "DigiCard — SaaS Multi-Tenant para Restaurantes",
        subtitle: "Menús QR · Gestión de Pedidos, Recetas e Inventario",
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
          "Plataforma SaaS multi-tenant full-stack para restaurantes que unifica menús digitales QR públicos, pedidos por mesa, pagos, gestión de personal e inventario por ingredientes con costeo de recetas e ingeniería de menú. Construida con Django REST Framework, PostgreSQL, React, HeroUI y AWS S3, aísla cada inquilino por slug de organización tanto en la consola administrativa como en la experiencia del comensal.",
        tags: [
          "SaaS Multi-Tenant",
          "Django REST",
          "React + Vite",
          "PostgreSQL",
          "AWS S3",
          "JWT & Google OAuth",
          "Inventario & Costeo",
          "Docker",
        ],
        featured: true,
        highlights: [
          "Arquitectura multi-tenant estricta que aísla menús, pedidos, personal e inventario por restaurante",
          "Flujo integral de pedidos por QR con alertas en vivo, pagos y gestión de mesas",
          "Motor automatizado de inventario y costeo de recetas con deducción atómica de stock y análisis de márgenes",
          "JWT + Google OAuth, pipeline multimedia WebP en AWS S3 y API documentada en Django REST",
        ],
      },
      {
        id: 3,
        title: "Moon Studios — Escuela y Estudio de Batería 3D Interactivo",
        subtitle: "Astro + Three.js + Web Audio API + Coreografía de Scroll",
        category: "3d-web",
        categoryLabel: "Web 3D Interactiva",
        images: [moonStudiosHeader, moonStudiosPart2, moonStudiosPart3],
        urlGithub: "https://github.com/mirco-calle/moonstudios.github.io",
        urlDemo: "https://moonstudios.mircodev.com/",
        description:
          "Sitio web comercial de alto rendimiento para una escuela de batería y estudio de grabación en La Paz. Incluye un kit acústico 3D interactivo optimizado desde Blender con hidratación diferida, cámara guiada por scroll, reproductor A/B en tiempo real (Crudo vs. Mezclado) con Web Audio API y SEO local técnico.",
        tags: [
          "Astro",
          "Three.js",
          "TypeScript",
          "GSAP & Lenis",
          "Web Audio API",
          "Blender / GLB",
        ],
        featured: true,
        isPrivateClient: false,
        highlights: [
          "Hidratación 3D diferida con poster LCP WebP de 17 KB, degradación adaptativa por gama de dispositivo y presupuestos estrictos en gzip (≤ 20 KB de JS inicial, sin WebGL en el bundle principal)",
          "Pipeline Blender a web optimizado con glTF-Transform y Meshopt (~1.3 MB / ~810 KB en gama baja), cargador de nodos tipado, golpes interactivos por raycasting y audio sincronizado Crudo vs. Mezclado",
          "Pruebas E2E automatizadas con Playwright (hidratación, memoria WebGL, fallbacks sin WebGL y movimiento reducido, accesibilidad axe-core) y SEO local con JSON-LD @graph tipado",
        ],
      },
      {
        id: 4,
        title: "LoveArt — Plataforma AR de Imagen a Video",
        subtitle: "Portal Web Full-Stack · API de Assets y Activación AR",
        category: "ai-automation",
        categoryLabel: "AR & Full-Stack",
        images: [loveArtImage3],
        urlGithub: "https://github.com/mirco-calle/loveARt-web",
        urlDemo: "https://loveartweb.netlify.app/",
        demoLabel: "Ver Demo",
        description:
          "Plataforma full-stack para experiencias de Realidad Aumentada de imagen a video conectada a una app móvil en Unity/Vuforia. Los creadores gestionan imágenes target y videos desde un portal en React, mientras una API en Django REST dockerizada se encarga de optimizar imágenes, generar kits de activación por PIN/QR, almacenar activos en la nube vía S3 y distribuir el APK.",
        tags: [
          "React & TypeScript",
          "Django REST",
          "Supabase / S3",
          "AR / Unity API",
          "Docker & Azure",
        ],
        highlights: [
          "Códigos de activación PIN (6 caracteres) y QR autogenerados con endpoint móvil protegido por rate limit (10/min)",
          "Optimización automática de targets AR (Pillow JPEG, validación de proporción) y metadatos listos para Unity",
          "Autenticación JWT con rotación y blacklist de tokens, Google OAuth y verificación OTP por correo (Gmail API/SMTP)",
          "Almacenamiento híbrido: Supabase Storage (S3) para imágenes/videos y subida por streaming a disco para APKs de hasta 250 MB",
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
