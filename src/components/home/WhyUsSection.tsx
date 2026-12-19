import { Eyebrow } from "@/components/ui/Eyebrow";

const REASONS = [
  {
    title: "Atendimento exclusivo e personalizado",
    description:
      "Cada cliente é único. Seu perfil e seus objetivos guiam toda a busca.",
  },
  {
    title: "Seleção estratégica de imóveis",
    description:
      "Menos opções, mais acertos: você recebe só o que faz sentido para você.",
  },
  {
    title: "Transparência durante a negociação",
    description:
      "Informação clara e honesta sobre valores, custos e documentação, sem letras miúdas.",
  },
  {
    title: "Conhecimento do mercado local",
    description:
      "Leitura de região, preço e potencial de valorização para você decidir com segurança.",
  },
  {
    title: "Acompanhamento em cada etapa",
    description:
      "Da primeira conversa à entrega das chaves, com apoio na negociação e na documentação.",
  },
] as const;

export function WhyUsSection() {
  return (
    <section
      aria-labelledby="diferenciais-title"
      className="relative isolate overflow-hidden bg-navy-950 py-16 text-white sm:py-20 lg:py-24"
    >
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-blueprint-light opacity-40"
        aria-hidden="true"
      />

      <div className="mx-auto grid w-full max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        <div className="lg:col-span-4">
          <Eyebrow tone="light">Por que escolher</Eyebrow>
          <h2
            id="diferenciais-title"
            className="mt-4 font-display text-4xl font-extrabold leading-[1.05] tracking-[-0.025em] text-white sm:text-[2.65rem]"
          >
            Um atendimento que faz{" "}
            <span className="text-gold-400">toda a diferença</span>
          </h2>
          <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-white/65">
            Mais do que apresentar imóveis, meu trabalho é facilitar uma decisão
            importante para você e para a sua família.
          </p>
        </div>

        <div className="lg:col-span-8">
          <ul className="border-t border-white/10">
            {REASONS.map((reason, index) => (
              <li
                key={reason.title}
                className="flex gap-5 border-b border-white/10 py-6 sm:gap-7 sm:py-7"
              >
                <span
                  className="w-9 shrink-0 font-display text-xl font-extrabold leading-none text-gold-400"
                  aria-hidden="true"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold leading-snug tracking-[-0.015em] text-white sm:text-[22px]">
                    {reason.title}
                  </h3>
                  <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-white/60 sm:text-[15px]">
                    {reason.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
