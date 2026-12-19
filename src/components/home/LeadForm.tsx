"use client";

import { CheckCircle2, Loader2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/cn";
import {
  submitLead,
  validateLead,
  type LeadErrors,
  type LeadField,
  type LeadInput,
} from "@/lib/leads";

const PROPERTY_TYPE_CHOICES = [
  "Apartamento",
  "Casa",
  "Flat",
  "Terreno/Comercial",
  "Ainda não sei",
] as const;

const BUDGET_CHOICES = [
  "Até R$ 450 mil",
  "R$ 450 mil a R$ 800 mil",
  "R$ 800 mil a R$ 1,2 milhão",
  "Acima de R$ 1,2 milhão",
  "Ainda não defini",
] as const;

const INITIAL_FORM: LeadInput = {
  name: "",
  whatsapp: "",
  propertyType: "",
  neighborhood: "",
  budget: "",
  notes: "",
};

function formatPhoneInput(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (digits.length === 0) return "";
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

function fieldClass(hasError: boolean): string {
  return cn(
    "w-full rounded-[2px] border bg-white/[0.06] px-3.5 py-3 text-base text-white placeholder:text-white/35 transition-colors focus:bg-white/10 focus:outline-none focus:ring-2 sm:text-sm [&_option]:bg-white [&_option]:text-navy-950",
    hasError
      ? "border-red-400/70 focus:border-red-400 focus:ring-red-400/15"
      : "border-white/15 focus:border-gold-400/80 focus:ring-gold-400/15",
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 text-xs font-medium text-red-300">
      {message}
    </p>
  );
}

export function LeadForm() {
  const [form, setForm] = useState<LeadInput>(INITIAL_FORM);
  const [errors, setErrors] = useState<LeadErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [resultUrl, setResultUrl] = useState<string | null>(null);

  function updateField<K extends LeadField>(field: K, value: LeadInput[K]) {
    setForm((current) => ({ ...current, [field]: value }));
    setFormError(null);
    if (errors[field]) {
      setErrors((current) => ({ ...current, [field]: undefined }));
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validationErrors = validateLead(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    setFormError(null);

    try {
      const { url } = await submitLead(form, {
        open: (targetUrl) => {
          window.open(targetUrl, "_blank", "noopener,noreferrer");
        },
      });
      setResultUrl(url);
    } catch {
      setFormError(
        "Não foi possível preparar sua mensagem agora. Tente novamente ou fale pelo WhatsApp.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (resultUrl) {
    return (
      <div className="rounded-[2px] border border-white/10 bg-white/[0.06] p-6 text-white backdrop-blur-md sm:p-9">
        <span className="grid h-12 w-12 place-items-center rounded-[2px] bg-gold-500/15 text-gold-400">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </span>
        <h3 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-[-0.02em] text-white">
          Mensagem preparada!
        </h3>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-white/70">
          O WhatsApp de Allan Sales foi aberto em uma nova aba com as suas
          preferências organizadas. Se a janela não abrir, use o botão abaixo.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:max-w-xs">
          <Link
            href={resultUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-[2px] bg-wa px-6 text-sm font-bold text-white transition-colors hover:bg-wa-dark"
          >
            <WhatsAppIcon className="h-[18px] w-[18px]" />
            Abrir WhatsApp
          </Link>
          <button
            type="button"
            onClick={() => setResultUrl(null)}
            className="inline-flex min-h-[52px] items-center justify-center rounded-[2px] border border-white/25 bg-transparent px-6 text-sm font-bold text-white transition-colors hover:bg-white/10"
          >
            Enviar outra mensagem
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-[2px] border border-white/10 bg-white/[0.06] p-5 text-white backdrop-blur-md sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-2xl font-extrabold leading-tight tracking-[-0.02em] text-white sm:text-[28px]">
            Contato rápido
          </h3>
          <p className="mt-1.5 text-sm text-white/65">
            Preencha em segundos e continue a conversa pelo WhatsApp.
          </p>
        </div>
        <span className="hidden shrink-0 rounded-[2px] border border-gold-400/25 bg-gold-500/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-gold-400 sm:inline-flex">
          Resposta pelo WhatsApp
        </span>
      </div>

      <form noValidate onSubmit={handleSubmit} className="mt-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="lead-name"
              className="mb-1.5 block text-xs font-semibold text-white/80"
            >
              Seu nome <span className="text-gold-400">*</span>
            </label>
            <input
              id="lead-name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Como podemos te chamar?"
              value={form.name}
              onChange={(event) => updateField("name", event.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "lead-name-error" : undefined}
              className={fieldClass(Boolean(errors.name))}
            />
            <FieldError id="lead-name-error" message={errors.name} />
          </div>

          <div>
            <label
              htmlFor="lead-whatsapp"
              className="mb-1.5 block text-xs font-semibold text-white/80"
            >
              Seu WhatsApp <span className="text-gold-400">*</span>
            </label>
            <input
              id="lead-whatsapp"
              name="whatsapp"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              maxLength={15}
              placeholder="(81) 99999-9999"
              value={form.whatsapp}
              onChange={(event) =>
                updateField("whatsapp", formatPhoneInput(event.target.value))
              }
              aria-invalid={Boolean(errors.whatsapp)}
              aria-describedby={
                errors.whatsapp ? "lead-whatsapp-error" : undefined
              }
              className={fieldClass(Boolean(errors.whatsapp))}
            />
            <FieldError id="lead-whatsapp-error" message={errors.whatsapp} />
          </div>

          <div>
            <label
              htmlFor="lead-property-type"
              className="mb-1.5 block text-xs font-semibold text-white/80"
            >
              Tipo de imóvel <span className="text-gold-400">*</span>
            </label>
            <select
              id="lead-property-type"
              name="propertyType"
              value={form.propertyType}
              onChange={(event) =>
                updateField("propertyType", event.target.value)
              }
              aria-invalid={Boolean(errors.propertyType)}
              aria-describedby={
                errors.propertyType ? "lead-property-type-error" : undefined
              }
              className={cn(fieldClass(Boolean(errors.propertyType)), "cursor-pointer")}
            >
              <option value="">Selecione uma opção</option>
              {PROPERTY_TYPE_CHOICES.map((choice) => (
                <option key={choice} value={choice}>
                  {choice}
                </option>
              ))}
            </select>
            <FieldError
              id="lead-property-type-error"
              message={errors.propertyType}
            />
          </div>

          <div>
            <label
              htmlFor="lead-neighborhood"
              className="mb-1.5 block text-xs font-semibold text-white/80"
            >
              Bairro desejado <span className="text-gold-400">*</span>
            </label>
            <input
              id="lead-neighborhood"
              name="neighborhood"
              type="text"
              list="lead-neighborhoods"
              autoComplete="off"
              placeholder="Ex.: Boa Viagem, Pina, Candeias..."
              value={form.neighborhood}
              onChange={(event) =>
                updateField("neighborhood", event.target.value)
              }
              aria-invalid={Boolean(errors.neighborhood)}
              aria-describedby={
                errors.neighborhood ? "lead-neighborhood-error" : undefined
              }
              className={fieldClass(Boolean(errors.neighborhood))}
            />
            <datalist id="lead-neighborhoods">
              {siteConfig.searchNeighborhoods.map((neighborhood) => (
                <option key={neighborhood} value={neighborhood} />
              ))}
            </datalist>
            <FieldError
              id="lead-neighborhood-error"
              message={errors.neighborhood}
            />
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="lead-budget"
              className="mb-1.5 block text-xs font-semibold text-white/80"
            >
              Faixa de valor <span className="text-gold-400">*</span>
            </label>
            <select
              id="lead-budget"
              name="budget"
              value={form.budget}
              onChange={(event) => updateField("budget", event.target.value)}
              aria-invalid={Boolean(errors.budget)}
              aria-describedby={errors.budget ? "lead-budget-error" : undefined}
              className={cn(fieldClass(Boolean(errors.budget)), "cursor-pointer")}
            >
              <option value="">Selecione uma faixa</option>
              {BUDGET_CHOICES.map((choice) => (
                <option key={choice} value={choice}>
                  {choice}
                </option>
              ))}
            </select>
            <FieldError id="lead-budget-error" message={errors.budget} />
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="lead-notes"
              className="mb-1.5 block text-xs font-semibold text-white/80"
            >
              Como podemos ajudar?{" "}
              <span className="font-normal text-white/40">(opcional)</span>
            </label>
            <textarea
              id="lead-notes"
              name="notes"
              rows={3}
              placeholder="Ex.: 2 quartos com vaga, perto da praia, para morar em até 6 meses."
              value={form.notes}
              onChange={(event) => updateField("notes", event.target.value)}
              className={cn(fieldClass(false), "resize-y")}
            />
          </div>
        </div>

        {formError ? (
          <p
            role="alert"
            className="mt-4 rounded-[2px] border border-red-400/30 bg-red-500/10 px-3.5 py-3 text-xs font-medium text-red-200"
          >
            {formError}
          </p>
        ) : null}

        <button
          type="submit"
          disabled={submitting}
          className="mt-5 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-[2px] bg-wa px-6 text-sm font-bold text-white transition-colors hover:bg-wa-dark disabled:cursor-wait disabled:opacity-70"
        >
          {submitting ? (
            <>
              <Loader2 className="h-[18px] w-[18px] animate-spin" aria-hidden="true" />
              Preparando mensagem...
            </>
          ) : (
            <>
              <WhatsAppIcon className="h-[18px] w-[18px]" />
              Enviar e continuar no WhatsApp
            </>
          )}
        </button>

        <p className="mt-3 text-center text-[11px] leading-relaxed text-white/50">
          Ao enviar, o WhatsApp de Allan será aberto em uma nova aba com sua
          mensagem já organizada. Seus dados são usados apenas para este
          atendimento.
        </p>
      </form>
    </div>
  );
}
