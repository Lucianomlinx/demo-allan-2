export type PropertyType =
  | "apartamento"
  | "casa"
  | "flat"
  | "terreno-comercial";

export type PropertyStatus =
  | "Destaque"
  | "Lançamento"
  | "Pronto para morar"
  | "Oportunidade";

export type NearbyCategory =
  | "mercado"
  | "saude"
  | "educacao"
  | "academia"
  | "lazer"
  | "transporte"
  | "comercio";

export interface NearbyPlace {
  name: string;
  category: NearbyCategory;
  /** Distância estimada em metros a partir do imóvel. */
  distanceMeters: number;
}

export interface Property {
  /** Identificador usado na URL: /imovel/[id] */
  id: string;
  /** Código comercial exibido no site e na mensagem do WhatsApp. */
  code: string;
  title: string;
  type: PropertyType;
  neighborhood: string;
  city: string;
  priceCents: number;
  /** Valor mensal do condomínio em centavos. Use 0 quando não houver. */
  condoCents: number;
  /** Valor mensal do IPTU em centavos. Use 0 quando não houver. */
  iptuCents: number;
  areaM2: number;
  bedrooms: number;
  suites: number;
  bathrooms: number;
  parking: number;
  featured: boolean;
  active: boolean;
  status: PropertyStatus;
  images: string[];
  description: string;
  features: string[];
  nearbyPlaces: NearbyPlace[];
  /** Data ISO usada na ordenação "Mais recentes". */
  createdAt: string;
}

export type PriceRangeValue =
  | "todos"
  | "ate-450k"
  | "450k-800k"
  | "800k-1.2m"
  | "acima-1.2m";

export type SortOption = "recentes" | "menor-preco" | "maior-preco";

export interface PriceRangeOption {
  value: PriceRangeValue;
  label: string;
  minCents: number;
  maxCents: number | null;
}

export interface PropertyFilters {
  query: string;
  type: PropertyType | "todos";
  neighborhood: string;
  minBedrooms: number;
  priceRange: PriceRangeValue;
  sort: SortOption;
}

/** Filtros enviados pela busca rápida do Hero. */
export type QuickSearchValues = Pick<
  PropertyFilters,
  "type" | "neighborhood" | "priceRange"
>;
