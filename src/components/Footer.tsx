import { MAIN_NAV, SITE_CONFIG } from "@/config/site";
import { Link } from "@/lib/router";
import { whatsappUrl } from "@/lib/whatsapp";
import { InstagramIcon, PhoneIcon } from "./Icons";
import { BrandMark, Container } from "./ui";

export function Footer({ hasMobileBar = true }: { hasMobileBar?: boolean }) {
  const year = new Date().getFullYear();

  return (
    <footer
      className={`border-t border-white/10 bg-dark pt-12 text-background sm:pt-14 lg:pt-18 lg:pb-8 ${
        hasMobileBar ? "pb-[calc(5.75rem+env(safe-area-inset-bottom))]" : "pb-8"
      }`}
    >
      <Container>
        <div className="grid gap-9 pb-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:pb-12">
          <div className="min-w-0 md:col-span-2 lg:col-span-5">
            <div className="flex items-center gap-3.5">
              <BrandMark size="lg" />
              <div>
                <p className="font-display text-[1.85rem] leading-none font-semibold tracking-[-0.01em] text-background">
                  {SITE_CONFIG.brand.name}
                </p>
                <p className="caption-label mt-1.5 text-accent">
                  {SITE_CONFIG.brand.role}
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-pretty text-[0.9375rem] leading-[1.65] text-text-on-dark-muted">
              Atendimento direto para quem busca imóveis em {SITE_CONFIG.brand.regionFull}. Foco em
              empreendimentos Moura Dubeux no Nordeste.
            </p>
            <p className="mt-3 max-w-sm text-[0.75rem] leading-relaxed text-text-on-dark-muted/75">
              {SITE_CONFIG.brand.independenceNotice}
            </p>
          </div>

          <nav aria-label="Navegação do rodapé" className="min-w-0 lg:col-span-3">
            <p className="caption-label text-accent">Navegação</p>
            <ul className="mt-4 space-y-2.5">
              {MAIN_NAV.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-[0.9rem] text-text-on-dark-muted underline-offset-4 transition-colors duration-200 hover:text-white hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/privacidade"
                  className="text-[0.9rem] text-text-on-dark-muted underline-offset-4 transition-colors duration-200 hover:text-white hover:underline"
                >
                  Privacidade
                </Link>
              </li>
              <li>
                <Link
                  to="/admin"
                  className="text-[0.84rem] text-text-on-dark-muted/75 underline-offset-4 transition-colors duration-200 hover:text-white hover:underline"
                >
                  Área do corretor
                </Link>
              </li>
            </ul>
          </nav>

          <div className="min-w-0 lg:col-span-4">
            <p className="caption-label text-accent">Atendimento</p>
            <p className="mt-4 text-[0.9rem] leading-relaxed text-text-on-dark-muted">
              {SITE_CONFIG.brand.regionFull}.
            </p>
            <div className="mt-4 flex flex-col gap-3">
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-2 text-[0.9375rem] font-semibold text-white underline decoration-accent/70 underline-offset-[6px] tabular-nums transition-colors duration-200 hover:decoration-white"
              >
                <PhoneIcon className="h-4 w-4 text-accent" />
                {SITE_CONFIG.contact.whatsappDisplay}
              </a>
              <a
                href={SITE_CONFIG.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-2 text-[0.9rem] text-text-on-dark-muted underline-offset-4 transition-colors duration-200 hover:text-white hover:underline"
              >
                <InstagramIcon className="h-4 w-4 text-accent" />
                {SITE_CONFIG.contact.instagramHandle}
              </a>
            </div>
            <p className="mt-4 text-[0.75rem] leading-relaxed text-text-on-dark-muted/75">
              {SITE_CONFIG.credentials.creci.publicFallback}.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/15 py-6 text-[0.75rem] leading-relaxed text-text-on-dark-muted/80 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-1">
            <p>
              © {year} {SITE_CONFIG.brand.name} · {SITE_CONFIG.brand.role} ·{" "}
              {SITE_CONFIG.brand.regionShort}
            </p>
            <p className="max-w-xl text-[0.7rem] text-text-on-dark-muted/65">
              {SITE_CONFIG.credits.photosSummary}
            </p>
          </div>

          <p className="shrink-0 text-[0.72rem]">
            <a
              href={SITE_CONFIG.credits.developerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-on-dark-muted/70 underline decoration-white/20 underline-offset-4 transition-colors duration-200 hover:text-white hover:decoration-white/60"
            >
              Desenvolvido por {SITE_CONFIG.credits.developerName}
            </a>
          </p>
        </div>
      </Container>
    </footer>
  );
}
