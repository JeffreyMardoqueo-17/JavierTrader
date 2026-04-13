"use client";

import { useEffect, useState } from "react";

const navItems = [
  { href: "#resultados", label: "Resultados" },
  { href: "#servicios", label: "Servicios" },
  { href: "#testimonios", label: "Testimonios" },
  { href: "#contacto", label: "Cita" },
];

export function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4 sm:top-6">
      <div
        className={`w-full max-w-6xl rounded-[28px] border px-4 py-3 backdrop-blur-2xl transition-all duration-300 sm:px-6 ${
          isScrolled
            ? "border-white/15 bg-slate-950/75 shadow-[0_20px_60px_rgba(2,6,23,0.55)]"
            : "border-white/10 bg-slate-950/55 shadow-[0_16px_40px_rgba(2,6,23,0.32)]"
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          <a href="#inicio" className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-sm font-semibold text-white">
              JI
            </span>
            <div className="hidden sm:block">
              <p className="text-sm font-semibold tracking-[0.24em] text-white/90 uppercase">
                Javier Iraheta
              </p>
              <p className="text-xs text-slate-400">Trader e inversión de capital</p>
            </div>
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

          <a
            href="#contacto"
            className="inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-semibold text-white transition hover:opacity-95"
            style={{
              backgroundImage:
                "linear-gradient(135deg, var(--primary-start), var(--primary-mid) 55%, var(--primary-end))",
              boxShadow: "0 12px 30px rgba(79, 128, 255, 0.28)",
            }}
          >
            Agenda tu cita
          </a>
        </div>
      </div>
    </header>
  );
}