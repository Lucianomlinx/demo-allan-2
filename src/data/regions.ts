/**
 * Cards da seção "Regiões de atuação".
 * `neighborhood` precisa ser igual ao bairro usado nos imóveis para que o
 * card filtre o catálogo corretamente.
 */
export interface RegionCard {
  name: string;
  city: string;
  neighborhood: string;
  image: string;
  imageAlt: string;
  description: string;
  /** Crédito exibido no rodapé da imagem (fotos com licença que exige crédito). */
  credit?: string;
}

export const regionCards: RegionCard[] = [
  {
    name: "Boa Viagem",
    city: "Recife",
    neighborhood: "Boa Viagem",
    image: "/images/regioes/boa-viagem.jpg",
    imageAlt: "Orla de Boa Viagem com prédios à beira-mar (imagem ilustrativa)",
    description:
      "A orla mais desejada do Recife: beira-mar, serviços e infraestrutura completa a poucos passos.",
  },
  {
    name: "Pina",
    city: "Recife",
    neighborhood: "Pina",
    image: "/images/regioes/pina.jpg",
    imageAlt: "Vista aérea da praia do Pina com edifícios e coqueiros",
    description:
      "Perto do Parque Dona Lindu e do RioMar, com acesso rápido a Boa Viagem e ao centro.",
    credit: "Foto: Portal da Copa/ME · CC BY 3.0 BR · Wikimedia Commons",
  },
  {
    name: "Candeias",
    city: "Jaboatão dos Guararapes",
    neighborhood: "Candeias",
    image: "/images/regioes/candeias.jpg",
    imageAlt:
      "Praia de Candeias vista da praia vizinha, com coqueiros e edifícios ao fundo",
    description:
      "Praia tranquila, condomínios completos e qualidade de vida para toda a família.",
    credit: "Foto: LLuiz Antonio · CC BY-SA 2.0 · Wikimedia Commons",
  },
  {
    name: "Barra de Jangada",
    city: "Jaboatão dos Guararapes",
    neighborhood: "Barra de Jangada",
    image: "/images/regioes/barra-de-jangada.jpg",
    imageAlt:
      "Orla de Barra de Jangada ao entardecer, com edifícios altos vistos da praia",
    description:
      "Encontro do rio com o mar, com oportunidades residenciais e comerciais em crescimento.",
    credit: "Foto: UserLeonardo · CC BY-SA 4.0 · Wikimedia Commons",
  },
];
