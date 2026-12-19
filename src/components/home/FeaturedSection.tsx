import { ArrowDown } from "lucide-react";
import Link from "next/link";
import { PropertyCard } from "@/components/properties/PropertyCard";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { Property } from "@/lib/types";

interface FeaturedSectionProps {
  properties: Property[];
}

/** Vitrine de imóveis em destaque (âncora #imoveis), em bloco escuro como na referência. */
export function FeaturedSection({ properties }: FeaturedSectionProps) {
  return (
    <section
      id="imoveis"
      aria-labelledby="destaques-title"
      className="relative isolate scroll-mt-24 overflow-hidden bg-navy-950 py-16 text-white sm:py-20 lg:py-24"
    >
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-blueprint-light opacity-40"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-48 bg-gradient-to-b from-black/40 to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <Eyebrow tone="light">Portfólio selecionado</Eyebrow>
          <h2
            id="destaques-title"
            className="mt-4 font-display text-4xl font-extrabold leading-[1.05] tracking-[-0.025em] text-white sm:text-[2.75rem]"
          >
            Imóveis em <span className="text-gold-400">destaque</span>
          </h2>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/65 sm:text-base">
            Oportunidades escolhidas a dedo, com localização, qualidade e
            potencial de valorização.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {properties.map((property, index) => (
            <PropertyCard
              key={property.id}
              property={property}
              priority={index === 0}
              variant="showcase"
            />
          ))}
        </div>

        <div className="mt-11 text-center">
          <Link
            href="#catalogo"
            className="inline-flex min-h-[52px] items-center gap-2 rounded-[2px] border border-white/30 px-8 text-sm font-bold text-white transition-colors hover:border-gold-400 hover:bg-gold-500 hover:text-navy-950"
          >
            Ver todos os imóveis
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
