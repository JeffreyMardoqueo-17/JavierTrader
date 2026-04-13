export function MapSection() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="rounded-[2rem] border border-[#222] bg-[#0d0d0d] p-5 shadow-[0_20px_60px_rgba(0,0,0,0.5)] sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-300/85">Ubicacion</p>
        <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">Grupo G&T</h2>
        <p className="mt-3 text-sm leading-7 text-slate-300 sm:text-base">
          Visitanos en nuestra ubicacion para conocer la propuesta y resolver dudas de forma presencial.
        </p>

        <div className="mt-6 overflow-hidden rounded-2xl border border-white/10">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d274.4460072479426!2d-89.24825700064748!3d13.699467444764586!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2s!5e1!3m2!1ses-419!2ssv!4v1776050380723!5m2!1ses-419!2ssv"
            width="600"
            height="450"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Ubicacion Grupo G&T"
            className="h-[360px] w-full sm:h-[460px]"
          />
        </div>
      </div>
    </section>
  );
}
