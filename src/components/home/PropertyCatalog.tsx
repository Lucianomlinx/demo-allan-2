"use client";

import { ChevronDown, RotateCcw, Search, SearchX } from "lucide-react";
import Link from "next/link";
import { useMemo } from "react";
import { PropertyCard } from "@/components/properties/PropertyCard";
import { Eyebrow } from "@/components/ui/Eyebrow";
import {
  BEDROOM_OPTIONS,
  DEFAULT_FILTERS,
  PRICE_RANGES,
  PROPERTY_TYPE_OPTIONS,
  SORT_OPTIONS,
  filterAndSortProperties,
} from "@/lib/filters";
import { countLabel } from "@/lib/format";
import type {
  PriceRangeValue,
  Property,
  PropertyFilters,
  PropertyType,
  SortOption,
} from "@/lib/types";

interface PropertyCatalogProps {
  properties: Property[];
  neighborhoods: string[];
  filters: PropertyFilters;
  onFiltersChange: (filters: PropertyFilters) => void;
}

interface FilterSelectProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  className?: string;
  children: React.ReactNode;
}

function FilterSelect({
  id,
  label,
  value,
  onChange,
  className,
  children,
}: FilterSelectProps) {
  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.18em] text-navy-500"
      >
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="h-11 w-full cursor-pointer appearance-none rounded-[2px] border border-navy-950/15 bg-white pl-3.5 pr-9 text-sm font-semibold text-navy-950 transition-colors focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/15"
        >
          {children}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-400"
          aria-hidden="true"
        />
      </div>
    </div>
  );
}

