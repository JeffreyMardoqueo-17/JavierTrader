import Link from "next/link";

type CtaButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "success" | "risk";
};

export function CtaButton({ href, children, variant = "primary" }: CtaButtonProps) {
  const base =
    "inline-flex h-12 items-center justify-center rounded-full px-6 text-sm font-semibold transition-all duration-300";

  const styles =
    variant === "primary"
      ? "bg-[linear-gradient(135deg,var(--accent-electric),var(--accent-indigo),var(--accent-gold))] text-white shadow-[0_14px_36px_rgba(56,189,248,0.28)] hover:scale-[1.02]"
      : variant === "success"
        ? "bg-[linear-gradient(135deg,var(--accent-green),#22c55e,#86efac)] text-[#05110a] shadow-[0_14px_36px_rgba(34,197,94,0.34)] hover:scale-[1.02]"
        : variant === "risk"
          ? "bg-[linear-gradient(135deg,var(--accent-red),#ef4444,#fca5a5)] text-white shadow-[0_14px_36px_rgba(239,68,68,0.34)] hover:scale-[1.02]"
          : "border border-white/20 bg-white/5 text-slate-100 hover:bg-white/10";

  return (
    <Link href={href} className={`${base} ${styles}`}>
      {children}
    </Link>
  );
}