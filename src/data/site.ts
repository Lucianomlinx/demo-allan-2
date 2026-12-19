/**
 * Dados do corretor e links do site.
 * Este é o único arquivo que precisa ser editado para trocar telefone,
 * CRECI, Instagram, foto e link da MLINX.
 */
export interface SiteConfig {
  name: string;
  role: string;
  creci: string;
  /** `raw`: somente números com DDI + DDD (ex.: 5581999999999). */
  whatsapp: {
    raw: string;
    display: string;
  };
  instagram: {
    handle: string;
    url: string;
  };
  regions: readonly string[];
  /** Bairros usados nos filtros de busca. */
  searchNeighborhoods: readonly string[];
  positioning: string;
  /** Especialidades exibidas na seção "Sobre". */
  specialties: readonly string[];
  photoUrl: string;
  photoAlt: string;
  photoIsPlaceholder: boolean;
  /** Imagem de fundo do hero e da seção de contato. */
  heroImage: string;
  /** URL pública do site (usada como base para metadados). */
  siteUrl: string;
  developer: {
    name: string;
    /** Placeholder: troque pela URL real da MLINX. */
    url: string;
  };
}

export const siteConfig: SiteConfig = {
  name: "Allan Sales",
  role: "Corretor de Imóveis",
  creci: "CRECI [CRECI_DO_ALLAN]",
  whatsapp: {
    raw: "55819XXXXXXXX",
    display: "(81) 9XXXX-XXXX",
  },
  instagram: {
    handle: "@instagram_allan",
    url: "https://www.instagram.com/instagram_allan/",
  },
  regions: [
    "Boa Viagem",
    "Pina",
    "Candeias",
    "Barra de Jangada",
    "Recife e Região Metropolitana",
  ],
  searchNeighborhoods: ["Boa Viagem", "Pina", "Candeias", "Barra de Jangada"],
  positioning:
    "Atendimento consultivo, transparente e direto para compra, venda e investimento imobiliário.",
  specialties: [
    "Compra e venda",
    "Investimento imobiliário",
    "Atendimento consultivo",
    "Recife e Região Metropolitana",
  ],
  photoUrl: "/images/allan-placeholder.jpg",
  photoAlt:
    "Allan Sales, corretor de imóveis, observando a cidade pela janela (foto ilustrativa)",
  photoIsPlaceholder: true,
  heroImage: "/images/hero-bg.jpg",
  siteUrl: "https://allansales.example",
  developer: {
    name: "MLINX",
    url: "https://mlinx.example",
  },
};
