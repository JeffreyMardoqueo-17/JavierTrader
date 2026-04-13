"use client";

import { FloatingHeader } from "./floating-header";
import { HeroSection } from "./hero-section";
import { ServicesSection } from "./services-section";
import { TestimonialsSection } from "./testimonials-section";
import { FinalCtaSection } from "./final-cta-section";
import { SiteFooter } from "./site-footer";
import { PremiumServicesSection } from "./premium-services-section";
import { MapSection } from "./map-section";

export function LandingPage() {
  return (
    <main className="relative overflow-x-clip">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[-11rem] h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-cyan-400/18 blur-3xl" />
        <div className="absolute right-[-8rem] top-72 h-96 w-96 rounded-full bg-indigo-500/15 blur-3xl" />
        <div className="absolute bottom-[20%] left-[-8rem] h-80 w-80 rounded-full bg-amber-300/10 blur-3xl" />
      </div>

      <FloatingHeader />
      <HeroSection />
      <ServicesSection />
      <section id="resultados" className="mx-auto w-full max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-md sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-200/80">Resultados</p>
          <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">Crecimiento con estructura, no por azar.</h2>
          <p className="mt-4 max-w-3xl text-base leading-8 text-slate-300">
            Metodo operativo, disciplina y gestion del riesgo para convertir operativa reactiva en una
            ruta de mejora medible.
          </p>
        </div>
      </section>
      <PremiumServicesSection />
      <TestimonialsSection />
      <FinalCtaSection />
      <MapSection />
      <SiteFooter />
    </main>
  );
}