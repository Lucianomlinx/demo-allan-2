import {
  ArrowLeft,
  Check,
  Dumbbell,
  GraduationCap,
  HeartPulse,
  MapPin,
  ShoppingBag,
  ShoppingCart,
  TrainFront,
  Trees,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PropertyBadge } from "@/components/properties/PropertyBadge";
import { PropertyContactCard } from "@/components/properties/PropertyContactCard";
import { PropertyGallery } from "@/components/properties/PropertyGallery";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PROPERTY_TYPE_LABELS } from "@/lib/filters";
import { formatDistance, formatLocation } from "@/lib/format";
import { getActiveProperties, getPropertyById } from "@/lib/properties";
import type { NearbyCategory, Property } from "@/lib/types";

interface PropertyPageProps {
  params: Promise<{ id: string }>;
}

/** Só os IDs gerados no build são válidos; o restante vira 404. */
export const dynamicParams = false;

const NEARBY_CATEGORY_META: Record<
  NearbyCategory,
  { label: string; icon: LucideIcon }
> = {
  mercado: { label: "Mercado", icon: ShoppingCart },
  saude: { label: "Saúde", icon: HeartPulse },
  educacao: { label: "Educação", icon: GraduationCap },
  academia: { label: "Academia", icon: Dumbbell },
  lazer: { label: "Lazer", icon: Trees },
  transporte: { label: "Transporte", icon: TrainFront },
  comercio: { label: "Comércio", icon: ShoppingBag },
};

function truncateDescription(property: Property): string {
  const plain = property.description.replace(/\s+/g, " ").trim();
  if (plain.length <= 155) return plain;
  return `${plain.slice(0, 152).replace(/\s+\S*$/, "")}...`;
}

export async function generateStaticParams() {
  const properties = await getActiveProperties();
  return properties.map((property) => ({ id: property.id }));
}

export async function generateMetadata({
  params,
}: PropertyPageProps): Promise<Metadata> {
  const { id } = await params;
  const property = await getPropertyById(id);

  if (!property) {
    return { title: "Imóvel não encontrado" };
  }

  const description = truncateDescription(property);

  return {
    title: `${property.title} — Cód. ${property.code}`,
    description,
    openGraph: {
      title: property.title,
      description,
      images: [
        {
          url: property.images[0],
          alt: property.title,
        },
      ],
    },
  };
}

export default async function PropertyPage({ params }: PropertyPageProps) {
  const { id } = await params;
  const property = await getPropertyById(id);

  if (!property) {
    notFound();
  }

  const paragraphs = property.description
    .split("\n\n")
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
  const isLand = property.type === "terreno-comercial";

  return (
    <div className="bg-paper pb-20 pt-6 sm:pt-8 lg:pb-28">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Trilha de navegação"
          className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-navy-500"
        >
          <Link href="/" className="transition-colors hover:text-gold-600">
            Início
          </Link>
          <span aria-hidden="true" className="text-navy-300">
            /
          </span>
          <Link href="/#imoveis" className="transition-colors hover:text-gold-600">
            Imóveis
          </Link>
          <span aria-hidden="true" className="text-navy-300">
            /
          </span>
          <span className="font-medium text-navy-700" aria-current="page">
            {property.code}
          </span>
        </nav>

        <header className="mt-5">
          <div className="flex flex-wrap items-center gap-2.5">
            <PropertyBadge status={property.status} />
            <span className="rounded-[2px] border border-navy-950/15 bg-white px-2.5 py-1.5 text-[10px] font-bold uppercase leading-none tracking-[0.12em] text-navy-700">
              Cód. {property.code}
            </span>
            <span className="rounded-[2px] border border-navy-950/15 bg-white px-2.5 py-1.5 text-[10px] font-bold uppercase leading-none tracking-[0.12em] text-navy-700">
              {PROPERTY_TYPE_LABELS[property.type]}
            </span>
          </div>

          <h1 className="mt-4 max-w-4xl font-display text-[1.85rem] font-extrabold leading-[1.1] tracking-[-0.03em] text-navy-950 sm:text-4xl lg:text-[2.75rem] lg:leading-[1.05]">
            {property.title}
          </h1>

          <p className="mt-3 flex items-center gap-2 text-sm text-navy-600">
            <MapPin className="h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
            {formatLocation(property.neighborhood, property.city)}
          </p>
        </header>

        <div className="mt-7">
          <PropertyGallery
            images={property.images}
            title={property.title}
            code={property.code}
          />
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-12 xl:grid-cols-[minmax(0,1fr)_400px]">
          <PropertyContactCard property={property} />

          <div className="order-2 space-y-11 lg:order-1">
            <section aria-labelledby="descricao-title">
              <Eyebrow>Visão geral</Eyebrow>
              <h2
                id="descricao-title"
                className="mt-3 font-display text-2xl font-extrabold tracking-[-0.025em] text-navy-950 sm:text-[28px]"
              >
                Sobre o imóvel
              </h2>
              <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-navy-600 sm:text-base">
                {paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 48)}>{paragraph}</p>
                ))}
              </div>
            </section>

            <section aria-labelledby="diferenciais-title">
              <Eyebrow>
                {isLand ? "Características do terreno" : "Estrutura e lazer"}
              </Eyebrow>
              <h2
                id="diferenciais-title"
                className="mt-3 font-display text-2xl font-extrabold tracking-[-0.025em] text-navy-950 sm:text-[28px]"
              >
                {isLand ? "Diferenciais do terreno" : "Diferenciais e lazer"}
              </h2>

              <ul className="mt-5 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                {property.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-navy-700 sm:text-[15px]"
                  >
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-[2px] bg-gold-soft text-gold-600">
                      <Check
                        className="h-3 w-3"
                        strokeWidth={2.75}
                        aria-hidden="true"
                      />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="proximidades-title">
              <Eyebrow>Localização</Eyebrow>
              <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <h2
                  id="proximidades-title"
                  className="font-display text-2xl font-extrabold tracking-[-0.025em] text-navy-950 sm:text-[28px]"
                >
                  O que tem por perto
                </h2>
                <p className="text-xs text-navy-500 sm:pb-1 sm:text-right">
                  Distâncias estimadas a partir do imóvel.
                </p>
              </div>

              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {property.nearbyPlaces.map((place) => {
                  const category = NEARBY_CATEGORY_META[place.category];
                  const CategoryIcon = category.icon;

                  return (
                    <li
                      key={`${place.name}-${place.distanceMeters}`}
                      className="flex items-center gap-3.5 rounded-[2px] border border-navy-950/10 bg-white p-4 shadow-[0_16px_36px_-32px_rgba(10,11,13,0.55)]"
                    >
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[2px] border border-navy-950/10 bg-mist text-gold-600">
                        <CategoryIcon
                          className="h-[18px] w-[18px]"
                          aria-hidden="true"
                        />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="font-display text-sm font-bold leading-snug tracking-[-0.01em] text-navy-950">
                          {place.name}
                        </p>
                        <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-navy-500">
                          {category.label}
                        </p>
                      </div>
                      <span className="shrink-0 rounded-[2px] bg-gold-soft px-2.5 py-1.5 text-xs font-bold text-gold-700">
                        {formatDistance(place.distanceMeters)}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </section>

            <div className="border-t border-navy-950/10 pt-6">
              <Link
                href="/#imoveis"
                className="inline-flex items-center gap-2 text-sm font-semibold text-navy-950 transition-colors hover:text-gold-600"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Voltar para todos os imóveis
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
