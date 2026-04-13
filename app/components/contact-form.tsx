"use client";

import type { ChangeEvent, FormEvent } from "react";
import { useState } from "react";

const CONTACT_EMAIL = "tu-correo@tu-dominio.com";
const WHATSAPP_NUMBER = "50369842090";

type FormState = {
  name: string;
  email: string;
  capital: string;
  message: string;
};

const initialState: FormState = {
  name: "",
  email: "",
  capital: "",
  message: "",
};

export function ContactForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const subject = encodeURIComponent(
      `Nueva cita solicitada por ${form.name || "un interesado"}`,
    );
    const body = encodeURIComponent(
      [
        `Nombre: ${form.name || "No indicado"}`,
        `Correo: ${form.email || "No indicado"}`,
        `Capital inicial: ${form.capital || "No indicado"}`,
        "",
        form.message || "Sin mensaje adicional.",
      ].join("\n"),
    );

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    setStatus("sent");
  };

  const whatsappMessage = encodeURIComponent(
    "Hola Javier, quiero recibir más información sobre la posibilidad de invertir con usted.",
  );

  return (
    <div className="grid gap-6 rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-[0_24px_80px_rgba(2,6,23,0.5)] backdrop-blur-xl sm:p-8">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-200/80">
          Agenda tu cita
        </p>
        <h3 className="mt-3 text-2xl font-semibold text-white sm:text-3xl">Cuéntanos y hablamos.</h3>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
          Formulario corto. Correo listo. WhatsApp directo.
        </p>
      </div>

      <form className="grid gap-4" onSubmit={handleSubmit}>
        <div className="grid gap-4 md:grid-cols-2">
          <label className="grid gap-2 text-sm text-slate-300">
            Nombre completo
            <input
              required
              name="name"
              value={form.name}
              onChange={handleChange}
              className="h-12 rounded-2xl border border-white/10 bg-slate-950/60 px-4 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/60 focus:ring-2 focus:ring-cyan-300/20"
              placeholder="Tu nombre"
            />
          </label>
          <label className="grid gap-2 text-sm text-slate-300">
            Correo electrónico
            <input
              required
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="h-12 rounded-2xl border border-white/10 bg-slate-950/60 px-4 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/60 focus:ring-2 focus:ring-cyan-300/20"
              placeholder="tu@correo.com"
            />
          </label>
        </div>

        <label className="grid gap-2 text-sm text-slate-300">
          Capital inicial aproximado
          <input
            required
            name="capital"
            value={form.capital}
            onChange={handleChange}
            className="h-12 rounded-2xl border border-white/10 bg-slate-950/60 px-4 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/60 focus:ring-2 focus:ring-cyan-300/20"
            placeholder="Ej. $3,000 en adelante"
          />
        </label>

        <label className="grid gap-2 text-sm text-slate-300">
          Mensaje
          <textarea
            required
            name="message"
            rows={5}
            value={form.message}
            onChange={handleChange}
            className="rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/60 focus:ring-2 focus:ring-cyan-300/20"
            placeholder="Cuéntanos qué buscas, tu objetivo y cuándo te gustaría agendar."
          />
        </label>

        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            type="submit"
            className="inline-flex h-12 items-center justify-center rounded-full px-5 text-sm font-semibold text-white transition hover:opacity-95"
            style={{
              backgroundImage:
                "linear-gradient(135deg, var(--primary-start), var(--primary-mid) 55%, var(--primary-end))",
            }}
          >
            Enviar por correo
          </button>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-12 items-center justify-center rounded-full border border-cyan-300/30 bg-cyan-300/10 px-5 text-sm font-semibold text-cyan-100 transition hover:bg-cyan-300/15"
          >
            Hablar por WhatsApp
          </a>
        </div>

        <p className="text-xs leading-6 text-slate-400">
          {status === "sent"
            ? `Tu cliente de correo se abrió.`
            : `Recibirás la información básica para agendar.`}
        </p>
      </form>
    </div>
  );
}