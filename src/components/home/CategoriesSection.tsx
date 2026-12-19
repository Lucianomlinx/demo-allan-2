import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { Property, PropertyType } from "@/lib/types";

interface CategoriesSectionProps {
  properties: Property[];
  onSelect: (type: PropertyType) => void;
}

interface CategoryCard {
  type: PropertyType;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  /** Colunas no grid do desktop (bento). */
  span: string;
  /** Proporção do card no mobile e no desktop. */
  aspect: string;
}

const CATEGORY_CARDS: readonly CategoryCard[] = [
  {
    type: "apartamento",
    title: "Apartamentos",
    description: "Praticidade, segurança e localização privilegiada.",
    image: "/images/hero-bg.jpg",
    imageAlt: "Orla de Boa Viagem com edifícios residenciais à beira-mar",
    span: "lg:col-span-7",
    aspect: "aspect-[4/3] lg:aspect-[16/9]",
  },
  {
    type: "casa",
    title: "Casas",
    description: "Espaço, privacidade e qualidade de vida para a família.",
    image: "/images/properties/as-003-1.jpg",
    imageAlt: "Casa contemporânea com jardim e área gourmet",
    span: "lg:col-span-5",
    aspect: "aspect-[4/3] lg:aspect-[16/9]",
  },
  {
    type: "flat",
    title: "Flats",
    description: "Mobilidade e praticidade para morar ou investir.",
    image: "/images/properties/as-004-1.jpg",
    imageAlt: "Sala de estar de flat mobiliado com plantas",
    span: "lg:col-span-5",
    aspect: "aspect-[4/3] lg:aspect-[16/10]",
  },
  {
    type: "terreno-comercial",
    title: "Terrenos e comercial",
    description: "O ponto de partida para o seu próximo projeto.",
    image: "/images/properties/as-005-4.jpg",
    imageAlt: "Terreno plano com edifícios ao fundo",
    span: "lg:col-span-7",
    aspect: "aspect-[4/3] lg:aspect-[16/10]",
  },
];

/** Cards de categoria. Clicar filtra o catálogo pelo tipo de imóvel. */
export function CategoriesSection({
  properties,
  onSelect,
}: CategoriesSectionProps) {
  return (
    <section
      id="categorias"
      aria-labelledby="categorias-title"
      className="scroll-mt-24 border-y border-navy-950/10 bg-mist py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <Eyebrow>Navegue por categoria</Eyebrow>
            <h2
              id="categorias-title"
              className="mt-4 font-display text-4xl font-extrabold leading-[1.05] tracking-[-0.025em] text-navy-950 sm:text-[2.75rem]"
            >
              Encontre o imóvel <span className="text-gold-600">ideal</span>
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-navy-600 lg:pb-1.5">
            Do apartamento prático à residência exclusiva: escolha por onde
            começar.
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-12">
          {CATEGORY_CARDS.map((category) => {
            const count = properties.filter(
              (property) =>
                property.active && property.type === category.type,
            ).length;

            return (
              <button
                key={category.type}
                type="button"
                onClick={() => onSelect(category.type)}
                className={`group relative block w-full overflow-hidden rounded-[2px] border border-navy-950/10 bg-navy-900 text-left ${category.span} ${category.aspect}`}
              >
                <Image
                  src={category.image}
                  alt={category.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 640px, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/55 to-navy-950/5"
                  aria-hidden="true"
                />

                <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-[2px] border border-white/20 bg-navy-950/70 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-sm">
                  {count} {count === 1 ? "imóvel" : "imóveis"}
                </span>

                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <div className="flex items-end justify-between gap-4">
                    <div className="min-w-0">
                      <h3 className="font-display text-[26px] font-extrabold leading-tight tracking-[-0.02em] text-white sm:text-[30px]">
                        {category.title}
                      </h3>
                      <p className="mt-1.5 max-w-md text-[13px] leading-relaxed text-white/75 sm:text-sm">
                        {category.description}
                      </p>
                    </div>
                    <span className="hidden h-10 w-10 shrink-0 place-items-center rounded-[2px] border border-white/25 bg-white/10 text-white backdrop-blur-sm transition-colors group-hover:bg-gold-500 group-hover:text-navy-950 sm:grid">
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-bold text-gold-300 sm:hidden">
                    Ver imóveis
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
