import { siteConfig } from "@/data/site";

/** Monta um link wa.me com a mensagem já codificada. */
export function buildWhatsAppUrl(message: string): string {
  const phone = siteConfig.whatsapp.raw.replace(/\D/g, "");
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function buildGeneralContactUrl(): string {
  return buildWhatsAppUrl(
    "Olá Allan! Vi seu site e gostaria de conversar sobre imóveis em Recife e região.",
  );
}

export function buildPropertyInterestMessage(property: {
  title: string;
  code: string;
}): string {
  return `Olá Allan, tenho interesse no imóvel ${property.title} - Cód. ${property.code}. Poderia me enviar mais informações?`;
}

export function buildPropertyInterestUrl(property: {
  title: string;
  code: string;
}): string {
  return buildWhatsAppUrl(buildPropertyInterestMessage(property));
}

export function buildScheduleVisitUrl(property: {
  title: string;
  code: string;
}): string {
  return buildWhatsAppUrl(
    `Olá Allan, gostaria de agendar uma visita ao imóvel ${property.title} - Cód. ${property.code}. Quais horários estão disponíveis?`,
  );
}

export type ServiceKind = "comprar" | "vender" | "investir";

const SERVICE_MESSAGES: Record<ServiceKind, string> = {
  comprar:
    "Olá Allan! Quero comprar um imóvel e gostaria de um atendimento personalizado para encontrar opções alinhadas ao meu perfil e orçamento.",
  vender:
    "Olá Allan! Quero vender meu imóvel e gostaria de conversar sobre uma estratégia para valorizá-lo e atrair compradores qualificados.",
  investir:
    "Olá Allan! Quero investir em imóveis e gostaria de conhecer oportunidades com análise de localização e potencial de retorno.",
};

/** Link do botão "Iniciar atendimento" dos cards de serviço. */
export function buildServiceContactUrl(service: ServiceKind): string {
  return buildWhatsAppUrl(SERVICE_MESSAGES[service]);
}
