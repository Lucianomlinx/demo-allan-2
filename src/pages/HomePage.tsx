import { useMemo, useState, type FormEvent } from "react";
import { motion } from "motion/react";
import { ContactForm } from "@/components/ContactForm";
import { DemoNotice } from "@/components/DemoNotice";
import {
  ArrowDownIcon,
  ArrowRightIcon,
  AwardIcon,
  BuildingIcon,
  InstagramIcon,
  KeyRoundIcon,
  MapPinIcon,
  MessageIcon,
  PhoneIcon,
  SearchIcon,
  ShieldCheckIcon,
  TrendingUpIcon,
  WhatsAppIcon,
} from "@/components/Icons";
import { AccordionItem, EASE_EXPO, Reveal, Stagger, StaggerItem } from "@/components/Motion";
import { PropertyCard } from "@/components/PropertyCard";
import { StarRating } from "@/components/StarRating";
import { BrokerAvatar, Container, Eyebrow } from "@/components/ui";
import { SITE_CONFIG } from "@/config/site";
import { useDocumentMeta } from "@/hooks/useDocumentMeta";
import { computeReviewStats, formatDateBR, formatRating, pluralize } from "@/lib/format";
import { BROKER_PHOTO, STOCK_IMAGES } from "@/lib/media";
import { buildCatalogPath, buildPropertyPath, Link, useRouter } from "@/lib/router";
import {
  CATEGORY_CARDS,
  FAQS,
  REGION_CARDS,
  STEPS,
  TRUST_PILLARS,
} from "@/lib/site";
import { whatsappUrl, whatsappUrlAbout } from "@/lib/whatsapp";
import {
  BEDROOM_OPTIONS,
  REGION_LABELS,
  TYPE_LABELS,
  type Property,
  type PropertyRegion,
  type PropertyType,
} from "@/types/property";
import type { Review } from "@/types/review";

function renderCategoryIcon(name: (typeof CATEGORY_CARDS)[number]["iconName"]) {
  const cls = "h-[18px] w-[18px]";
  switch (name) {
    case "building":
      return <BuildingIcon className={cls} />;
    case "key":
      return <KeyRoundIcon className={cls} />;
    case "trending":
      return <TrendingUpIcon className={cls} />;
    case "award":
      return <AwardIcon className={cls} />;
    case "shield":
      return <ShieldCheckIcon className={cls} />;
    case "pin":
    default:
      return <MapPinIcon className={cls} />;
  }
}

function renderPillarIcon(name: (typeof TRUST_PILLARS)[number]["icon"]) {
  const cls = "h-[18px] w-[18px] text-accent";
  switch (name) {
    case "message":
      return <MessageIcon className={cls} />;
    case "pin":
      return <MapPinIcon className={cls} />;
    case "shield":
      return <ShieldCheckIcon className={cls} />;
    case "key":
      return <KeyRoundIcon className={cls} />;
  }
}

