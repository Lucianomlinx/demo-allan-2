"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Logo } from "@/components/Logo";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { siteConfig } from "@/data/site";
import { buildGeneralContactUrl } from "@/lib/whatsapp";

const NAV_LINKS = [
  { label: "Início", href: "/#inicio" },
  { label: "Imóveis", href: "/#imoveis" },
  { label: "Regiões", href: "/#regioes" },
  { label: "Sobre", href: "/#sobre" },
  { label: "Serviços", href: "/#servicos" },
  { label: "Contato", href: "/#contato" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const whatsappUrl = buildGeneralContactUrl();

  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-navy-950/95 text-white backdrop-blur-md">
      <div className="mx-auto flex h-[72px] w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-[80px] lg:px-8">
        <div className="flex min-w-0 items-center gap-4">
          <div className="min-w-0" onClick={() => setOpen(false)}>
            <Logo />
          </div>
          <span className="hidden border-l border-white/15 pl-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/50 xl:inline-block">
            {siteConfig.creci}
          </span>
        </div>

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-6 lg:flex xl:gap-8"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="relative py-1 text-[12px] font-semibold uppercase tracking-[0.12em] text-white/75 transition-colors after:absolute after:-bottom-0.5 after:left-0 after:h-0.5 after:w-0 after:bg-gold-400 after:transition-all after:duration-300 hover:text-white hover:after:w-full"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Link
            href={siteConfig.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Instagram de ${siteConfig.name} (${siteConfig.instagram.handle})`}
            className="hidden h-10 w-10 items-center justify-center rounded-[2px] border border-white/25 text-white transition-colors hover:border-white hover:bg-white hover:text-navy-950 sm:inline-flex"
          >
            <InstagramIcon className="h-[17px] w-[17px]" />
          </Link>

          <Link
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center justify-center gap-2 rounded-[2px] bg-gold-500 px-5 py-2.5 text-[13px] font-bold text-navy-950 transition-colors hover:bg-gold-400 sm:inline-flex"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Falar no WhatsApp
          </Link>

          <button
            type="button"
            onClick={() => setOpen((current) => !current)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[2px] border border-white/25 text-white transition-colors hover:bg-white hover:text-navy-950 lg:hidden"
          >
            {open ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="menu-mobile"
          className="border-t border-white/10 bg-navy-950 shadow-[0_24px_40px_-24px_rgba(0,0,0,0.7)] lg:hidden"
        >
          <nav
            aria-label="Navegação mobile"
            className="mx-auto flex w-full max-w-7xl flex-col px-4 pb-6 pt-2 sm:px-6"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="border-b border-white/10 py-3.5 font-display text-lg font-bold text-white transition-colors hover:text-gold-400"
              >
                {link.label}
              </Link>
            ))}

            <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
              <Link
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-[2px] bg-wa px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-wa-dark"
              >
                <WhatsAppIcon className="h-[18px] w-[18px]" />
                Falar no WhatsApp
              </Link>
              <Link
                href={siteConfig.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-[2px] border border-white/25 px-5 py-3.5 text-sm font-bold text-white transition-colors hover:border-white hover:bg-white hover:text-navy-950"
              >
                <InstagramIcon className="h-[18px] w-[18px]" />
                Instagram
              </Link>
            </div>

            <p className="mt-4 text-center text-xs text-white/50">
              {siteConfig.whatsapp.display} · {siteConfig.creci}
            </p>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
