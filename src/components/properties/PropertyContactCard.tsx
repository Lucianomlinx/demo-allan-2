import { CalendarDays } from "lucide-react";
import Link from "next/link";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { siteConfig } from "@/data/site";
import {
  formatArea,
  formatCondo,
  formatCurrency,
  formatIptu,
} from "@/lib/format";
import { PROPERTY_TYPE_LABELS } from "@/lib/filters";
import type { Property } from "@/lib/types";
import {
  buildPropertyInterestUrl,
  buildScheduleVisitUrl,
} from "@/lib/whatsapp";

interface PropertyContactCardProps {
  property: Property;
}

interface SummaryFact {
  label: string;
  value: string;
}

function buildSummaryFacts(property: Property): SummaryFact[] {
  const facts: SummaryFact[] = [
    { label: "Área privativa", value: formatArea(property.areaM2) },
    { label: "Tipo de imóvel", value: PROPERTY_TYPE_LABELS[property.type] },
  ];

  if (property.bedrooms > 0) {
    facts.push({ label: "Quartos", value: String(property.bedrooms) });
  }
  if (property.suites > 0) {
    facts.push({ label: "Suítes", value: String(property.suites) });
  }
  if (property.bathrooms > 0) {
    facts.push({ label: "Banheiros", value: String(property.bathrooms) });
  }
  if (property.parking > 0) {
    facts.push({
      label: "Vagas de garagem",
      value: String(property.parking),
    });
  }

  return facts;
}

/** Resumo executivo do imóvel + contato direto (coluna fixa no desktop). */
export function PropertyContactCard({ property }: PropertyContactCardProps) {
  const facts = buildSummaryFacts(property);
  const interestUrl = buildPropertyInterestUrl(property);
  const scheduleUrl = buildScheduleVisitUrl(property);

  return (
    <aside className="order-1 lg:order-2 lg:sticky lg:top-28 lg:self-start">
      <div className="overflow-hidden rounded-[2px] border border-navy-950/10 bg-white shadow-[0_28px_65px_-40px_rgba(10,11,13,0.4)]">
        <div className="border-b border-navy-950/10 bg-navy-950 p-5 text-white sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-400">
                Valor de venda
              </p>
              <p className="mt-2 font-display text-[34px] font-extrabold leading-none tracking-[-0.02em] text-white sm:text-[38px]">
                {formatCurrency(property.priceCents)}
              </p>
            </div>
            <span className="shrink-0 rounded-[2px] border border-white/20 px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-white/80">
              Cód. {property.code}
            </span>
          </div>

          <dl className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-white/55">
            <div className="flex gap-1.5">
              <dt>Condomínio:</dt>
              <dd className="font-semibold text-white/90">
                {formatCondo(property.condoCents)}
              </dd>
            </div>
            <div className="flex gap-1.5">
              <dt>IPTU:</dt>
              <dd className="font-semibold text-white/90">
                {formatIptu(property.iptuCents)}
              </dd>
            </div>
          </dl>
        </div>

        <dl className="grid grid-cols-2 gap-px bg-navy-950/10">
          {facts.map((fact) => (
            <div key={fact.label} className="bg-white px-5 py-4">
              <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-navy-500">
                {fact.label}
              </dt>
              <dd className="mt-1 font-display text-lg font-bold tracking-[-0.01em] text-navy-950">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="border-t border-navy-950/10 bg-paper p-5 sm:p-6">
          <p className="font-display text-xl font-extrabold tracking-[-0.02em] text-navy-950">
            Gostou deste imóvel?
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-navy-600">
            Fale direto com Allan Sales e receba informações completas, sem
            intermediários.
          </p>

          <div className="mt-4 flex flex-col gap-2.5">
            <Link
              href={interestUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-[2px] bg-wa px-5 text-sm font-bold text-white transition-colors hover:bg-wa-dark"
            >
              <WhatsAppIcon className="h-[18px] w-[18px]" />
              Tenho interesse pelo WhatsApp
            </Link>
            <Link
              href={scheduleUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-[2px] border border-navy-950/25 bg-white px-5 text-sm font-bold text-navy-950 transition-colors hover:border-navy-950 hover:bg-navy-950 hover:text-white"
            >
              <CalendarDays className="h-[18px] w-[18px]" aria-hidden="true" />
              Agendar visita
            </Link>
          </div>

          <p className="mt-3.5 text-center text-[11px] leading-relaxed text-navy-500">
            Atendimento consultivo e direto com o corretor · {siteConfig.creci}
          </p>
        </div>
      </div>

      <p className="mt-3 px-2 text-center text-[11px] leading-relaxed text-navy-500">
        Valores, disponibilidade e condições sujeitos a confirmação com o
        corretor.
      </p>
    </aside>
  );
}
