export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-4 px-4 text-sm text-slate-400 sm:flex-row sm:px-6 lg:px-8">
        <p className="font-semibold text-slate-200">Javier Trader</p>
        <div className="flex items-center gap-4">
          <a
            href="https://wa.me/50369842090"
            target="_blank"
            rel="noreferrer"
            className="hover:text-white"
          >
            WhatsApp
          </a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-white">
            Instagram
          </a>
        </div>
        <p>© {new Date().getFullYear()} Javier Trader. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}
