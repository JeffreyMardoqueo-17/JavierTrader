"use client";

import { motion } from "framer-motion";
import { CtaButton } from "../ui/cta-button";

const premiumServices = [
  {
    title: "Academia de Trading",
    description:
      "Aprende una metodologia clara de trading con estructura, psicologia y datos.",
    bullets: [
      "price action",
      "backtesting",
      "psicologia",
      "journaling",
      "gestion de riesgo",
    ],
    cta: "Quiero aprender",
    variant: "success" as const,
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
        <path
          d="M4 16l5-5 4 4 7-8M15 7h5v5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    glow: "hover:shadow-[0_18px_40px_rgba(34,197,94,0.18)] hover:border-emerald-400/55",
    tone: "from-emerald-400/12 to-[#111111]",
  },
  {
    title: "Inversion de Capital en Grupo G&T",
    description:
      "Invierte tu dinero con una metodologia de ejecucion y control orientada a crecimiento sostenido.",
    bullets: [
      "capital desde montos definidos",
      "preservacion y crecimiento",
      "reportes de seguimiento",
      "estrategia disciplinada",
    ],
    cta: "Solicitar evaluacion",
    variant: "primary" as const,
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
        <path
          d="M5 4h14a1 1 0 0 1 1 1v14l-3-2-3 2-3-2-3 2-3-2V5a1 1 0 0 1 1-1Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    ),
    glow: "hover:shadow-[0_18px_40px_rgba(56,189,248,0.16)] hover:border-cyan-300/55",
    tone: "from-cyan-400/10 to-[#111111]",
  },
  {
    title: "Sala Operativa y Seguimiento",
    description:
      "Acompanamiento operativo, lectura de mercado y mejora continua para elevar consistencia.",
    bullets: [
      "sala operativa",
      "revision de operaciones",
      "analisis semanal",
      "mejora de disciplina",
    ],
    cta: "Reservar sesion",
    variant: "risk" as const,
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
        <path
          d="M12 3l8 4.5v9L12 21 4 16.5v-9L12 3Zm-3.5 9h7M12 8.5v7"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    glow: "hover:shadow-[0_18px_40px_rgba(239,68,68,0.16)] hover:border-rose-400/55",
    tone: "from-rose-500/12 via-emerald-400/10 to-[#111111]",
  },
] as const;

export function PremiumServicesSection() {
  return (
    <section className="relative mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-[8%] top-8 h-52 w-52 rounded-full bg-emerald-400/12 blur-3xl" />
        <div className="absolute right-[8%] bottom-8 h-52 w-52 rounded-full bg-rose-500/10 blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="relative overflow-hidden rounded-[2rem] border border-[#222] bg-[#0d0d0d] p-7 shadow-[0_24px_70px_rgba(0,0,0,0.45)] sm:p-10"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 800 220"
          className="pointer-events-none absolute inset-x-0 top-0 h-44 w-full opacity-30"
        >
          <path d="M0 170 L80 160 L120 110 L180 145 L240 80 L300 110 L360 70 L420 98 L500 65 L570 115 L640 96 L720 128 L800 95" stroke="rgba(34,197,94,0.45)" strokeWidth="2" fill="none" />
          <path d="M0 196 L70 180 L120 190 L180 156 L230 170 L300 128 L360 150 L420 124 L500 145 L560 120 L620 146 L700 130 L800 112" stroke="rgba(239,68,68,0.35)" strokeWidth="1.6" fill="none" />
        </svg>

        <div className="relative">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-300/85">
            Nuestros Servicios Premium
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-white sm:text-5xl">Nuestros Servicios Premium</h2>
          <p className="mt-4 max-w-3xl text-base leading-8 text-slate-300">
            Elige la ruta que mejor se adapta a tu nivel, capital y objetivos.
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {premiumServices.map((service, index) => (
            <motion.article
              key={service.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: "easeOut", delay: index * 0.08 }}
              className={`group relative rounded-3xl border border-[#222] bg-[#111111]/65 p-[1px] transition-all duration-300 ${service.glow}`}
            >
              <div className={`rounded-[1.45rem] border border-white/8 bg-gradient-to-b ${service.tone} p-6 backdrop-blur-md`}>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-white/15 bg-black/35 text-slate-100">
                  {service.icon}
                </span>

                <h3 className="mt-5 text-2xl font-semibold text-white">{service.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{service.description}</p>

                <ul className="mt-5 space-y-2">
                  {service.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-center gap-2 text-sm text-slate-200">
                      <span className="inline-flex h-1.5 w-1.5 rounded-full bg-emerald-300" />
                      {bullet}
                    </li>
                  ))}
                </ul>

                <div className="mt-6">
                  <CtaButton href="#agenda" variant={service.variant}>
                    {service.cta}
                  </CtaButton>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
