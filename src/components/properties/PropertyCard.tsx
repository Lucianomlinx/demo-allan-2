"use client";

import { ArrowRight, ChevronLeft, ChevronRight, Images, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { PropertyBadge } from "@/components/properties/PropertyBadge";
import { PropertySpecs } from "@/components/properties/PropertySpecs";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { cn } from "@/lib/cn";
import { PROPERTY_TYPE_LABELS } from "@/lib/filters";
import { formatCurrency } from "@/lib/format";
import type { Property } from "@/lib/types";
import { buildPropertyInterestUrl } from "@/lib/whatsapp";

interface PropertyCardProps {
  property: Property;
  priority?: boolean;
  /** `showcase`: card escuro com legenda clara sob a foto (usado nos destaques). */
  variant?: "default" | "showcase";
}

export function PropertyCard({
  property,
  priority = false,
  variant = "default",
}: PropertyCardProps) {
  const [photoIndex, setPhotoIndex] = useState(0);
  const totalPhotos = property.images.length;
  const hasCarousel = totalPhotos > 1;
  const detailHref = `/imovel/${property.id}`;
  const interestUrl = buildPropertyInterestUrl(property);
  const isShowcase = variant === "showcase";
  const summary =
    property.description.split("\n\n")[0]?.replace(/\s+/g, " ").trim() ?? "";

  function showPreviousPhoto() {
    setPhotoIndex((current) => (current - 1 + totalPhotos) % totalPhotos);
  }

  function showNextPhoto() {
    setPhotoIndex((current) => (current + 1) % totalPhotos);
  }

  return (
    <article
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-[2px] border transition-all duration-300 hover:-translate-y-1",
        isShowcase
          ? "border-white/10 bg-navy-900 hover:border-gold-400/50 hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.9)]"
          : "border-navy-950/10 bg-white shadow-[0_1px_2px_rgba(10,11,13,0.04)] hover:border-gold-500/50 hover:shadow-[0_28px_56px_-30px_rgba(10,11,13,0.35)]",
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-navy-100">
        <Image
          key={property.images[photoIndex]}
          src={property.images[photoIndex]}
          alt={`${property.title} — foto ${photoIndex + 1} de ${totalPhotos}`}
          fill
          priority={priority}
          sizes="(min-width: 1280px) 400px, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />

        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-2 p-3.5">
          <PropertyBadge status={property.status} />
          <span className="rounded-[2px] bg-navy-950/75 px-2 py-1.5 text-[10px] font-bold uppercase leading-none tracking-[0.14em] text-white backdrop-blur-sm">
            {property.code}
          </span>
        </div>

        {hasCarousel ? (
          <>
            <button
              type="button"
              onClick={showPreviousPhoto}
              aria-label={`Foto anterior de ${property.title}`}
              className="absolute left-3 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-[2px] border border-white/50 bg-navy-950/70 text-white backdrop-blur-sm transition hover:bg-gold-500 hover:text-navy-950 active:scale-95"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={showNextPhoto}
              aria-label={`Próxima foto de ${property.title}`}
              className="absolute right-3 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-[2px] border border-white/50 bg-navy-950/70 text-white backdrop-blur-sm transition hover:bg-gold-500 hover:text-navy-950 active:scale-95"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>

            <span
              className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-[2px] bg-navy-950/75 px-2.5 py-1.5 text-[11px] font-semibold leading-none text-white backdrop-blur-sm"
              aria-live="polite"
            >
              <Images className="h-3.5 w-3.5" aria-hidden="true" />
              {photoIndex + 1} / {totalPhotos}
            </span>

            <div
              className="absolute bottom-4 right-3.5 flex items-center gap-1"
              aria-hidden="true"
            >
              {property.images.map((image, index) => (
                <span
                  key={image}
                  className={cn(
                    "h-1.5 transition-all duration-300",
                    index === photoIndex
                      ? "w-4 bg-gold-400"
                      : "w-1.5 bg-white/60",
                  )}
                />
              ))}
            </div>
          </>
        ) : null}
      </div>

      {isShowcase ? (
        <div className="bg-[#e6e8ea] px-4 py-3.5 text-center">
          <h3 className="font-display text-[17px] font-bold leading-snug tracking-[-0.01em] text-navy-950">
            <Link
              href={detailHref}
              className="transition-colors hover:text-gold-700"
            >
              {property.title}
            </Link>
          </h3>
        </div>
      ) : null}

      <div
        className={cn(
          "flex flex-1 flex-col p-5 sm:p-6",
          isShowcase && "text-white",
        )}
      >
        <p
          className={cn(
            "text-[10px] font-bold uppercase tracking-[0.2em]",
            isShowcase ? "text-gold-400" : "text-gold-600",
          )}
        >
          {PROPERTY_TYPE_LABELS[property.type]} · {property.code}
        </p>

        {!isShowcase ? (
          <h3 className="mt-2.5 font-display text-[21px] font-bold leading-[1.2] tracking-[-0.015em] text-navy-950">
            <Link
              href={detailHref}
              className="transition-colors hover:text-gold-600"
            >
              {property.title}
            </Link>
          </h3>
        ) : null}

        <p
          className={cn(
            "flex items-center gap-1.5 text-[13px]",
            isShowcase ? "mt-2.5 text-white/65" : "mt-2.5 text-navy-600",
          )}
        >
          <MapPin
            className={cn(
              "h-3.5 w-3.5 shrink-0",
              isShowcase ? "text-gold-400" : "text-gold-600",
            )}
            aria-hidden="true"
          />
          <span className="truncate">
            {property.neighborhood}, {property.city}
          </span>
        </p>

        {!isShowcase ? (
          <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-navy-600">
            {summary}
          </p>
        ) : null}

        <div className="mt-5">
          <p
            className={cn(
              "font-display text-[30px] font-extrabold leading-none tracking-[-0.02em]",
              isShowcase ? "text-white" : "text-navy-950",
            )}
          >
            {formatCurrency(property.priceCents)}
          </p>
          <p
            className={cn(
              "mt-2 text-xs",
              isShowcase ? "text-white/50" : "text-navy-500",
            )}
          >
            {property.condoCents > 0
              ? `Condomínio ${formatCurrency(property.condoCents)}/mês`
              : "Sem condomínio"}
          </p>
        </div>

        <div
          className={cn(
            "mt-4 border-t pt-4",
            isShowcase ? "border-white/10" : "border-navy-950/10",
          )}
        >
          <PropertySpecs
            property={property}
            className={cn(
              isShowcase &&
                "[&_li]:text-white/80 [&_svg]:text-gold-400",
            )}
          />
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 pt-6">
          <Link
            href={interestUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Tenho interesse no imóvel ${property.code} pelo WhatsApp`}
            className={cn(
              "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[2px] px-5 py-3 text-[13px] font-bold leading-none transition-colors",
              isShowcase
                ? "bg-wa text-white hover:bg-wa-dark"
                : "bg-navy-950 text-white hover:bg-gold-500 hover:text-navy-950",
            )}
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            Tenho interesse
          </Link>
          <Link
            href={detailHref}
            className={cn(
              "group/link inline-flex shrink-0 items-center gap-1 text-[13px] font-bold transition-colors",
              isShowcase
                ? "text-white hover:text-gold-400"
                : "text-navy-950 hover:text-gold-600",
            )}
          >
            Ver detalhes
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
