"use client";

import { ArrowDown, ChevronDown, Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { siteConfig } from "@/data/site";
import { PRICE_RANGES, PROPERTY_TYPE_OPTIONS } from "@/lib/filters";
import type {
  PriceRangeValue,
  PropertyType,
  QuickSearchValues,
} from "@/lib/types";
import { buildGeneralContactUrl } from "@/lib/whatsapp";

interface HeroProps {
  neighborhoods: string[];
  onSearch: (values: QuickSearchValues) => void;
}

interface QuickSelectProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  className?: string;
  children: React.ReactNode;
}

function QuickSelect({
  id,
  label,
  value,
  onChange,
  className,
  children,
}: QuickSelectProps) {
  return (
    <div
      className={`rounded-[2px] border border-white/10 bg-white/[0.05] px-3.5 py-2.5 transition-colors focus-within:border-gold-400/70 focus-within:bg-white/[0.08] lg:rounded-none lg:border-0 lg:border-l lg:border-white/10 lg:bg-transparent lg:pl-5 lg:first:border-l-0 lg:first:pl-3.5 ${className ?? ""}`}
    >
      <label
        htmlFor={id}
        className="block text-[10px] font-bold uppercase tracking-[0.16em] text-white/50"
      >
        {label}
      </label>
      <div className="relative mt-1">
        <select
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="w-full cursor-pointer appearance-none bg-transparent pr-6 text-sm font-bold text-white outline-none [&_option]:bg-navy-900 [&_option]:text-white"
        >
          {children}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-0 top-1/2 h-4 w-4 -translate-y-1/2 text-white/45"
          aria-hidden="true"
        />
      </div>
    </div>
  );
}

export function Hero({ neighborhoods, onSearch }: HeroProps) {
  const [values, setValues] = useState<QuickSearchValues>({
    type: "todos",
    neighborhood: "todos",
    priceRange: "todos",
  });
  const whatsappUrl = buildGeneralContactUrl();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSearch(values);
  }

  return (
    <section
      id="inicio"
      className="relative isolate scroll-mt-24 overflow-hidden bg-navy-950 text-white"
    >
      <Image
        src={siteConfig.heroImage}
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-[68%_center] saturate-[0.8]"
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950 via-navy-950/90 to-navy-950/55"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950 via-navy-950/25 to-navy-950/60"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-end gap-10 pb-10 pt-12 sm:pt-16 lg:min-h-[560px] lg:grid-cols-12 lg:gap-8 lg:pb-14 lg:pt-20">
          <div className="lg:col-span-7">
            <p className="flex items-center gap-2.5 text-[10px] font-bold uppercase tracking-[0.22em] text-gold-400 sm:text-[11px]">
              <span className="h-px w-7 shrink-0 bg-current" aria-hidden="true" />
              Atendimento consultivo · Recife e Região Metropolitana
            </p>

            <h1 className="mt-5 max-w-[20ch] font-display text-[2.4rem] font-extrabold leading-[1.02] tracking-[-0.03em] text-white sm:text-[3.3rem] lg:text-[3.25rem] xl:text-[3.7rem]">
              Seu próximo{" "}
              <span className="text-gold-400">imóvel.</span>
              <br />
              Definindo o seu futuro.
            </h1>

            <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-white/75 sm:text-lg">
              Allan Sales, corretor de imóveis. Encontre oportunidades
              selecionadas para morar, investir ou começar uma nova história.
            </p>

            <ul className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white/55 sm:text-[11px]">
              {siteConfig.searchNeighborhoods.map((neighborhood) => (
                <li key={neighborhood}>{neighborhood}</li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                href="#imoveis"
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-[2px] bg-gold-500 px-7 text-sm font-bold text-navy-950 transition-colors hover:bg-gold-400"
              >
                Explorar imóveis
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-[2px] border border-white/25 bg-navy-950/50 px-7 text-sm font-bold text-white backdrop-blur-sm transition-colors hover:border-white/60 hover:bg-white/10"
              >
                <WhatsAppIcon className="h-[18px] w-[18px] text-wa" />
                Falar com o especialista
              </Link>
            </div>
          </div>

          <div className="hidden justify-end lg:col-span-5 lg:flex">
            <div className="portrait-blend relative aspect-[4/5] w-full max-w-[350px] overflow-hidden">
              <Image
                src={siteConfig.photoUrl}
                alt={siteConfig.photoAlt}
                fill
                sizes="350px"
                className="object-cover object-center"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-navy-950/10 to-navy-950/25"
                aria-hidden="true"
              />
              {siteConfig.photoIsPlaceholder ? (
                <span className="absolute right-2 top-3 inline-flex items-center gap-1.5 rounded-[2px] border border-white/20 bg-navy-950/60 px-2.5 py-1.5 text-[9px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-sm">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-gold-400"
                    aria-hidden="true"
                  />
                  Foto ilustrativa
                </span>
              ) : null}
            </div>
          </div>
        </div>

        {/* Busca rápida */}
        <div className="relative pb-10 sm:pb-12">
          <form
            onSubmit={handleSubmit}
            aria-label="Busca rápida de imóveis"
            className="rounded-[2px] border border-white/12 bg-navy-950/70 p-3 text-white shadow-[0_34px_80px_-30px_rgba(0,0,0,0.8)] backdrop-blur-md sm:p-4"
          >
            <div className="grid gap-2.5 lg:grid-cols-[1.15fr_1fr_1fr_auto] lg:items-stretch lg:gap-0">
              <QuickSelect
                id="quick-neighborhood"
                label="Localização"
                value={values.neighborhood}
                onChange={(value) =>
                  setValues((current) => ({ ...current, neighborhood: value }))
                }
                className="lg:min-w-0"
              >
                <option value="todos">Todas as regiões</option>
                {neighborhoods.map((neighborhood) => (
                  <option key={neighborhood} value={neighborhood}>
                    {neighborhood}
                  </option>
                ))}
              </QuickSelect>

              <QuickSelect
                id="quick-property-type"
                label="Tipo de imóvel"
                value={values.type}
                onChange={(value) =>
                  setValues((current) => ({
                    ...current,
                    type: value as PropertyType | "todos",
                  }))
                }
              >
                {PROPERTY_TYPE_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </QuickSelect>

              <QuickSelect
                id="quick-price-range"
                label="Faixa de preço"
                value={values.priceRange}
                onChange={(value) =>
                  setValues((current) => ({
                    ...current,
                    priceRange: value as PriceRangeValue,
                  }))
                }
              >
                {PRICE_RANGES.map((range) => (
                  <option key={range.value} value={range.value}>
                    {range.label}
                  </option>
                ))}
              </QuickSelect>

              <button
                type="submit"
                className="inline-flex min-h-[56px] items-center justify-center gap-2 rounded-[2px] bg-gold-500 px-7 text-sm font-bold text-navy-950 transition-colors hover:bg-gold-400"
              >
                <Search className="h-4 w-4" aria-hidden="true" />
                Buscar imóveis
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
