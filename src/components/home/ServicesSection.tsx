import { ArrowRight, Handshake, KeyRound, TrendingUp } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { buildServiceContactUrl, type ServiceKind } from "@/lib/whatsapp";

interface Service {
  number: string;
  icon: LucideIcon;
  kind: ServiceKind;
  title: string;
  description: string;
}

const SERVICES: readonly Service[] = [
  {
    number: "01",
    icon: KeyRound,
    kind: "comprar",
    title: "Quero comprar",
    description:
      "Atendimento personalizado para encontrar imóveis alinhados ao seu perfil e ao seu orçamento.",
  },
  {
    number: "02",
    icon: Handshake,
    kind: "vender",
    title: "Quero vender",
    description:
      "Estratégia para valorizar o imóvel, ampliar a visibilidade e atrair compradores qualificados.",
  },
  {
    number: "03",
    icon: TrendingUp,
    kind: "investir",
    title: "Quero investir",
    description:
      "Oportunidades selecionadas com análise de localização, perfil e potencial de valorização.",
  },
];

export function ServicesSection() {
  return (
    <section
      id="servicos"
      aria-labelledby="servicos-title"
      className="scroll-mt-24 border-y border-navy-950/10 bg-mist py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <Eyebrow>Como posso ajudar</Eyebrow>
            <h2
              id="servicos-title"
              className="mt-4 font-display text-4xl font-extrabold leading-[1.05] tracking-[-0.025em] text-navy-950 sm:text-[2.75rem]"
            >
              Serviços imobiliários{" "}
              <span className="text-gold-600">sob medida</span>
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-navy-600 lg:pb-1.5">
            Seja para conquistar, vender ou investir, você conta com um
            acompanhamento próximo do início ao fim.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {SERVICES.map((service) => (
            <article
              key={service.kind}
              className="group flex h-full flex-col rounded-[2px] border border-navy-950/10 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/60 hover:shadow-[0_28px_56px_-34px_rgba(10,11,13,0.4)] sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="grid h-12 w-12 place-items-center rounded-[2px] bg-navy-950 text-gold-400">
                  <service.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span
                  className="font-display text-5xl font-extrabold leading-none text-navy-950/10"
                  aria-hidden="true"
                >
                  {service.number}
                </span>
              </div>

              <h3 className="mt-6 font-display text-[28px] font-extrabold leading-tight tracking-[-0.02em] text-navy-950">
                {service.title}
              </h3>
              <p className="mt-3 flex-1 text-[15px] leading-relaxed text-navy-600">
                {service.description}
              </p>

              <Link
                href={buildServiceContactUrl(service.kind)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex min-h-[48px] items-center justify-center gap-2 self-start rounded-[2px] bg-navy-950 px-5 text-[13px] font-bold text-white transition-colors hover:bg-gold-500 hover:text-navy-950"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Iniciar atendimento
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
