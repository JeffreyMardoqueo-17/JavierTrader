"use client";

import { motion } from "framer-motion";
import { CtaButton } from "../ui/cta-button";

export function FinalCtaSection() {
  return (
    <section id="agenda" className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#0a0e18] via-[#111827] to-[#080808] p-8 shadow-[0_24px_80px_rgba(0,0,0,0.55)] sm:p-12"
      >
        <div className="absolute -left-16 top-0 h-52 w-52 rounded-full bg-cyan-400/15 blur-3xl" />
        <div className="absolute -right-12 bottom-0 h-52 w-52 rounded-full bg-amber-300/12 blur-3xl" />

        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-200/80">CTA Final</p>
            <h2 className="mt-3 text-3xl font-semibold text-white sm:text-5xl">
              Tu siguiente nivel en trading empieza hoy
            </h2>
            <p className="mt-4 text-base leading-8 text-slate-300">
              Agenda una sesion para conocer el plan, la metodologia y como elevar tu consistencia.
            </p>
          </div>

          <div className="lg:shrink-0">
            <CtaButton href="https://wa.me/50369842090?text=Hola%20Javier%2C%20quiero%20agendar%20una%20cita">
              Reserva tu cita ahora
            </CtaButton>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
