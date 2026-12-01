"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { getItemsNavbar } from "@/data";
import MotionTransition from "./transition-component";
import { useLanguage } from "./language-provider";

const Navbar = () => {
  const pathname = usePathname();
  const { locale } = useLanguage();
  const navItems = getItemsNavbar(locale);

  return (
    <MotionTransition
      position="right"
      className="fixed z-40 flex flex-col items-center justify-center w-full mt-auto h-max bottom-3 pointer-events-none"
    >
      <nav aria-label="Mobile" className="md:hidden pointer-events-auto">
        <div className="flex items-center justify-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/85 backdrop-blur-md border border-slate-700/70 shadow-lg">
          {navItems.map((item) => {
            const isActive = pathname === item.link;
            return (
              <Link
                key={item.id}
                href={item.link}
                aria-label={item.title}
                aria-current={isActive ? "page" : undefined}
                className={`p-2.5 transition duration-150 rounded-full hover:bg-tech-500/30 ${
                  isActive ? "bg-tech-500/40 text-white" : "text-slate-300"
                }`}
              >
                {item.icon}
              </Link>
            );
          })}
        </div>
      </nav>
    </MotionTransition>
  );
};

export default Navbar;
