import { MapPin } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { siteConfig } from "@/data/site";
import { buildGeneralContactUrl } from "@/lib/whatsapp";

const QUICK_LINKS = [
  { label: "Início", href: "/#inicio" },
  { label: "Imóveis", href: "/#imoveis" },
  { label: "Regiões", href: "/#regioes" },
  { label: "Sobre Allan Sales", href: "/#sobre" },
  { label: "Serviços", href: "/#servicos" },
  { label: "Contato", href: "/#contato" },
] as const;

export function Footer() {
  const year = new Date().getFullYear();
  const whatsappUrl = buildGeneralContactUrl();

  return (
    <footer className="border-t border-white/10 bg-navy-950 text-white/70">
      <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Logo tone="light" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">
              {siteConfig.positioning} Curadoria de imóveis em Boa Viagem, Pina,
              Candeias, Barra de Jangada e em toda a Região Metropolitana do
              Recife.
            </p>
            <p className="mt-5 inline-flex items-center gap-2 rounded-[2px] border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-white/75">
              <span
                className="h-1.5 w-1.5 rounded-full bg-gold-400"
                aria-hidden="true"
              />
              {siteConfig.role} · {siteConfig.creci}
            </p>
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold-400">
              Navegação
            </h2>
            <ul className="mt-5 space-y-3">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold-400">
              Atendimento
            </h2>
            <ul className="mt-5 space-y-3.5">
              <li>
                <Link
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-start gap-2.5 text-sm text-white/75 transition-colors hover:text-white"
                >
                  <WhatsAppIcon className="mt-0.5 h-4 w-4 shrink-0 text-wa" />
                  <span>
                    WhatsApp
                    <span className="block text-xs text-white/50 group-hover:text-white/70">
                      {siteConfig.whatsapp.display}
                    </span>
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  href={siteConfig.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-start gap-2.5 text-sm text-white/75 transition-colors hover:text-white"
                >
                  <InstagramIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                  <span>
                    Instagram
                    <span className="block text-xs text-white/50 group-hover:text-white/70">
                      {siteConfig.instagram.handle}
                    </span>
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold-400">
              Regiões de atuação
            </h2>
            <ul className="mt-5 space-y-2.5">
              {siteConfig.regions.map((region) => (
                <li
                  key={region}
                  className="flex items-start gap-2.5 text-sm text-white/70"
                >
                  <MapPin
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-400"
                    aria-hidden="true"
                  />
                  {region}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.name} · {siteConfig.role} · {siteConfig.creci}
          </p>
          <p>
            Desenvolvido por{" "}
            <a
              href={siteConfig.developer.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-sans font-semibold text-white underline decoration-gold-400 decoration-2 underline-offset-4 transition-colors hover:text-gold-300"
            >
              {siteConfig.developer.name}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
