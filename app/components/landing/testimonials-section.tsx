"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Carlos M.",
    result: "Mejor control de riesgo",
    comment: "Pase de perder constantemente a tener disciplina y un plan claro.",
  },
  {
    name: "Andrea R.",
    result: "Win rate mas estable",
    comment: "Aprendi gestion de riesgo y mejore mi win rate con reglas reales.",
  },
  {
    name: "Luis F.",
    result: "Mas consistencia",
    comment: "Ahora opero con estructura y dejo de entrar por impulso.",
  },
] as const;

function Stars() {
  return (
    <div className="flex gap-1 text-amber-300">
      {Array.from({ length: 5 }).map((_, idx) => (
        <svg key={idx} viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M12 3.2l2.77 5.61 6.2.9-4.48 4.36 1.06 6.18L12 17.35l-5.55 2.9 1.06-6.18L3.03 9.7l6.2-.9L12 3.2z" />
        </svg>
      ))}
    </div>
  );
}

export function TestimonialsSection() {
  return (
    <section id="testimonios" className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="flex items-end justify-between gap-6"
      >
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-200/80">Testimonios</p>
          <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">Resultados que hablan por si solos.</h2>
        </div>
      </motion.div>

      <div className="hide-scrollbar mt-10 flex gap-4 overflow-x-auto pb-2">
        {testimonials.map((item, index) => (
          <motion.article
            key={item.name}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45, delay: index * 0.08, ease: "easeOut" }}
            className="min-w-[290px] max-w-[320px] rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-md"
          >
            <div className="mb-4 flex items-center gap-3">
              <div className="relative h-12 w-12 overflow-hidden rounded-full border border-white/20">
                <Image src="/imgs/confondo.png" alt={item.name} fill className="object-cover" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">{item.name}</p>
                <p className="text-xs uppercase tracking-[0.18em] text-cyan-200/70">{item.result}</p>
              </div>
            </div>
            <Stars />
            <p className="mt-4 text-sm leading-7 text-slate-200">{item.comment}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