export function PropertyCatalog({
  properties,
  neighborhoods,
  filters,
  onFiltersChange,
}: PropertyCatalogProps) {
  const results = useMemo(
    () => filterAndSortProperties(properties, filters),
    [properties, filters],
  );

  const activeFiltersCount = [
    filters.query.trim() !== "",
    filters.type !== "todos",
    filters.neighborhood !== "todos",
    filters.minBedrooms > 0,
    filters.priceRange !== "todos",
  ].filter(Boolean).length;

  const hasCustomSort = filters.sort !== "recentes";
  const canReset = activeFiltersCount > 0 || hasCustomSort;

  function updateFilter<K extends keyof PropertyFilters>(
    key: K,
    value: PropertyFilters[K],
  ) {
    onFiltersChange({ ...filters, [key]: value });
  }

  function clearFilters() {
    onFiltersChange(DEFAULT_FILTERS);
  }

  return (
    <div id="catalogo" className="scroll-mt-28">
      <div className="mx-auto max-w-2xl text-center">
        <Eyebrow className="justify-center">Catálogo completo</Eyebrow>
        <h2
          id="catalogo-title"
          className="mt-4 font-display text-4xl font-extrabold leading-[1.05] tracking-[-0.025em] text-navy-950 sm:text-[2.75rem]"
        >
          Seu próximo endereço <span className="text-gold-600">está aqui</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-navy-600">
          Filtre por tipo, bairro, quartos e faixa de valor. Passe as fotos de
          cada imóvel e compare as opções com calma.
        </p>
      </div>

      <div className="mt-9 rounded-[2px] border border-navy-950/10 bg-mist p-4 sm:p-5 lg:p-6">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12">
          <div className="sm:col-span-2 lg:col-span-4">
            <label
              htmlFor="catalog-search"
              className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.18em] text-navy-500"
            >
              Buscar por texto
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-400"
                aria-hidden="true"
              />
              <input
                id="catalog-search"
                type="search"
                value={filters.query}
                onChange={(event) => updateFilter("query", event.target.value)}
                placeholder="Código, bairro, título..."
                className="h-11 w-full rounded-[2px] border border-navy-950/15 bg-white pl-10 pr-3.5 text-sm text-navy-950 placeholder:text-navy-400 transition-colors focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/15"
              />
            </div>
          </div>

          <FilterSelect
            id="catalog-type"
            label="Tipo de imóvel"
            value={filters.type}
            onChange={(value) =>
              updateFilter("type", value as PropertyType | "todos")
            }
            className="lg:col-span-2"
          >
            {PROPERTY_TYPE_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </FilterSelect>

          <FilterSelect
            id="catalog-neighborhood"
            label="Bairro"
            value={filters.neighborhood}
            onChange={(value) => updateFilter("neighborhood", value)}
            className="lg:col-span-2"
          >
            <option value="todos">Todos os bairros</option>
            {neighborhoods.map((neighborhood) => (
              <option key={neighborhood} value={neighborhood}>
                {neighborhood}
              </option>
            ))}
          </FilterSelect>

          <FilterSelect
            id="catalog-price"
            label="Faixa de preço"
            value={filters.priceRange}
            onChange={(value) =>
              updateFilter("priceRange", value as PriceRangeValue)
            }
            className="lg:col-span-2"
          >
            {PRICE_RANGES.map((range) => (
              <option key={range.value} value={range.value}>
                {range.label}
              </option>
            ))}
          </FilterSelect>

          <FilterSelect
            id="catalog-sort"
            label="Ordenar por"
            value={filters.sort}
            onChange={(value) => updateFilter("sort", value as SortOption)}
            className="lg:col-span-2"
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </FilterSelect>
        </div>

        <div className="mt-4 flex flex-col gap-3.5 border-t border-navy-950/[0.07] pt-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-navy-500">
              Quartos
            </span>
            <div
              className="flex flex-wrap items-center gap-1.5"
              role="group"
              aria-label="Filtrar por número mínimo de quartos"
            >
              {BEDROOM_OPTIONS.map((option) => {
                const isActive = filters.minBedrooms === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => updateFilter("minBedrooms", option.value)}
                    className={
                      isActive
                        ? "rounded-[2px] border border-navy-950 bg-navy-950 px-3.5 py-1.5 text-xs font-bold text-white transition-colors"
                        : "rounded-[2px] border border-navy-950/15 bg-white px-3.5 py-1.5 text-xs font-semibold text-navy-600 transition-colors hover:border-navy-950/50 hover:text-navy-950"
                    }
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={clearFilters}
            disabled={!canReset}
            className="inline-flex items-center gap-1.5 self-start text-xs font-bold text-navy-600 transition-colors hover:text-gold-600 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:text-navy-600 sm:self-auto"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Limpar filtros
          </button>
        </div>
      </div>

      <div
        className="mt-7 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between"
        aria-live="polite"
      >
        <p className="font-display text-xl font-bold tracking-[-0.015em] text-navy-950">
          {results.length === 0
            ? "Nenhum imóvel encontrado"
            : countLabel(
                results.length,
                "imóvel encontrado",
                "imóveis encontrados",
              )}
        </p>
        <p className="text-xs text-navy-500">
          {activeFiltersCount > 0
            ? countLabel(activeFiltersCount, "filtro aplicado", "filtros aplicados")
            : "Resultados atualizados em tempo real."}
        </p>
      </div>

      {results.length > 0 ? (
        <div className="mt-5 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {results.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      ) : (
        <div className="mt-5 rounded-[2px] border border-dashed border-navy-950/25 bg-mist px-6 py-12 text-center sm:py-14">
          <span className="mx-auto grid h-12 w-12 place-items-center rounded-[2px] bg-gold-soft text-gold-600">
            <SearchX className="h-5 w-5" aria-hidden="true" />
          </span>
          <h3 className="mt-4 font-display text-2xl font-extrabold tracking-[-0.02em] text-navy-950">
            Não encontramos imóveis com esses filtros.
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-navy-600">
            Tente ampliar a faixa de valor ou remover algum filtro. Se preferir,
            conte o que procura para Allan Sales e receba opções selecionadas.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex w-full items-center justify-center rounded-[2px] border border-navy-950/25 bg-white px-6 py-3 text-sm font-bold text-navy-950 transition-colors hover:border-navy-950 sm:w-auto"
            >
              Limpar filtros
            </button>
            <Link
              href="#contato"
              className="inline-flex w-full items-center justify-center rounded-[2px] bg-navy-950 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-gold-500 hover:text-navy-950 sm:w-auto"
            >
              Contar o que procuro
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
