import { Handshake, KeyRound, TrendingUp } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { siteConfig } from "@/data/site";

interface Highlight {
  icon: LucideIcon;
  label: string;
}

const HIGHLIGHTS: readonly Highlight[] = [
  { icon: KeyRound, label: "Compra e venda" },
  { icon: TrendingUp, label: "Investimento imobiliário" },
  { icon: Handshake, label: "Atendimento consultivo" },
];

/** Faixa clara com nome do corretor e os 3 pilares de atuação (como na referência). */
export function ProfileBand() {
  return (
    <section
      aria-label="Perfil profissional"
      className="border-b border-navy-950/10 bg-band-light"
    >
      <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <p className="font-display text-[2rem] font-extrabold leading-tight tracking-[-0.02em] text-navy-950 sm:text-[2.5rem]">
          {siteConfig.name}
        </p>
        <p className="mt-1.5 text-sm font-bold text-gold-600 sm:text-[15px]">
          {siteConfig.role} · {siteConfig.creci}
        </p>

        <ul className="mt-8 grid divide-y divide-navy-950/10 border-t border-navy-950/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {HIGHLIGHTS.map((item) => (
            <li
              key={item.label}
              className="flex items-center gap-4 py-5 sm:justify-center sm:px-4 sm:py-6"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[2px] bg-navy-950 text-gold-400">
                <item.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="font-display text-[17px] font-bold leading-snug text-navy-950">
                {item.label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
