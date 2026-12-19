import { Building2, ClipboardCheck, KeyRound } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { siteConfig } from "@/data/site";
import { buildGeneralContactUrl } from "@/lib/whatsapp";

interface Step {
  icon: LucideIcon;
  title: string;
  description: string;
}

const STEPS: readonly Step[] = [
  {
    icon: ClipboardCheck,
    title: "Entendimento do perfil",
    description:
      "Conversa inicial para entender sua rotina, prioridades, orçamento e o que é indispensável.",
  },
  {
    icon: Building2,
    title: "Seleção filtrada",
    description:
      "Apresento opções que realmente combinam com você, com informações conferidas e sem perda de tempo.",
  },
  {
    icon: KeyRound,
    title: "Visita e negociação segura",
    description:
      "Agendamos as visitas, comparamos propostas e conduzo a negociação e a documentação até a assinatura.",
  },
];

export function AboutSection() {
  const whatsappUrl = buildGeneralContactUrl();

  return (
    <section
      id="sobre"
      aria-labelledby="sobre-title"
      className="scroll-mt-24 bg-paper py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid w-full max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        <div className="lg:col-span-5">
          <div className="mx-auto max-w-md lg:sticky lg:top-28">
            <div className="relative overflow-hidden rounded-[2px] border border-navy-950/10 bg-navy-900 shadow-[0_40px_80px_-46px_rgba(10,11,13,0.65)]">
              <div className="relative aspect-[4/5]">
                <Image
                  src={siteConfig.photoUrl}
                  alt={siteConfig.photoAlt}
                  fill
                  sizes="(min-width: 1024px) 440px, 90vw"
                  className="object-cover object-center"
                />
                {siteConfig.photoIsPlaceholder ? (
                  <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-[2px] border border-white/25 bg-navy-950/70 px-2.5 py-1.5 text-[9px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-sm">
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-gold-400"
                      aria-hidden="true"
                    />
                    Foto ilustrativa
                  </span>
                ) : null}
              </div>

              <div className="bg-[#e6e8ea] px-5 py-4 text-center">
                <p className="font-display text-2xl font-extrabold leading-tight tracking-[-0.02em] text-navy-950">
                  {siteConfig.name}
                </p>
                <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.18em] text-gold-700">
                  {siteConfig.role} · {siteConfig.creci}
                </p>
              </div>
            </div>

            <p className="mt-4 text-center text-xs text-navy-500 lg:text-left">
              Acompanhe o dia a dia no Instagram:{" "}
              <Link
                href={siteConfig.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-navy-900 underline decoration-gold-500 decoration-2 underline-offset-4 transition-colors hover:text-gold-600"
              >
                {siteConfig.instagram.handle}
              </Link>
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <Eyebrow>Sobre o corretor</Eyebrow>
          <h2
            id="sobre-title"
            className="mt-4 max-w-2xl font-display text-4xl font-extrabold leading-[1.05] tracking-[-0.025em] text-navy-950 sm:text-[2.75rem]"
          >
            Mais do que imóveis.{" "}
            <span className="text-gold-600">
              Decisões que transformam vidas.
            </span>
          </h2>

          <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-navy-600 sm:text-base">
            <p className="font-bold text-navy-950">
              Muito prazer, sou Allan Sales!
            </p>
            <p>
              Trabalho com compra, venda e investimento imobiliário em Recife e
              Região Metropolitana. Meu jeito de atender é consultivo: antes de
              sugerir qualquer imóvel, busco entender como você vive, o que
              valoriza e quanto faz sentido investir.
            </p>
            <p>
              Assim, cada seleção é feita com critério — localização, planta,
              condomínio, documentação e potencial de valorização — para que
              você compare opções com segurança e decida com tranquilidade. Sem
              pressão, sem termos complicados e com retorno claro em cada etapa.
            </p>
          </div>

          <dl className="mt-8 grid gap-x-8 gap-y-5 border-t border-navy-950/10 pt-7 sm:grid-cols-2">
            <div>
              <dt className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-600">
                Corretor
              </dt>
              <dd className="mt-1.5 font-display text-xl font-bold text-navy-950">
                {siteConfig.name}
              </dd>
            </div>
            <div>
              <dt className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-600">
                Registro profissional
              </dt>
              <dd className="mt-1.5 font-display text-xl font-bold text-navy-950">
                {siteConfig.creci}
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-600">
                Regiões de atuação
              </dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-navy-700">
                {siteConfig.regions.join(" · ")}
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-600">
                Especialidades
              </dt>
              <dd className="mt-3 flex flex-wrap gap-2">
                {siteConfig.specialties.map((specialty) => (
                  <span
                    key={specialty}
                    className="inline-flex items-center gap-1.5 rounded-[2px] border border-navy-950/15 bg-white px-3.5 py-1.5 text-xs font-semibold text-navy-700"
                  >
                    <span
                      className="h-1 w-1 rounded-full bg-gold-500"
                      aria-hidden="true"
                    />
                    {specialty}
                  </span>
                ))}
              </dd>
            </div>
          </dl>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-[2px] bg-wa px-6 text-sm font-bold text-white transition-colors hover:bg-wa-dark"
            >
              <WhatsAppIcon className="h-[18px] w-[18px]" />
              Conversar com Allan
            </Link>
            <Link
              href={siteConfig.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-[2px] border border-navy-950/25 px-6 text-sm font-bold text-navy-950 transition-colors hover:border-navy-950 hover:bg-navy-950 hover:text-white"
            >
              <InstagramIcon className="h-[18px] w-[18px]" />
              Acompanhar no Instagram
            </Link>
          </div>

          <div className="mt-12 rounded-[2px] border border-navy-950/10 bg-white p-6 sm:p-8">
            <Eyebrow>Como funciona</Eyebrow>
            <h3 className="mt-3 font-display text-2xl font-extrabold leading-tight tracking-[-0.02em] text-navy-950 sm:text-[28px]">
              Três passos, sem pressa e sem pressão.
            </h3>
            <ol className="mt-7 grid gap-7 sm:grid-cols-3 sm:gap-5">
              {STEPS.map((step, index) => (
                <li key={step.title}>
                  <div className="flex items-center gap-2.5">
                    <span className="font-display text-[28px] font-extrabold leading-none text-gold-500">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span
                      className="h-px flex-1 bg-navy-950/10"
                      aria-hidden="true"
                    />
                    <step.icon
                      className="h-4 w-4 shrink-0 text-gold-600"
                      aria-hidden="true"
                    />
                  </div>
                  <h4 className="mt-3 text-sm font-sans font-bold leading-snug text-navy-950">
                    {step.title}
                  </h4>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-navy-600">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
