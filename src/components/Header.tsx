import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { MAIN_NAV, SITE_CONFIG } from "@/config/site";
import { Link, useRouter } from "@/lib/router";
import { whatsappUrl } from "@/lib/whatsapp";
import { cn } from "@/utils/cn";
import { CloseIcon, MenuIcon, WhatsAppIcon } from "./Icons";
import { EASE_EXPO } from "./Motion";
import { BrandMark, BrokerAvatar } from "./ui";

type HeaderProps = {
  menuOpen: boolean;
  onMenuOpenChange: (open: boolean) => void;
};

export function Header({ menuOpen, onMenuOpenChange }: HeaderProps) {
  const { location } = useRouter();

  useEffect(() => {
    if (!menuOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onMenuOpenChange(false);
    }

    function handleResize() {
      if (window.innerWidth >= 1024) onMenuOpenChange(false);
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [menuOpen, onMenuOpenChange]);

  function isActive(to: string): boolean {
    if (to === "/imoveis") {
      return location.pathname === "/imoveis" || location.pathname.startsWith("/imoveis/");
    }
    if (to.startsWith("/#")) {
      return location.pathname === "/" && location.sectionId === to.slice(2);
    }
    return location.pathname === to;
  }

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="site-header-inner mx-auto flex h-[64px] w-full max-w-[80rem] items-center justify-between gap-3 pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] sm:h-[68px] sm:px-8 lg:h-[78px] lg:px-10">
        <Link
          to="/"
          onClick={() => onMenuOpenChange(false)}
          className="group flex min-w-0 items-center gap-2 sm:gap-3"
          aria-label={`${SITE_CONFIG.brand.name}, ${SITE_CONFIG.brand.role} em ${SITE_CONFIG.brand.regionShort}: ir para o início`}
        >
          <BrandMark size="sm" className="h-8 w-8 text-[0.88rem] min-[360px]:h-9 min-[360px]:w-9 min-[360px]:text-[0.95rem] sm:h-10 sm:w-10 sm:text-[1.05rem]" />
          <span className="flex min-w-0 flex-col leading-none">
            <span className="truncate font-display text-[1.22rem] leading-none font-semibold tracking-[-0.01em] text-text-primary transition-colors duration-200 group-hover:text-primary min-[360px]:text-[1.4rem] sm:text-[1.6rem]">
              {SITE_CONFIG.brand.name}
            </span>
            <span className="mt-1 text-[0.56rem] font-semibold tracking-[0.08em] whitespace-nowrap text-accent-ink uppercase min-[360px]:text-[0.625rem]">
              {SITE_CONFIG.brand.role}
            </span>
          </span>
        </Link>

        <nav aria-label="Navegação principal" className="hidden items-center gap-5 lg:flex xl:gap-7">
          {MAIN_NAV.map((item) => {
            const active = isActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative py-1 text-[0.875rem] font-semibold whitespace-nowrap transition-colors duration-200",
                  active ? "text-primary" : "text-text-primary/80 hover:text-primary",
                )}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-accent"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2.5">
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp hidden px-5 py-2.5 text-[0.875rem] whitespace-nowrap lg:inline-flex"
          >
            <WhatsAppIcon className="h-[18px] w-[18px] shrink-0" />
            WhatsApp
          </a>

          <button
            type="button"
            onClick={() => onMenuOpenChange(!menuOpen)}
            aria-expanded={menuOpen}
            aria-controls="menu-mobile"
            aria-label={menuOpen ? "Fechar navegação" : "Abrir navegação"}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-primary transition-colors duration-200 hover:border-primary lg:hidden"
          >
            {menuOpen ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="menu-mobile"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: EASE_EXPO }}
            className="mobile-drawer absolute inset-x-0 top-full flex h-[calc(100dvh-64px)] max-h-[calc(100dvh-64px)] flex-col overflow-y-auto border-t border-border bg-background pt-4 pb-[max(2rem,env(safe-area-inset-bottom))] pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] shadow-[var(--shadow-card-hover)] sm:h-[calc(100dvh-68px)] sm:max-h-[calc(100dvh-68px)] sm:px-8 lg:hidden"
          >
            <p className="caption-label flex items-center gap-2.5 pb-2 text-accent-ink">
              <span aria-hidden="true" className="h-[1.5px] w-6 bg-accent" />
              {SITE_CONFIG.brand.regionShort}
            </p>

            <nav aria-label="Navegação no celular" className="flex flex-col">
              {MAIN_NAV.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => onMenuOpenChange(false)}
                  className="flex min-h-[48px] items-center border-b border-border py-2.5 font-display text-[1.4rem] leading-tight font-semibold text-text-primary transition-colors duration-200 hover:text-primary sm:text-[1.6rem]"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                to="/privacidade"
                onClick={() => onMenuOpenChange(false)}
                className="flex min-h-[44px] items-center border-b border-border py-2.5 text-[0.9375rem] font-semibold text-text-muted transition-colors duration-200 hover:text-primary"
              >
                Privacidade
              </Link>
              <Link
                to="/admin"
                onClick={() => onMenuOpenChange(false)}
                className="flex min-h-[44px] items-center border-b border-border py-2.5 text-[0.875rem] font-medium text-text-muted transition-colors duration-200 hover:text-primary"
              >
                Área do corretor
              </Link>
            </nav>

            <div className="mt-auto pt-8">
              <div className="flex items-center gap-3 rounded-[1.25rem] border border-border bg-surface p-3.5">
                <BrokerAvatar size="md" alt="" />
                <div className="min-w-0">
                  <p className="text-[0.9375rem] font-semibold text-text-primary">
                    {SITE_CONFIG.brand.name}
                  </p>
                  <p className="truncate text-[0.8125rem] text-text-muted">
                    Atendimento direto pelo WhatsApp
                  </p>
                </div>
              </div>

              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => onMenuOpenChange(false)}
                className="btn-whatsapp mt-3.5 w-full py-4 text-[0.9375rem]"
              >
                <WhatsAppIcon className="h-5 w-5 shrink-0" />
                Receber plantas e valores
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
