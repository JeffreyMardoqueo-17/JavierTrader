"use client";

import { motion } from "framer-motion";

const services = [
  {
    title: "Mentoria 1 a 1",
    description: "Plan y acompanamiento con foco total en tu ejecucion diaria.",
  },
  {
    title: "Senales educativas",
    description: "Contexto de entrada y salida para que aprendas a leer mercado.",
  },
  {
    title: "Gestion de riesgo",
    description: "Reglas para proteger capital y sostener crecimiento.",
  },
  {
    title: "Psicologia del trading",
    description: "Control emocional y disciplina bajo presion.",
  },
  {
    title: "Backtesting y journaling",
    description: "Datos, revision y mejora continua de tu sistema.",
  },
  {
    title: "Planes personalizados",
    description: "Ruta hecha para tu perfil, capital y objetivos.",
  },
] as const;

function ServiceIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
      <path
        d="M4 16l5-5 4 4 7-8M15 7h5v5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ServicesSection() {
  return (
    <section id="servicios" className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="max-w-2xl"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-200/80">Servicios</p>
        <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">Arquitectura de mejora para traders.</h2>
      </motion.div>

      <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {services.map((service, index) => (
          <motion.article
            key={service.title}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: index * 0.06, ease: "easeOut" }}
            className="group rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-md transition hover:border-cyan-300/40 hover:shadow-[0_16px_42px_rgba(56,189,248,0.22)]"
          >
            <span className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-cyan-300/25 bg-cyan-300/10 text-cyan-100 transition group-hover:scale-105">
              <ServiceIcon />
            </span>
            <h3 className="text-xl font-semibold text-white">{service.title}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-300">{service.description}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
