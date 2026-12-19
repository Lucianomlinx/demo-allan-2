import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { regionCards } from "@/data/regions";
import type { Property } from "@/lib/types";

interface RegionsSectionProps {
  properties: Property[];
  onSelect: (neighborhood: string) => void;
}

/** Cards de regiões de atuação (foto + legenda clara, como na referência). Clicar filtra o catálogo. */
export function RegionsSection({ properties, onSelect }: RegionsSectionProps) {
  return (
    <section
      id="regioes"
      aria-labelledby="regioes-title"
      className="scroll-mt-24 bg-paper py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <Eyebrow>Regiões de atuação</Eyebrow>
            <h2
              id="regioes-title"
              className="mt-4 font-display text-4xl font-extrabold leading-[1.05] tracking-[-0.025em] text-navy-950 sm:text-[2.75rem]"
            >
              Do Recife à Região Metropolitana,{" "}
              <span className="text-gold-600">endereços para viver bem</span>
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-navy-600 lg:pb-1.5">
            Conhecimento de cada rua, edifício e condomínio para indicar onde o
            seu próximo imóvel faz mais sentido.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {regionCards.map((region) => {
            const count = properties.filter(
              (property) =>
                property.active && property.neighborhood === region.neighborhood,
            ).length;

            return (
              <article
                key={region.neighborhood}
                className="group flex flex-col overflow-hidden rounded-[2px] border border-navy-950/10 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/50 hover:shadow-[0_28px_56px_-30px_rgba(10,11,13,0.35)]"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-navy-100">
                  <Image
                    src={region.image}
                    alt={region.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-600">
                    {region.city}
                  </p>
                  <h3 className="mt-1.5 font-display text-[24px] font-extrabold leading-tight tracking-[-0.015em] text-navy-950">
                    {region.name}
                  </h3>
                  <p className="mt-2 flex-1 text-[13px] leading-relaxed text-navy-600">
                    {region.description}
                  </p>

                  <button
                    type="button"
                    onClick={() => onSelect(region.neighborhood)}
                    className="mt-4 inline-flex items-center gap-1.5 self-start text-[13px] font-bold text-navy-950 transition-colors hover:text-gold-600"
                  >
                    {count > 0
                      ? `Ver ${count} ${count === 1 ? "imóvel" : "imóveis"}`
                      : "Consultar oportunidades"}
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>

                  {region.credit ? (
                    <p className="mt-4 text-[9px] leading-snug text-navy-400">
                      {region.credit}
                    </p>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
