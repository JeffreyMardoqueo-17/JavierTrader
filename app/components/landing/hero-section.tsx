"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CtaButton } from "../ui/cta-button";

const stats = [
  { value: "+150", label: "clientes" },
  { value: "+5", label: "años experiencia" },
  { value: "forex/indices/oro", label: "mercados" },
] as const;

export function HeroSection() {
  return (
    <section id="inicio" className="relative flex min-h-screen items-center pt-24">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="flex flex-col justify-center"
        >
          <span className="mb-6 inline-flex w-fit rounded-full border border-cyan-300/30 bg-cyan-300/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-cyan-100">
            +150 clientes satisfechos
          </span>

          <h1 className="text-balance text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
            Multiplica tu capital con estrategia real y ejecucion disciplinada
          </h1>

          <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
            Academia de trading, programa de inversion de capital y sala operativa para personas
            que quieren resultados consistentes en mercados financieros.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <CtaButton href="#agenda">Agendar cita</CtaButton>
            <CtaButton href="#resultados" variant="secondary">
              Ver resultados
            </CtaButton>
          </div>

          <div className="mt-10 grid gap-3 sm:grid-cols-3">
            {stats.map((stat) => (
              <article
                key={stat.label}
                className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md"
              >
                <p className="text-lg font-semibold text-white">{stat.value}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.18em] text-slate-300">{stat.label}</p>
              </article>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
          className="relative"
        >
          <div className="absolute inset-0 rounded-[2.25rem] bg-gradient-to-br from-cyan-400/20 via-indigo-500/15 to-amber-400/15 blur-3xl" />
          <div className="relative overflow-hidden rounded-[2.25rem] border border-white/10 bg-black/40 p-3 backdrop-blur-xl">
            <div className="relative min-h-[32rem] rounded-[1.8rem] border border-white/10 bg-gradient-to-b from-[#0b0f1f] to-[#050505]">
              <Image
                src="/imgs/sinfondo.png"
                alt="Javier Trader"
                fill
                priority
                className="object-contain object-bottom"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
