import {
  formatArea,
  formatCurrencyBRL,
  formatPropertyPrice,
  formatRating,
  pluralize,
} from "@/lib/format";
import { buildPropertyPath, Link } from "@/lib/router";
import { whatsappUrlForProperty } from "@/lib/whatsapp";
import { AVAILABILITY_LABELS, PURPOSE_LABELS, type Property } from "@/types/property";
import { cn } from "@/utils/cn";
import {
  AreaIcon,
  BathIcon,
  BedIcon,
  CarIcon,
  ImageIcon,
  MapPinIcon,
  StarIcon,
  WhatsAppIcon,
} from "./Icons";
import { PropertyMediaFallback } from "./ui";

export function PropertyCard({
  property,
  reviewSummary,
  featuredLead = false,
}: {
  property: Property;
  reviewSummary?: { count: number; average: number };
  featuredLead?: boolean;
}) {
  const cover = property.media[0];
  const price = formatPropertyPrice(property);
  const href = buildPropertyPath(property.slug);
  const purposeLabel = PURPOSE_LABELS[property.purpose];
  const statusBadge =
    property.availability === "reservado" || property.availability === "vendido"
      ? AVAILABILITY_LABELS[property.availability]
      : property.stageLabel;
  const whatsappHref = whatsappUrlForProperty(
    property,
    "Gostaria de receber plantas e valores atualizados.",
  );

  const locationTag = `${property.neighborhoodLabel} · ${property.cityLabel}`;

  const feeParts: string[] = [];
  if (property.condoFee !== null && property.condoFee !== undefined) {
    feeParts.push(`Cond. ${formatCurrencyBRL(property.condoFee)}/mês`);
  }
  if (property.iptuFee !== null && property.iptuFee !== undefined) {
    feeParts.push(`IPTU ${formatCurrencyBRL(property.iptuFee)}/ano`);
  }

  const leadHighlights: { label: string; value: string }[] = [];
  if (featuredLead) {
    if (property.totalAreaSqm) {
      leadHighlights.push({ label: "Área total", value: formatArea(property.totalAreaSqm) });
    }
    if (property.sunPosition) {
      leadHighlights.push({ label: "Posição solar", value: property.sunPosition });
    }
    if (property.deliveryDate) {
      leadHighlights.push({
        label: "Previsão",
        value: property.deliveryDate.replace(/\s*\(modelo\)/i, ""),
      });
    }
  }

  return (
    <article
      className={cn(
        "group flex h-full min-w-0 flex-col overflow-hidden rounded-[1.25rem] border border-border bg-surface shadow-[var(--shadow-card)] transition-[transform,box-shadow,border-color] duration-250 hover:-translate-y-0.5 hover:border-primary/25 hover:shadow-[var(--shadow-card-hover)]",
        featuredLead && "lg:grid lg:grid-cols-12 lg:items-stretch",
      )}
    >
      {/* Mídia 4:3 com imagem interna arredondada em 1rem */}
      <div
        className={cn(
          "min-w-0 p-2.5 pb-0 sm:p-3 sm:pb-0",
          featuredLead && "lg:col-span-6 lg:p-3 lg:pr-0 xl:col-span-7",
        )}
      >
        <Link
          to={href}
          aria-label={`Ver detalhes de ${property.title}`}
          className={cn(
            "relative block aspect-[4/3] w-full overflow-hidden rounded-[1rem] bg-dark",
            featuredLead && "lg:h-full lg:min-h-[22rem] xl:min-h-[24rem]",
          )}
        >
          {cover ? (
            <>
              <img
                src={cover.src}
                alt={cover.alt}
                width={960}
                height={720}
                loading={featuredLead ? "eager" : "lazy"}
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-dark/65 to-transparent"
              />
            </>
          ) : (
            <PropertyMediaFallback
              title={property.title}
              subtitle="Aguardando foto oficial"
              eyebrow={
                property.isDemo
                  ? featuredLead
                    ? "Destaque · demonstração"
                    : "Demonstração"
                  : featuredLead
                    ? "Destaque principal"
                    : "Empreendimento"
              }
              large={featuredLead}
            />
          )}

          {/* Selos superiores: situação à esquerda, objetivo à direita */}
          <div className="pointer-events-none absolute inset-x-3 top-3 flex items-start justify-between gap-2">
            <span className="caption-label max-w-[58%] truncate rounded-full bg-dark/80 px-3 py-1 text-[0.6875rem] text-white backdrop-blur-sm">
              {statusBadge}
            </span>
            {purposeLabel && (
              <span className="caption-label shrink-0 rounded-full bg-surface-elevated/95 px-3 py-1 text-[0.6875rem] text-primary backdrop-blur-sm">
                {purposeLabel}
              </span>
            )}
          </div>

          {/* Rodapé discreto da foto: aviso ilustrativo (quando demonstração) e total de fotos */}
          {cover && (property.isDemo || property.media.length > 1) && (
            <div className="pointer-events-none absolute inset-x-2.5 bottom-2.5 flex items-center justify-between gap-2 sm:inset-x-3 sm:bottom-3">
              {property.isDemo ? (
                <span className="min-w-0 truncate rounded-full bg-dark/78 px-2.5 py-0.5 text-[0.625rem] font-medium text-background backdrop-blur-sm min-[380px]:text-[0.6875rem]">
                  Demonstração · imagem ilustrativa
                </span>
              ) : (
                <span />
              )}
              {property.media.length > 1 && (
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-dark/75 px-2.5 py-0.5 text-[0.6875rem] font-semibold text-white tabular-nums backdrop-blur-sm">
                  <ImageIcon className="h-3.5 w-3.5" />
                  {property.media.length}
                </span>
              )}
            </div>
          )}
        </Link>
      </div>

      {/* Corpo com anatomia fixa */}
      <div
        className={cn(
          "flex min-w-0 flex-1 flex-col p-4 sm:p-5",
          featuredLead && "lg:col-span-6 lg:justify-between lg:p-6 xl:col-span-5 xl:p-7",
        )}
      >
        <div>
          <div className="flex items-center justify-between gap-2">
            <p className="caption-label inline-flex min-w-0 items-center gap-1.5 text-[0.6875rem] text-accent-ink">
              <MapPinIcon className="h-4 w-4 shrink-0" />
              <span className="truncate">{locationTag}</span>
            </p>
            <div className="flex shrink-0 items-center gap-1.5">
              {property.code && (
                <span className="caption-label rounded-full bg-surface-elevated px-2 py-0.5 text-[0.6rem] text-text-muted tabular-nums">
                  {property.code}
                </span>
              )}
              {reviewSummary && reviewSummary.count > 0 && (
                <span className="inline-flex items-center gap-1 text-[0.75rem] font-semibold text-text-primary tabular-nums">
                  <StarIcon className="h-4 w-4 text-accent" filled />
                  {formatRating(reviewSummary.average)}
                </span>
              )}
            </div>
          </div>

          <h3
            className={cn(
              "mt-2 font-sans text-[1.125rem] leading-[1.3] font-semibold text-text-primary transition-colors duration-200 group-hover:text-primary sm:text-[1.25rem]",
              featuredLead && "sm:text-[1.375rem]",
            )}
          >
            <Link to={href}>{property.title}</Link>
          </h3>

          <p
            className={cn(
              "mt-2 text-[0.9375rem] leading-[1.6] text-text-muted",
              featuredLead ? "line-clamp-3" : "line-clamp-2",
            )}
          >
            {property.shortDescription}
          </p>

          {/* Linha de atributos: espaço, quartos/suítes, banheiros e vagas */}
          <dl className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-y border-border py-3 text-[0.8125rem] font-medium text-text-primary tabular-nums">
            {property.areaSqm > 0 && (
              <div className="inline-flex items-center gap-1.5">
                <AreaIcon className="h-4 w-4 shrink-0 text-accent-ink" />
                <dt className="sr-only">Área privativa</dt>
                <dd>{formatArea(property.areaSqm)}</dd>
              </div>
            )}
            {property.bedrooms > 0 && (
              <div className="inline-flex items-center gap-1.5">
                <BedIcon className="h-4 w-4 shrink-0 text-accent-ink" />
                <dt className="sr-only">Quartos</dt>
                <dd>
                  {pluralize(property.bedrooms, "quarto", "quartos")}
                  {property.suites > 0
                    ? ` (${pluralize(property.suites, "suíte", "suítes")})`
                    : ""}
                </dd>
              </div>
            )}
            {property.bathrooms > 0 && (
              <div className="inline-flex items-center gap-1.5">
                <BathIcon className="h-4 w-4 shrink-0 text-accent-ink" />
                <dt className="sr-only">Banheiros</dt>
                <dd>{pluralize(property.bathrooms, "banheiro", "banheiros")}</dd>
              </div>
            )}
            {property.parking > 0 && (
              <div className="inline-flex items-center gap-1.5">
                <CarIcon className="h-4 w-4 shrink-0 text-accent-ink" />
                <dt className="sr-only">Vagas</dt>
                <dd>{pluralize(property.parking, "vaga", "vagas")}</dd>
              </div>
            )}
          </dl>

          {/* Resumo extra no destaque principal */}
          {leadHighlights.length > 0 && (
            <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 rounded-[0.85rem] bg-surface-elevated px-3 py-2.5 text-[0.75rem] min-[380px]:grid-cols-3 min-[380px]:gap-2 sm:px-3.5">
              {leadHighlights.map((item) => (
                <div key={item.label} className="min-w-0">
                  <dt className="caption-label truncate text-[0.6rem] text-accent-ink">
                    {item.label}
                  </dt>
                  <dd className="mt-0.5 truncate font-semibold text-text-primary tabular-nums">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </div>

        {/* Preço, encargos ilustrativos e botões (alinhados pela base na grade) */}
        <div className="mt-auto pt-5">
          <p className="text-[1.1875rem] leading-tight font-semibold text-primary tabular-nums sm:text-[1.25rem]">
            {price.label}
          </p>

          {feeParts.length > 0 && (
            <p className="mt-1 text-[0.75rem] font-medium text-text-primary/80 tabular-nums">
              {feeParts.join(" · ")}
            </p>
          )}
          <p className="mt-0.5 text-[0.75rem] leading-snug text-text-muted">
            {price.caption}
          </p>

          <div
            className={cn(
              "mt-4 flex flex-col gap-2.5",
              featuredLead && "sm:flex-row lg:flex-col xl:flex-row",
            )}
          >
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "btn-whatsapp btn-sm w-full",
                featuredLead && "sm:flex-1 lg:w-full xl:flex-1",
              )}
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>Receber plantas e valores</span>
            </a>
            <Link
              to={href}
              className={cn(
                "btn-secondary btn-sm w-full",
                featuredLead && "sm:w-auto lg:w-full xl:w-auto",
              )}
            >
              Ver detalhes
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