export function HomePage({
  properties,
  reviews,
}: {
  properties: Property[];
  reviews: Review[];
}) {
  useDocumentMeta(SITE_CONFIG.seo.defaultTitle, SITE_CONFIG.seo.defaultDescription);
  const { navigate } = useRouter();

  const [regiao, setRegiao] = useState<PropertyRegion | "">("");
  const [tipo, setTipo] = useState<PropertyType | "">("");
  const [quartos, setQuartos] = useState("");
  const [busca, setBusca] = useState("");

  const published = properties.filter((item) => item.status === "publicado");
  const featuredAll = published.filter((item) => item.featured);
  const leadProperty = featuredAll[0] ?? published[0] ?? null;
  const secondaryFeatured = featuredAll
    .filter((item) => item.id !== leadProperty?.id)
    .slice(0, 3);
  const hasDemoItems = [leadProperty, ...secondaryFeatured].some((item) => item?.isDemo);

  const publishedReviews = useMemo(
    () =>
      reviews
        .filter((item) => item.status === "publicado")
        .sort((a, b) => {
          if (a.featured !== b.featured) return a.featured ? -1 : 1;
          return b.date.localeCompare(a.date);
        }),
    [reviews],
  );
  const highlightedReviews = publishedReviews.slice(0, 6);
  const reviewStats = useMemo(() => computeReviewStats(publishedReviews), [publishedReviews]);
  const hasReviews = publishedReviews.length > 0;

  const propertyById = useMemo(() => {
    const map = new Map<string, Property>();
    for (const item of published) map.set(item.id, item);
    return map;
  }, [published]);

  const reviewSummaryByProperty = useMemo(() => {
    const grouped = new Map<string, Review[]>();
    for (const review of publishedReviews) {
      if (!review.propertyId) continue;
      const list = grouped.get(review.propertyId) ?? [];
      list.push(review);
      grouped.set(review.propertyId, list);
    }
    const result = new Map<string, { count: number; average: number }>();
    for (const [key, list] of grouped.entries()) {
      result.set(key, computeReviewStats(list));
    }
    return result;
  }, [publishedReviews]);

  function handleQuickSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    navigate(buildCatalogPath({ regiao, tipo, quartos, busca }));
  }

  return (
    <>
      {/* Abertura sobre fotografia da orla do Recife (faixa escura pontual) */}
      <section
        id="inicio"
        aria-labelledby="titulo-inicio"
        className="relative w-full overflow-hidden bg-dark"
      >
        <div className="hero-stage relative flex w-full">
          <img
            src={STOCK_IMAGES.recifeOrla}
            alt="Vista panorâmica da orla do Recife, com prédios residenciais e o mar ao fundo."
            width={1440}
            height={810}
            fetchPriority="high"
            decoding="async"
            className="photo-warm absolute inset-0 h-full w-full object-cover object-[50%_25%] lg:object-[50%_36%]"
          />

          <div aria-hidden="true" className="overlay-photo-hero absolute inset-0" />

          <Container className="hero-inner relative flex w-full flex-col justify-end">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: EASE_EXPO }}
                className="min-w-0 max-w-2xl"
              >
                <div className="inline-flex max-w-full rounded-full border border-white/15 bg-dark/65 px-3 py-1 backdrop-blur-sm sm:px-3.5 sm:py-1.5">
                  <Eyebrow tone="dark">Recife/PE · Litoral Sul</Eyebrow>
                </div>

                <h1
                  id="titulo-inicio"
                  className="hero-title mt-3 font-display text-[clamp(1.625rem,7.8vw,2.25rem)] leading-[1.06] font-semibold tracking-[-0.01em] text-balance break-words text-white sm:mt-4 sm:text-[3rem] lg:text-[3.5rem] xl:text-[3.75rem]"
                >
                  Empreendimentos em Recife e no litoral sul.
                </h1>

                <p className="hero-subtitle mt-3 max-w-xl text-pretty text-[0.9375rem] leading-[1.58] text-text-on-dark-muted sm:mt-4 sm:text-[1.0625rem] sm:leading-[1.65]">
                  Atendimento direto com {SITE_CONFIG.brand.name} para morar, investir ou escolher
                  uma sala comercial — com plantas, valores e condições confirmadas.
                </p>

                <div className="hero-actions mt-5 flex flex-col gap-2.5 min-[460px]:flex-row min-[460px]:flex-wrap min-[460px]:items-center sm:mt-6 sm:gap-3">
                  <a
                    href={whatsappUrlAbout("Quero receber plantas e valores atualizados.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-whatsapp w-full text-[0.875rem] min-[460px]:w-auto sm:text-[0.9375rem]"
                  >
                    <WhatsAppIcon className="h-[18px] w-[18px] shrink-0" />
                    Receber plantas e valores
                  </a>

                  <Link
                    to="/imoveis"
                    className="btn-on-photo w-full text-[0.875rem] min-[460px]:w-auto sm:text-[0.9375rem]"
                  >
                    Ver empreendimentos
                    <ArrowRightIcon className="h-[18px] w-[18px] shrink-0" />
                  </Link>
                </div>
              </motion.div>

              {/* Retrato circular provisório do corretor sobre a foto no computador */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.1, ease: EASE_EXPO }}
                className="hidden shrink-0 items-center gap-3.5 rounded-[1.25rem] border border-white/15 bg-dark/70 px-4 py-3 backdrop-blur-md lg:flex"
              >
                <BrokerAvatar size="lg" />
                <div className="leading-tight">
                  <p className="font-display text-[1.15rem] font-semibold text-white">
                    {SITE_CONFIG.brand.name}
                  </p>
                  <p className="caption-label mt-1 text-[0.625rem] text-accent">
                    {SITE_CONFIG.brand.role}
                  </p>
                  <p className="mt-1 text-[0.75rem] text-text-on-dark-muted">
                    Atendimento direto no WhatsApp
                  </p>
                </div>
              </motion.div>
            </div>
          </Container>
        </div>
      </section>

      {/* Busca rápida */}
      <section aria-label="Busca rápida de empreendimentos" className="bg-background pt-5 pb-3 sm:pt-7 sm:pb-4">
        <Container>
          <form
            onSubmit={handleQuickSearch}
            className="rounded-[1.25rem] border border-border bg-surface p-4 shadow-[var(--shadow-card)] sm:p-5"
          >
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-12 xl:items-end xl:gap-4">
              <div className="min-w-0 xl:col-span-3">
                <label
                  htmlFor="busca-home-texto"
                  className="caption-label block text-[0.6875rem] text-accent-ink"
                >
                  Palavra-chave
                </label>
                <input
                  id="busca-home-texto"
                  type="text"
                  value={busca}
                  onChange={(event) => setBusca(event.target.value)}
                  placeholder="Ex.: orla, lançamento, sala"
                  className="field field-compact mt-1.5"
                />
              </div>

              <div className="min-w-0 xl:col-span-3">
                <label
                  htmlFor="busca-home-regiao"
                  className="caption-label block text-[0.6875rem] text-accent-ink"
                >
                  Região
                </label>
                <div className="relative mt-1.5">
                  <select
                    id="busca-home-regiao"
                    value={regiao}
                    onChange={(event) => setRegiao(event.target.value as PropertyRegion | "")}
                    className="field field-compact appearance-none pr-9"
                  >
                    <option value="">Todas as regiões</option>
                    {(Object.keys(REGION_LABELS) as PropertyRegion[]).map((key) => (
                      <option key={key} value={key}>
                        {REGION_LABELS[key]}
                      </option>
                    ))}
                  </select>
                  <ArrowDownIcon className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-text-muted" />
                </div>
              </div>

              <div className="min-w-0 xl:col-span-2">
                <label
                  htmlFor="busca-home-tipo"
                  className="caption-label block text-[0.6875rem] text-accent-ink"
                >
                  Tipo
                </label>
                <div className="relative mt-1.5">
                  <select
                    id="busca-home-tipo"
                    value={tipo}
                    onChange={(event) => setTipo(event.target.value as PropertyType | "")}
                    className="field field-compact appearance-none pr-9"
                  >
                    <option value="">Todos os tipos</option>
                    {(Object.keys(TYPE_LABELS) as PropertyType[]).map((key) => (
                      <option key={key} value={key}>
                        {TYPE_LABELS[key]}
                      </option>
                    ))}
                  </select>
                  <ArrowDownIcon className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-text-muted" />
                </div>
              </div>

              <div className="min-w-0 xl:col-span-2">
                <label
                  htmlFor="busca-home-quartos"
                  className="caption-label block text-[0.6875rem] text-accent-ink"
                >
                  Quartos
                </label>
                <div className="relative mt-1.5">
                  <select
                    id="busca-home-quartos"
                    value={quartos}
                    onChange={(event) => setQuartos(event.target.value)}
                    className="field field-compact appearance-none pr-9"
                  >
                    <option value="">Qualquer</option>
                    {BEDROOM_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  <ArrowDownIcon className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-text-muted" />
                </div>
              </div>

              <div className="min-w-0 sm:col-span-2 xl:col-span-2">
                <button
                  type="submit"
                  className="btn-primary min-h-[44px] w-full px-4 text-[0.875rem] whitespace-nowrap sm:min-h-[42px]"
                >
                  <SearchIcon className="h-4 w-4 shrink-0" />
                  Buscar imóveis
                </button>
              </div>
            </div>
          </form>

          <p className="mt-2.5 text-[0.75rem] text-text-muted">
            Foto de abertura: orla do Recife (imagem ilustrativa da região, não de um imóvel à
            venda).
          </p>
        </Container>
      </section>

      {/* Empreendimentos em destaque (hierarquia: 1 destaque largo + 3 em grade) */}
      <section
        id="destaques"
        aria-labelledby="titulo-destaques"
        className="bg-background py-14 sm:py-18 lg:py-22"
      >
        <Container>
          <Reveal className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <Eyebrow>Seleção em destaque · Pernambuco</Eyebrow>
              <h2
                id="titulo-destaques"
                className="mt-3 font-display text-[clamp(1.5rem,6.5vw,1.75rem)] leading-[1.12] font-semibold tracking-[-0.01em] text-balance break-words text-primary sm:text-[2.25rem] lg:text-[2.5rem]"
              >
                Empreendimentos para conhecer
              </h2>
            </div>

            <Link to="/imoveis" className="btn-secondary btn-sm self-start sm:self-auto">
              Ver catálogo completo ({published.length})
              <ArrowRightIcon className="h-4 w-4 shrink-0" />
            </Link>
          </Reveal>

          {hasDemoItems && (
            <Reveal delay={0.05} className="mt-6">
              <DemoNotice compact />
            </Reveal>
          )}

          {leadProperty ? (
            <div className="mt-8 space-y-6">
              <Reveal>
                <PropertyCard
                  property={leadProperty}
                  reviewSummary={reviewSummaryByProperty.get(leadProperty.id)}
                  featuredLead
                />
              </Reveal>

              {secondaryFeatured.length > 0 && (
                <Stagger className="grid gap-6 md:grid-cols-2 lg:grid-cols-3" stagger={0.06}>
                  {secondaryFeatured.map((property) => (
                    <StaggerItem key={property.id}>
                      <PropertyCard
                        property={property}
                        reviewSummary={reviewSummaryByProperty.get(property.id)}
                      />
                    </StaggerItem>
                  ))}
                </Stagger>
              )}

              {published.length > secondaryFeatured.length + 1 && (
                <div className="pt-2 text-center">
                  <Link to="/imoveis" className="btn-primary">
                    Ver todos os {published.length} empreendimentos
                    <ArrowRightIcon className="h-[18px] w-[18px] shrink-0" />
                  </Link>
                </div>
              )}
            </div>
          ) : (
            <div className="mt-8 rounded-[1.25rem] border border-border bg-surface p-8 text-center">
              <p className="text-[1rem] text-text-muted">
                Nenhum empreendimento publicado no momento. Fale com Allan Sales pelo WhatsApp para
                receber as opções disponíveis.
              </p>
            </div>
          )}
        </Container>
      </section>

      {/* Categorias */}
      <section
        id="categorias"
        aria-labelledby="titulo-categorias"
        className="border-y border-border bg-surface-elevated py-14 sm:py-18 lg:py-22"
      >
        <Container>
          <Reveal className="max-w-2xl">
            <Eyebrow>Categorias</Eyebrow>
            <h2
              id="titulo-categorias"
              className="mt-3 font-display text-[1.75rem] leading-[1.12] font-semibold tracking-[-0.01em] text-balance text-primary sm:text-[2.25rem] lg:text-[2.5rem]"
            >
              Escolha pelo seu objetivo
            </h2>
            <p className="mt-3 max-w-xl text-[1rem] leading-[1.65] text-text-muted sm:text-[1.0625rem]">
              Abra o catálogo já filtrado pelo perfil de imóvel que faz sentido para o seu momento.
            </p>
          </Reveal>

          <Stagger className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" stagger={0.05}>
            {CATEGORY_CARDS.map((category) => {
              const count = published.filter((item) => item.category === category.id).length;
              return (
                <StaggerItem key={category.id}>
                  <Link
                    to={buildCatalogPath({ categoria: category.id })}
                    className="group flex h-full flex-col justify-between rounded-[1.25rem] border border-border bg-surface p-6 shadow-[var(--shadow-card)] transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-[var(--shadow-card-hover)]"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-surface-elevated text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-white">
                          {renderCategoryIcon(category.iconName)}
                        </span>
                        <span className="caption-label rounded-full bg-surface-elevated px-3 py-1 text-[0.6875rem] text-accent-ink tabular-nums">
                          {pluralize(count, "opção", "opções")}
                        </span>
                      </div>
                      <h3 className="mt-4 font-sans text-[1.125rem] leading-[1.3] font-semibold text-text-primary transition-colors duration-200 group-hover:text-primary sm:text-[1.25rem]">
                        {category.title}
                      </h3>
                      <p className="mt-2 text-[0.9375rem] leading-[1.6] text-text-muted">
                        {category.description}
                      </p>
                    </div>

                    <span className="mt-5 inline-flex items-center gap-1.5 text-[0.875rem] font-semibold text-primary">
                      Filtrar categoria
                      <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                </StaggerItem>
              );
            })}
          </Stagger>
        </Container>
      </section>

      {/* Faixa de autoridade (vinho profundo — faixa escura pontual #2) */}
      <section
        aria-labelledby="titulo-autoridade"
        className="bg-primary py-14 text-background sm:py-18 lg:py-22"
      >
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            <Reveal className="lg:col-span-5">
              <Eyebrow tone="dark">Atuação em Pernambuco</Eyebrow>
              <h2
                id="titulo-autoridade"
                className="mt-3 font-display text-[1.75rem] leading-[1.12] font-semibold tracking-[-0.01em] text-white sm:text-[2.25rem] lg:text-[2.5rem]"
              >
                Clareza para decidir com segurança
              </h2>

              <div className="mt-7 rounded-[1.25rem] border border-white/15 bg-dark/45 p-6">
                <p className="caption-label text-[0.6875rem] text-accent">
                  Dado do perfil · confirmar antes de publicar
                </p>
                <p className="mt-2 font-display text-[clamp(1.8rem,7.5vw,2.25rem)] leading-[1.08] font-semibold tracking-[-0.01em] text-white tabular-nums sm:text-[2.75rem]">
                  +R$ 40 milhões
                </p>
                <p className="mt-1 text-[1rem] font-semibold text-background">em vendas em 2025</p>
                <p className="mt-2.5 text-[0.8125rem] leading-relaxed text-text-on-dark-muted">
                  Informação da apresentação pública do perfil do corretor. Aguardando confirmação
                  de Allan Sales antes da publicação definitiva.
                </p>
              </div>
            </Reveal>

            <Stagger className="grid gap-4 sm:grid-cols-2 lg:col-span-7" stagger={0.06}>
              {TRUST_PILLARS.map((pillar) => (
                <StaggerItem key={pillar.title}>
                  <div className="flex h-full flex-col rounded-[1.25rem] border border-white/15 bg-white/[0.06] p-6">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-accent/40 bg-dark/40">
                      {renderPillarIcon(pillar.icon)}
                    </span>
                    <h3 className="mt-4 font-sans text-[1.125rem] leading-[1.3] font-semibold text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-[0.9375rem] leading-[1.6] text-text-on-dark-muted">
                      {pillar.text}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </Container>
      </section>

      {/* Regiões atendidas */}
      <section
        id="regioes"
        aria-labelledby="titulo-regioes"
        className="bg-background py-14 sm:py-18 lg:py-22"
      >
        <Container>
          <Reveal className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <Eyebrow>Regiões atendidas</Eyebrow>
              <h2
                id="titulo-regioes"
                className="mt-3 font-display text-[1.75rem] leading-[1.12] font-semibold tracking-[-0.01em] text-balance text-primary sm:text-[2.25rem] lg:text-[2.5rem]"
              >
                Do Recife ao litoral sul de Pernambuco
              </h2>
            </div>

            <a
              href={whatsappUrlAbout("Quero confirmar se você atende no meu bairro ou praia.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 self-start text-[0.875rem] font-semibold text-primary underline decoration-accent underline-offset-[6px] transition-colors duration-200 hover:text-primary-hover sm:self-auto"
            >
              Consultar outro bairro ou cidade
              <ArrowRightIcon className="h-4 w-4 shrink-0" />
            </a>
          </Reveal>

          <Stagger className="mt-8 grid gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3" stagger={0.07}>
            {REGION_CARDS.map((region) => {
              const count = published.filter((item) => item.region === region.id).length;
              return (
                <StaggerItem key={region.id}>
                  <Link
                    to={buildCatalogPath({ regiao: region.id })}
                    className="group flex h-full flex-col overflow-hidden rounded-[1.25rem] border border-border bg-surface p-3 shadow-[var(--shadow-card)] transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-[var(--shadow-card-hover)]"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden rounded-[1rem] bg-dark">
                      <img
                        src={region.image}
                        alt={region.imageAlt}
                        width={960}
                        height={720}
                        loading="lazy"
                        decoding="async"
                        className="photo-warm h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                      />
                      <div aria-hidden="true" className="overlay-photo absolute inset-0" />
                      <div className="absolute inset-x-4 bottom-3.5 flex items-end justify-between gap-2">
                        <span className="caption-label text-[0.6875rem] text-accent">
                          {region.subtitle}
                        </span>
                        <span className="caption-label rounded-full bg-dark/80 px-2.5 py-0.5 text-[0.625rem] text-white tabular-nums backdrop-blur-sm">
                          {pluralize(count, "modelo", "modelos")}
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-1 flex-col px-2.5 pt-4 pb-2">
                      <h3 className="font-sans text-[1.125rem] leading-[1.3] font-semibold text-text-primary transition-colors duration-200 group-hover:text-primary sm:text-[1.25rem]">
                        {region.title}
                      </h3>
                      <p className="mt-2 text-[0.9375rem] leading-[1.6] text-text-muted">
                        {region.description}
                      </p>
                      <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[0.875rem] font-semibold text-primary">
                        Ver opções na região
                        <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </Link>
                </StaggerItem>
              );
            })}
          </Stagger>

          <p className="mt-4 text-[0.75rem] leading-relaxed text-text-muted">
            Fotos ilustrativas das regiões. A lista exata de bairros e praias atendidos
            presencialmente é confirmada com Allan Sales no atendimento.
          </p>
        </Container>
      </section>

      {/* Como funciona */}
      <section
        id="como-funciona"
        aria-labelledby="titulo-como-funciona"
        className="border-y border-border bg-surface-elevated py-14 sm:py-18 lg:py-22"
      >
        <Container>
          <Reveal className="max-w-2xl">
            <Eyebrow>Como funciona</Eyebrow>
            <h2
              id="titulo-como-funciona"
              className="mt-3 font-display text-[1.75rem] leading-[1.12] font-semibold tracking-[-0.01em] text-primary sm:text-[2.25rem] lg:text-[2.5rem]"
            >
              Três passos, do primeiro contato à visita
            </h2>
          </Reveal>

          <Stagger className="mt-8 grid gap-5 sm:gap-6 md:grid-cols-3" stagger={0.07}>
            {STEPS.map((step) => (
              <StaggerItem key={step.number}>
                <div className="flex h-full flex-col rounded-[1.25rem] border border-border bg-surface p-6">
                  <div className="flex items-center gap-3">
                    <span className="font-display text-[1.75rem] leading-none font-semibold text-primary tabular-nums">
                      {step.number}
                    </span>
                    <span aria-hidden="true" className="h-[1.5px] w-8 bg-accent" />
                  </div>
                  <h3 className="mt-4 font-sans text-[1.125rem] leading-[1.3] font-semibold text-text-primary sm:text-[1.25rem]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[0.9375rem] leading-[1.65] text-text-muted">
                    {step.text}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* Sobre Allan Sales */}
      <section
        id="sobre"
        aria-labelledby="titulo-sobre"
        className="bg-background py-14 sm:py-18 lg:py-22"
      >
        <Container className="grid gap-10 md:grid-cols-12 md:items-center lg:gap-14">
          <Reveal className="md:col-span-5 lg:col-span-6">
            <figure className="mx-auto max-w-[508px] md:mx-0">
              <div className="overflow-hidden rounded-[1.25rem] border border-border bg-surface p-3 shadow-[var(--shadow-card)]">
                <div className="overflow-hidden rounded-[1rem] bg-dark">
                  <div className="relative aspect-square w-full overflow-hidden bg-[#a4a8ac]">
                    <img
                      src={BROKER_PHOTO}
                      alt="Retrato de Allan Sales, corretor de imóveis, vestindo paletó escuro e camisa clara."
                      width={483}
                      height={483}
                      loading="lazy"
                      decoding="async"
                      className="photo-warm h-full w-full object-cover object-top"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-dark/55 to-transparent"
                    />
                  </div>

                  <div className="fallback-wine flex flex-wrap items-end justify-between gap-3 border-t border-accent/55 px-5 py-4 text-background sm:px-6 sm:py-5">
                    <div>
                      <span aria-hidden="true" className="block h-[1.5px] w-8 bg-accent" />
                      <p className="mt-2 font-display text-[1.5rem] leading-tight font-semibold tracking-[-0.01em] text-white sm:text-[1.75rem]">
                        {SITE_CONFIG.brand.name}
                      </p>
                      <p className="caption-label mt-1 text-[0.6875rem] text-accent">
                        {SITE_CONFIG.brand.role}
                      </p>
                    </div>
                    <p className="text-[0.75rem] text-text-on-dark-muted">
                      {SITE_CONFIG.brand.regionShort}
                    </p>
                  </div>
                </div>
              </div>
              <figcaption className="mt-2.5 text-center text-[0.75rem] leading-relaxed text-text-muted md:text-left">
                Foto de perfil de Allan Sales. Substituir por retrato em maior resolução quando
                disponível.
              </figcaption>
            </figure>
          </Reveal>

          <Reveal className="md:col-span-7 lg:col-span-6" delay={0.08}>
            <Eyebrow>Quem vai te atender</Eyebrow>
            <h2
              id="titulo-sobre"
              className="mt-3 font-display text-[1.75rem] leading-[1.12] font-semibold tracking-[-0.01em] text-balance text-primary sm:text-[2.25rem] lg:text-[2.5rem]"
            >
              Atendimento próximo, direto no WhatsApp
            </h2>

            <div className="mt-4 space-y-4 text-[1rem] leading-[1.65] text-text-muted sm:text-[1.0625rem]">
              <p>
                Sou {SITE_CONFIG.brand.name}, corretor de imóveis em{" "}
                {SITE_CONFIG.brand.regionFull}, com foco em empreendimentos Moura Dubeux no
                Nordeste. Meu trabalho começa ouvindo a sua rotina, o seu objetivo e o que não pode
                faltar no próximo endereço.
              </p>
              <p>
                Se uma opção não fizer sentido para o seu momento, eu digo com franqueza. Se alguma
                informação depender de confirmação da construtora ou do proprietário, busco a
                resposta oficial antes de avançarmos.
              </p>
            </div>

            <div className="mt-6 rounded-[1.25rem] border border-border bg-surface p-5">
              <p className="caption-label text-[0.6875rem] text-accent-ink">
                Registro profissional e atuação
              </p>
              <p className="mt-1.5 text-[0.9375rem] font-semibold text-text-primary">
                {SITE_CONFIG.credentials.creci.publicFallback}
              </p>
              <p className="mt-1 text-[0.8125rem] leading-relaxed text-text-muted">
                {SITE_CONFIG.brand.independenceNotice}
              </p>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp w-full sm:w-auto"
              >
                <WhatsAppIcon className="h-[18px] w-[18px] shrink-0" />
                Conversar com Allan
              </a>
              <a
                href={SITE_CONFIG.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary w-full sm:w-auto"
              >
                <InstagramIcon className="h-[18px] w-[18px] shrink-0" />
                {SITE_CONFIG.contact.instagramHandle}
              </a>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Avaliações de clientes (exibida somente quando há avaliações publicadas no /admin) */}
      {hasReviews && (
        <section
          id="avaliacoes"
          aria-labelledby="titulo-avaliacoes"
          className="border-t border-border bg-surface-elevated py-14 sm:py-18 lg:py-22"
        >
          <Container>
            <Reveal className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <Eyebrow>Avaliações</Eyebrow>
                <h2
                  id="titulo-avaliacoes"
                  className="mt-3 font-display text-[1.75rem] leading-[1.12] font-semibold tracking-[-0.01em] text-balance text-primary sm:text-[2.25rem] lg:text-[2.5rem]"
                >
                  O que diz quem já atendemos.
                </h2>
              </div>

              <div className="inline-flex items-center gap-3 self-start rounded-[1.25rem] border border-border bg-surface px-4 py-3 sm:self-auto">
                <span className="font-display text-[1.85rem] leading-none font-semibold text-primary tabular-nums">
                  {formatRating(reviewStats.average)}
                </span>
                <div className="leading-tight">
                  <StarRating rating={reviewStats.average} size="xs" />
                  <p className="mt-1 text-[0.75rem] text-text-muted tabular-nums">
                    {pluralize(reviewStats.count, "avaliação", "avaliações")}
                  </p>
                </div>
              </div>
            </Reveal>

            <Stagger className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3" stagger={0.06}>
              {highlightedReviews.map((review) => {
                const linked = review.propertyId ? propertyById.get(review.propertyId) : null;
                return (
                  <StaggerItem key={review.id}>
                    <article className="flex h-full flex-col justify-between rounded-[1.25rem] border border-border bg-surface p-6 shadow-[var(--shadow-card)]">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <StarRating rating={review.rating} size="sm" />
                          {review.isDemo && (
                            <span className="caption-label rounded-full bg-surface-elevated px-2.5 py-0.5 text-[0.625rem] text-accent-ink">
                              Demonstração
                            </span>
                          )}
                        </div>
                        <p className="mt-4 text-[0.9375rem] leading-[1.65] text-text-primary">
                          “{review.comment}”
                        </p>
                      </div>

                      <div className="mt-5 border-t border-border pt-4">
                        <p className="text-[0.9375rem] font-semibold text-primary">
                          {review.authorName}
                        </p>
                        <p className="mt-0.5 text-[0.75rem] text-text-muted">
                          {[review.authorRole, review.source, formatDateBR(review.date)]
                            .filter(Boolean)
                            .join(" · ")}
                        </p>
                        {linked && (
                          <Link
                            to={buildPropertyPath(linked.slug)}
                            className="mt-2 inline-flex items-center gap-1 text-[0.75rem] font-semibold text-accent-ink underline underline-offset-4 hover:text-primary"
                          >
                            {linked.title}
                          </Link>
                        )}
                      </div>
                    </article>
                  </StaggerItem>
                );
              })}
            </Stagger>
          </Container>
        </section>
      )}

      {/* Dúvidas frequentes */}
      <section
        id="duvidas"
        aria-labelledby="titulo-duvidas"
        className={`border-t border-border ${hasReviews ? "bg-background" : "bg-surface-elevated"} py-14 sm:py-18 lg:py-22`}
      >
        <Container className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5">
            <Eyebrow>Dúvidas frequentes</Eyebrow>
            <h2
              id="titulo-duvidas"
              className="mt-3 font-display text-[1.75rem] leading-[1.12] font-semibold tracking-[-0.01em] text-balance text-primary sm:text-[2.25rem] lg:text-[2.5rem]"
            >
              Perguntas comuns antes de começar
            </h2>
            <p className="mt-3 max-w-md text-[1rem] leading-[1.65] text-text-muted">
              Se a sua dúvida não estiver na lista, envie uma mensagem diretamente pelo WhatsApp.
            </p>
            <a
              href={whatsappUrlAbout("Tenho uma dúvida antes de começar.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary btn-sm mt-6"
            >
              Fazer uma pergunta
              <ArrowRightIcon className="h-4 w-4 shrink-0" />
            </a>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.06}>
            <div className="divide-y divide-border border-y border-border">
              {FAQS.map((faq, index) => (
                <AccordionItem
                  key={faq.question}
                  question={faq.question}
                  answer={faq.answer}
                  defaultOpen={index === 0}
                />
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Contato */}
      <section
        id="contato"
        aria-labelledby="titulo-contato"
        className={`border-t border-border ${hasReviews ? "bg-surface-elevated" : "bg-background"} py-14 sm:py-18 lg:py-22`}
      >
        <Container className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5">
            <Eyebrow>Contato</Eyebrow>
            <h2
              id="titulo-contato"
              className="mt-3 font-display text-[1.75rem] leading-[1.12] font-semibold tracking-[-0.01em] text-balance text-primary sm:text-[2.25rem] lg:text-[2.5rem]"
            >
              O próximo passo é uma conversa
            </h2>

            <p className="mt-3 max-w-md text-[1rem] leading-[1.65] text-text-muted">
              Preencha o formulário ou chame diretamente pelo WhatsApp.{" "}
              {SITE_CONFIG.brand.shortName} envia plantas, valores e opções reais conforme o que
              você busca.
            </p>

            <div className="mt-6 flex items-center gap-3.5 rounded-[1.25rem] border border-border bg-surface p-4 shadow-[var(--shadow-card)]">
              <BrokerAvatar size="lg" alt="" />
              <div className="min-w-0 leading-tight">
                <p className="caption-label text-[0.625rem] text-accent-ink">Quem responde</p>
                <p className="mt-1 truncate font-sans text-[1.0625rem] font-semibold text-text-primary">
                  {SITE_CONFIG.brand.name}
                </p>
                <p className="mt-0.5 truncate text-[0.8125rem] text-text-muted">
                  {SITE_CONFIG.brand.role} · {SITE_CONFIG.brand.regionShort}
                </p>
              </div>
            </div>

            <dl className="mt-7 space-y-4 border-t border-border pt-6">
              <div>
                <dt className="caption-label text-[0.6875rem] text-accent-ink">WhatsApp</dt>
                <dd className="mt-1">
                  <a
                    href={whatsappUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[1rem] font-semibold text-primary underline decoration-accent underline-offset-[5px] tabular-nums transition-colors hover:text-primary-hover"
                  >
                    <PhoneIcon className="h-4 w-4 text-accent-ink" />
                    {SITE_CONFIG.contact.whatsappDisplay}
                  </a>
                </dd>
              </div>

              <div>
                <dt className="caption-label text-[0.6875rem] text-accent-ink">Instagram</dt>
                <dd className="mt-1">
                  <a
                    href={SITE_CONFIG.contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[0.9375rem] font-medium text-text-primary underline-offset-4 transition-colors hover:text-primary hover:underline"
                  >
                    <InstagramIcon className="h-4 w-4 text-accent-ink" />
                    {SITE_CONFIG.contact.instagramHandle}
                  </a>
                </dd>
              </div>

              <div>
                <dt className="caption-label text-[0.6875rem] text-accent-ink">
                  Região de atuação
                </dt>
                <dd className="mt-1 text-[0.9375rem] text-text-muted">
                  {SITE_CONFIG.brand.regionFull}
                </dd>
              </div>
            </dl>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.08}>
            <ContactForm />
          </Reveal>
        </Container>
      </section>
    </>
  );
}
