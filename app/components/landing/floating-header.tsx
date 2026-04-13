"use client";

import { motion } from "framer-motion";
import { CtaButton } from "../ui/cta-button";

const navItems = [
  { label: "Inicio", href: "#inicio" },
  { label: "Servicios", href: "#servicios" },
  { label: "Testimonios", href: "#testimonios" },
  { label: "Agenda", href: "#agenda" },
] as const;

export function FloatingHeader() {
  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed inset-x-0 top-5 z-50 flex justify-center px-4"
    >
      <div className="w-full max-w-7xl rounded-full border border-white/10 bg-black/45 px-4 py-3 backdrop-blur-xl shadow-[0_20px_70px_rgba(0,0,0,0.45)] sm:px-6">
        <div className="flex items-center justify-between gap-4">
          <a href="#inicio" className="text-sm font-semibold uppercase tracking-[0.24em] text-white">
            Javier Trader
          </a>

          <nav className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full px-4 py-2 text-sm text-slate-300 transition hover:bg-white/10 hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <CtaButton href="#agenda">Agendar cita</CtaButton>
        </div>
      </div>
    </motion.header>
  );
}
