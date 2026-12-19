import { Quote } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { testimonials } from "@/data/testimonials";

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function TestimonialsSection() {
  return (
    <section
      aria-labelledby="depoimentos-title"
      className="bg-paper py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <Eyebrow>Credibilidade</Eyebrow>
            <h2
              id="depoimentos-title"
              className="mt-4 font-display text-4xl font-extrabold leading-[1.05] tracking-[-0.025em] text-navy-950 sm:text-[2.75rem]"
            >
              Quem confiou, <span className="text-gold-600">recomenda</span>
            </h2>
          </div>
          <div className="max-w-sm lg:pb-1.5">
            <p className="text-[15px] leading-relaxed text-navy-600">
              A experiência de quem já comprou, vendeu ou investiu com
              acompanhamento próximo.
            </p>
            <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.16em] text-navy-400">
              Depoimentos ilustrativos, de exemplo
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <figure
              key={testimonial.name}
              className="flex h-full flex-col rounded-[2px] border border-navy-950/10 bg-white p-7 shadow-[0_1px_2px_rgba(10,11,13,0.04)] sm:p-8"
            >
              <Quote
                className="h-7 w-7 rotate-180 text-gold-500"
                aria-hidden="true"
              />
              <blockquote className="mt-5 flex-1 text-[16px] font-medium leading-[1.6] text-navy-800">
                “{testimonial.quote}”
              </blockquote>

              <figcaption className="mt-7 flex items-center gap-3.5 border-t border-navy-950/10 pt-6">
                <span
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-[2px] bg-navy-950 font-display text-base font-bold text-gold-400"
                  aria-hidden="true"
                >
                  {getInitials(testimonial.name)}
                </span>
                <span>
                  <span className="block font-sans text-sm font-bold text-navy-950">
                    {testimonial.name}
                  </span>
                  <span className="mt-0.5 block text-xs text-navy-500">
                    {testimonial.context}
                  </span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
