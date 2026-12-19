import { buildWhatsAppUrl } from "./whatsapp";

export interface LeadInput {
  name: string;
  whatsapp: string;
  propertyType: string;
  neighborhood: string;
  budget: string;
  notes: string;
}

export interface LeadPayload extends LeadInput {
  source: "site";
  createdAt: string;
}

export type LeadField = keyof LeadInput;
export type LeadErrors = Partial<Record<LeadField, string>>;

/**
 * Contrato de persistência de leads.
 * Na próxima fase, implemente `save` com Neon Postgres + Drizzle ORM
 * e injete o repositório em `submitLead`. O formulário não precisa mudar.
 */
export interface LeadRepository {
  save(lead: LeadPayload): Promise<void>;
}

const noopLeadRepository: LeadRepository = {
  async save() {
    // Nenhuma persistência nesta fase: o lead segue apenas para o WhatsApp.
  },
};

export function validateLead(input: LeadInput): LeadErrors {
  const errors: LeadErrors = {};
  const phoneDigits = input.whatsapp.replace(/\D/g, "");

  if (input.name.trim().length < 2) {
    errors.name = "Informe seu nome.";
  }
  if (phoneDigits.length < 10 || phoneDigits.length > 11) {
    errors.whatsapp = "Informe um WhatsApp válido, com DDD.";
  }
  if (!input.propertyType.trim()) {
    errors.propertyType = "Escolha o tipo de imóvel.";
  }
  if (input.neighborhood.trim().length < 2) {
    errors.neighborhood = "Informe o bairro ou a região desejada.";
  }
  if (!input.budget.trim()) {
    errors.budget = "Escolha uma faixa de valor.";
  }

  return errors;
}

export function buildLeadMessage(input: LeadInput): string {
  return [
    "Olá Allan! Preenchi o formulário do site e gostaria de ajuda para encontrar um imóvel.",
    "",
    `Nome: ${input.name.trim()}`,
    `WhatsApp: ${input.whatsapp.trim()}`,
    `Tipo de imóvel: ${input.propertyType.trim()}`,
    `Bairro desejado: ${input.neighborhood.trim()}`,
    `Faixa de valor: ${input.budget.trim()}`,
    `Observações: ${input.notes.trim() || "Sem observações."}`,
  ].join("\n");
}

export interface SubmitLeadOptions {
  repository?: LeadRepository;
  open?: (url: string) => void;
  now?: () => Date;
}

export interface SubmitLeadResult {
  url: string;
  payload: LeadPayload;
}

function openInNewTab(url: string): void {
  if (typeof window !== "undefined") {
    window.open(url, "_blank", "noopener,noreferrer");
  }
}

/**
 * Fluxo de envio do formulário:
 * 1. valida os campos;
 * 2. salva o lead no repositório (hoje, sem persistência; amanhã, banco);
 * 3. abre o WhatsApp com a mensagem organizada.
 */
export async function submitLead(
  input: LeadInput,
  options: SubmitLeadOptions = {},
): Promise<SubmitLeadResult> {
  const errors = validateLead(input);
  if (Object.keys(errors).length > 0) {
    throw new Error("Revise os campos destacados antes de enviar.");
  }

  const payload: LeadPayload = {
    name: input.name.trim(),
    whatsapp: input.whatsapp.trim(),
    propertyType: input.propertyType.trim(),
    neighborhood: input.neighborhood.trim(),
    budget: input.budget.trim(),
    notes: input.notes.trim(),
    source: "site",
    createdAt: (options.now ?? (() => new Date()))().toISOString(),
  };

  const repository = options.repository ?? noopLeadRepository;
  await repository.save(payload);

  const url = buildWhatsAppUrl(buildLeadMessage(payload));
  (options.open ?? openInNewTab)(url);

  return { url, payload };
}
