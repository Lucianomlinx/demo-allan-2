import type { ReactNode } from "react";
import { BROKER_PHOTO } from "@/lib/media";
import { cn } from "@/utils/cn";
import { WhatsAppIcon } from "./Icons";

export function Container({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-[80rem] pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] sm:px-8 lg:px-10",
        className,
      )}
    >
      {children}
    </div>
  );
}

/** Monograma provisório AS em Fraunces dentro de círculo vinho com filete dourado. */
export function BrandMark({
  className,
  size = "md",
}: {
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  const dims =
    size === "sm"
      ? "h-9 w-9 text-[0.95rem]"
      : size === "lg"
        ? "h-12 w-12 text-[1.2rem]"
        : "h-10 w-10 text-[1.05rem]";

  return (
    <span
      aria-hidden="true"
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center rounded-full bg-primary font-display font-semibold tracking-[-0.02em] text-background ring-1 ring-accent/70",
        dims,
        className,
      )}
    >
      <span className="pointer-events-none absolute inset-[3px] rounded-full border border-accent/65" />
      <span className="relative leading-none">AS</span>
    </span>
  );
}

/** Retrato circular provisório de Allan Sales com aro dourado sutil. */
export function BrokerAvatar({
  size = "md",
  className,
  alt = "Foto de perfil de Allan Sales",
}: {
  size?: "sm" | "md" | "lg" | "xl" | "portrait";
  className?: string;
  alt?: string;
}) {
  const sizes = {
    sm: "h-10 w-10",
    md: "h-12 w-12",
    lg: "h-14 w-14",
    xl: "h-20 w-20",
    portrait: "h-48 w-48 sm:h-56 sm:w-56",
  };

  return (
    <span
      className={cn(
        "relative inline-block shrink-0 overflow-hidden rounded-full bg-surface-elevated ring-2 ring-accent/75",
        sizes[size],
        className,
      )}
    >
      <img
        src={BROKER_PHOTO}
        alt={alt}
        width={483}
        height={483}
        decoding="async"
        className="photo-warm h-full w-full object-cover object-top"
      />
    </span>
  );
}

/**
 * Etiqueta de seção em caixa alta (Caption) com filete dourado de 32px antes do texto.
 * Usa accent-ink (#8A6D1F) sobre fundo claro e accent (#C9A227) sobre fundo escuro.
 */
export function Eyebrow({
  children,
  tone = "light",
  className,
}: {
  children: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  const isDark = tone === "dark";

  return (
    <p
      className={cn(
        "caption-label flex min-w-0 items-center gap-2.5 sm:gap-3",
        isDark ? "text-accent" : "text-accent-ink",
        className,
      )}
    >
      <span aria-hidden="true" className="h-[1.5px] w-6 shrink-0 bg-accent sm:w-8" />
      <span className="min-w-0 break-words">{children}</span>
    </p>
  );
}

/**
 * Bloco tipográfico assumido quando o empreendimento ainda não possui foto oficial enviada:
 * gradiente vinho → escuro com o nome em Fraunces e filete dourado de 32px.
 */
export function PropertyMediaFallback({
  title,
  subtitle,
  eyebrow = "Imagem oficial a confirmar",
  compact = false,
  large = false,
  className,
}: {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  compact?: boolean;
  large?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "fallback-wine relative flex h-full w-full flex-col justify-end overflow-hidden text-left",
        compact ? "p-3" : large ? "p-4 pt-18 sm:p-8 sm:pt-28" : "p-4 pt-16 sm:p-6 sm:pt-24",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute rounded-[0.75rem] border border-white/10",
          compact ? "inset-2" : "inset-3",
        )}
      />
      <div className="relative">
        <span
          aria-hidden="true"
          className={cn("block h-[1.5px] bg-accent", compact ? "w-5" : "w-8")}
        />
        {!compact && (
          <p className="caption-label mt-2.5 text-[0.6875rem] text-accent">{eyebrow}</p>
        )}
        <p
          className={cn(
            "font-display leading-[1.12] font-semibold tracking-[-0.01em] text-background",
            compact
              ? "mt-1.5 line-clamp-2 text-[0.78rem]"
              : large
                ? "mt-2 text-[1.5rem] sm:text-[2rem]"
                : "mt-1.5 line-clamp-2 text-[1.2rem] sm:text-[1.35rem]",
          )}
        >
          {title}
        </p>
        {!compact && subtitle && (
          <p className="mt-1 line-clamp-1 max-w-md text-[0.75rem] leading-relaxed text-text-on-dark-muted">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}

type WhatsAppButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "whatsapp" | "primary" | "secondary" | "on-photo";
  size?: "sm" | "md";
  className?: string;
};

export function WhatsAppButton({
  href,
  children,
  variant = "whatsapp",
  size = "md",
  className,
}: WhatsAppButtonProps) {
  const variantClass =
    variant === "primary"
      ? "btn-primary"
      : variant === "secondary"
        ? "btn-secondary"
        : variant === "on-photo"
          ? "btn-on-photo"
          : "btn-whatsapp";

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(variantClass, size === "sm" && "btn-sm", className)}
    >
      <WhatsAppIcon className={size === "sm" ? "h-4 w-4 shrink-0" : "h-[18px] w-[18px] shrink-0"} />
      <span>{children}</span>
    </a>
  );
}
