import type {
  PriceRangeOption,
  PriceRangeValue,
  Property,
  PropertyFilters,
  PropertyType,
  SortOption,
} from "./types";

export const PROPERTY_TYPE_LABELS: Record<PropertyType, string> = {
  apartamento: "Apartamento",
  casa: "Casa",
  flat: "Flat",
  "terreno-comercial": "Terreno/Comercial",
};

export const PROPERTY_TYPE_OPTIONS: ReadonlyArray<{
  value: PropertyType | "todos";
  label: string;
}> = [
  { value: "todos", label: "Todos os tipos" },
  { value: "apartamento", label: "Apartamento" },
  { value: "casa", label: "Casa" },
  { value: "flat", label: "Flat" },
  { value: "terreno-comercial", label: "Terreno/Comercial" },
];

export const PRICE_RANGES: readonly PriceRangeOption[] = [
  { value: "todos", label: "Qualquer valor", minCents: 0, maxCents: null },
  {
    value: "ate-450k",
    label: "Até R$ 450 mil",
    minCents: 0,
    maxCents: 45_000_000,
  },
  {
    value: "450k-800k",
    label: "R$ 450 mil a R$ 800 mil",
    minCents: 45_000_000,
    maxCents: 80_000_000,
  },
  {
    value: "800k-1.2m",
    label: "R$ 800 mil a R$ 1,2 milhão",
    minCents: 80_000_000,
    maxCents: 120_000_000,
  },
  {
    value: "acima-1.2m",
    label: "Acima de R$ 1,2 milhão",
    minCents: 120_000_000,
    maxCents: null,
  },
];

export const BEDROOM_OPTIONS: ReadonlyArray<{ value: number; label: string }> = [
  { value: 0, label: "Qualquer" },
  { value: 1, label: "1+" },
  { value: 2, label: "2+" },
  { value: 3, label: "3+" },
  { value: 4, label: "4+" },
];

export const SORT_OPTIONS: ReadonlyArray<{
  value: SortOption;
  label: string;
}> = [
  { value: "recentes", label: "Mais recentes" },
  { value: "menor-preco", label: "Menor preço" },
  { value: "maior-preco", label: "Maior preço" },
];

export const DEFAULT_FILTERS: PropertyFilters = {
  query: "",
  type: "todos",
  neighborhood: "todos",
  minBedrooms: 0,
  priceRange: "todos",
  sort: "recentes",
};

function normalizeText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

export function getPriceRange(value: PriceRangeValue): PriceRangeOption | undefined {
  return PRICE_RANGES.find((range) => range.value === value);
}

export function getNeighborhoods(properties: Property[]): string[] {
  return Array.from(new Set(properties.map((property) => property.neighborhood))).sort(
    (a, b) => a.localeCompare(b, "pt-BR"),
  );
}

export function sortProperties(
  properties: Property[],
  sort: SortOption,
): Property[] {
  const sorted = [...properties];

  if (sort === "menor-preco") {
    return sorted.sort((a, b) => a.priceCents - b.priceCents);
  }

  if (sort === "maior-preco") {
    return sorted.sort((a, b) => b.priceCents - a.priceCents);
  }

  return sorted.sort(
    (a, b) =>
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
}

/**
 * Filtra e ordena os imóveis no cliente.
 * Quando o catálogo passar a vir do banco, a mesma assinatura pode ser
 * reutilizada para filtrar o resultado ou ser substituída por consultas SQL.
 */
export function filterAndSortProperties(
  properties: Property[],
  filters: PropertyFilters,
): Property[] {
  const query = normalizeText(filters.query);
  const priceRange = getPriceRange(filters.priceRange);

  const filtered = properties.filter((property) => {
    if (!property.active) return false;
    if (filters.type !== "todos" && property.type !== filters.type) return false;
    if (
      filters.neighborhood !== "todos" &&
      property.neighborhood !== filters.neighborhood
    ) {
      return false;
    }
    if (filters.minBedrooms > 0 && property.bedrooms < filters.minBedrooms) {
      return false;
    }

    if (priceRange) {
      const aboveMin =
        priceRange.minCents === 0 || property.priceCents >= priceRange.minCents;
      const belowMax =
        priceRange.maxCents === null || property.priceCents < priceRange.maxCents;
      if (!aboveMin || !belowMax) return false;
    }

    if (query.length > 0) {
      const haystack = normalizeText(
        [
          property.title,
          property.code,
          property.neighborhood,
          property.city,
          PROPERTY_TYPE_LABELS[property.type],
        ].join(" "),
      );
      if (!haystack.includes(query)) return false;
    }

    return true;
  });

  return sortProperties(filtered, filters.sort);
}
