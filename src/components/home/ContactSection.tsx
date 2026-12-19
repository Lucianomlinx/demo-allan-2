import { ArrowRight, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { LeadForm } from "@/components/home/LeadForm";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { siteConfig } from "@/data/site";
import { buildGeneralContactUrl } from "@/lib/whatsapp";

export function ContactSection() {
  const whatsappUrl = buildGeneralContactUrl();

  return (
    <section
      id="contato"
      aria-labelledby="contato-title"
      className="relative isolate scroll-mt-24 overflow-hidden bg-navy-950 py-16 text-white sm:py-20 lg:py-24"
    >
      <Image
        src={siteConfig.heroImage}
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover object-center opacity-30 saturate-[0.7]"
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-b from-navy-950/95 via-navy-950/90 to-navy-950"
        aria-hidden="true"
      />

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
          <div className="lg:col-span-5">
            <Eyebrow tone="light">Atendimento personalizado</Eyebrow>
            <h2
              id="contato-title"
              className="mt-4 max-w-lg font-display text-4xl font-extrabold leading-[1.05] tracking-[-0.025em] text-white sm:text-[2.75rem]"
            >
              Encontrou um imóvel interessante?{" "}
              <span className="text-gold-400">Vamos conversar.</span>
            </h2>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-white/70 sm:text-base">
              Receba um atendimento personalizado e descubra as melhores
              oportunidades para você. Se preferir, preencha o formulário ao
              lado e continue a conversa pelo WhatsApp.
            </p>

            <div className="mt-8">
              <Link
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-[2px] bg-wa px-7 text-sm font-bold text-white transition-colors hover:bg-wa-dark"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Chamar no WhatsApp
              </Link>
            </div>

            <ul className="mt-9 space-y-4 border-t border-white/10 pt-8">
              <li className="flex items-start gap-3.5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[2px] border border-white/10 bg-white/[0.06] text-wa">
                  <WhatsAppIcon className="h-[18px] w-[18px]" />
                </span>
                <span>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-white/45">
                    WhatsApp
                  </span>
                  <Link
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block text-[15px] font-semibold text-white transition-colors hover:text-gold-300"
                  >
                    {siteConfig.whatsapp.display}
                  </Link>
                </span>
              </li>

              <li className="flex items-start gap-3.5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[2px] border border-white/10 bg-white/[0.06] text-gold-400">
                  <InstagramIcon className="h-[18px] w-[18px]" />
                </span>
                <span>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-white/45">
                    Instagram
                  </span>
                  <Link
                    href={siteConfig.instagram.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block text-[15px] font-semibold text-white transition-colors hover:text-gold-300"
                  >
                    {siteConfig.instagram.handle}
                  </Link>
                </span>
              </li>

              <li className="flex items-start gap-3.5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[2px] border border-white/10 bg-white/[0.06] text-gold-400">
                  <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-white/45">
                    Catálogo
                  </span>
                  <Link
                    href="/#imoveis"
                    className="mt-1 block text-[15px] font-semibold text-white transition-colors hover:text-gold-300"
                  >
                    Ver imóveis disponíveis
                  </Link>
                </span>
              </li>

              <li className="flex items-start gap-3.5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[2px] border border-white/10 bg-white/[0.06] text-gold-400">
                  <MapPin className="h-[18px] w-[18px]" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-white/45">
                    Regiões de atuação
                  </span>
                  <span className="mt-1 block max-w-xs text-sm leading-relaxed text-white/75">
                    {siteConfig.regions.slice(0, 4).join(" · ")} e toda a Região
                    Metropolitana do Recife.
                  </span>
                </span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-7">
            <LeadForm />
          </div>
        </div>
      </div>
    </section>
  );
}
