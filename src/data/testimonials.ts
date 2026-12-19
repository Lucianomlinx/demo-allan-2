/**
 * Depoimentos de exemplo exibidos na home.
 * Os nomes, contextos e textos são FICTÍCIOS e servem apenas para demonstrar
 * o layout. Substitua por avaliações reais de clientes antes de publicar.
 */
export interface Testimonial {
  name: string;
  context: string;
  quote: string;
}

export const testimonials: Testimonial[] = [
  {
    name: "Marina Vasconcelos",
    context: "Proprietária em Candeias",
    quote:
      "Vendi meu imóvel em Candeias dentro do prazo que eu precisava e pelo valor que esperava. Cada etapa foi acompanhada de perto, com retorno rápido até a assinatura.",
  },
  {
    name: "Rafael Monteiro",
    context: "Comprador em Boa Viagem",
    quote:
      "Tinha pressa e pouca paciência para visitar dezenas de imóveis. Allan ouviu o que eu precisava e mostrou só o que fazia sentido. Fechamos em poucas semanas.",
  },
  {
    name: "Camila Duarte",
    context: "Investidora no Pina",
    quote:
      "Recebi uma análise honesta sobre localização, custos e potencial de valorização antes de decidir. Foi essa clareza que me deu segurança para investir.",
  },
];
