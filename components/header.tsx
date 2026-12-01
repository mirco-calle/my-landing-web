"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import MotionTransition from "./transition-component";
import { getItemsNavbar, socialNetworks } from "@/data";
import { useLanguage } from "./language-provider";

const Header = () => {
  const pathname = usePathname();
  const { locale, toggleLocale } = useLanguage();
  const navItems = getItemsNavbar(locale);

  return (
    <MotionTransition
      position="botton"
      className="absolute z-40 inline-block w-full top-4 md:top-5 px-4 sm:px-6 md:px-16 lg:px-20"
    >
      <header>
        <div className="container justify-between items-center max-w-6xl mx-auto md:flex gap-4">
          <Link href="/" className="group block text-center md:text-left">
            <span className="my-2 text-2xl md:text-3xl font-bold tracking-tight block">
              Mirco{" "}
              <span className="text-gradient group-hover:opacity-90 transition-opacity">
                Calle
              </span>
              <span className="text-[10px] ml-2 px-2 py-0.5 rounded-full border border-tech-500/30 text-tech-400 font-mono font-normal align-middle">
                mircodev
              </span>
            </span>
            <span className="text-xs md:text-sm text-slate-400 font-medium block">
              {locale === "en"
                ? "SaaS & AI Product Engineer · Web, Mobile & Cloud"
                : "SaaS & AI Product Engineer · Web, Mobile & Cloud"}
            </span>
          </Link>

          <div className="flex items-center justify-center gap-4 mt-3 md:mt-0">
            {/* Mobile social links + Language toggle */}
            <div className="flex items-center justify-center gap-4 md:hidden">
              {socialNetworks.map(({ logo, src, id, name }) => (
                <Link
                  key={id}
                  href={src}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className="p-1.5 transition-all duration-300 hover:text-tech-400 hover:scale-110"
                >
                  {logo}
                </Link>
              ))}
            </div>

            <nav aria-label="Primary" className="max-768:hidden">
              <div className="flex items-center justify-center gap-1.5 px-3 py-1 rounded-full glass">
                {navItems.map((item) => {
                  const isActive = pathname === item.link;
                  return (
                    <Link
                      key={item.id}
                      href={item.link}
                      aria-current={isActive ? "page" : undefined}
                      className={`px-3.5 py-2 text-sm font-medium transition duration-300 rounded-full hover:bg-tech-500/20 ${
                        isActive
                          ? "bg-tech-500/30 text-tech-300 font-semibold"
                          : "text-slate-200"
                      }`}
                    >
                      {item.title}
                    </Link>
                  );
                })}
              </div>
            </nav>

            {/* Desktop Social Links */}
            <div className="hidden md:flex items-center gap-2.5">
              {socialNetworks.map(({ logo, src, id, name }) => (
                <Link
                  key={id}
                  href={src}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className="p-2 rounded-full glass text-slate-200 hover:text-tech-400 hover:border-tech-500/40 transition-all duration-300"
                >
                  {logo}
                </Link>
              ))}
            </div>

            {/* ES / EN Switcher */}
            <button
              type="button"
              onClick={toggleLocale}
              aria-label={
                locale === "en" ? "Switch language to Spanish" : "Cambiar idioma a Inglés"
              }
              className="px-3 py-1.5 rounded-full glass border border-tech-500/30 text-xs font-mono font-semibold text-tech-300 hover:bg-tech-500/20 transition-colors min-h-[36px]"
            >
              {locale === "en" ? "ES" : "EN"}
            </button>
          </div>
        </div>
      </header>
    </MotionTransition>
  );
};

export default Header;
