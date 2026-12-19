import { ArrowLeft, SearchX } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Página não encontrada",
};

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-paper py-20 sm:py-28">
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-1/2 bg-blueprint fade-mask-left"
        aria-hidden="true"
      />
      <div className="relative mx-auto w-full max-w-3xl px-4 text-center sm:px-6">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-[2px] bg-navy-950 text-gold-400 shadow-[0_16px_36px_-24px_rgba(10,11,13,0.5)]">
          <SearchX className="h-6 w-6" aria-hidden="true" />
        </span>
        <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.2em] text-gold-600">
          Erro 404
        </p>
        <h1 className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-[-0.025em] text-navy-950 sm:text-5xl">
          Este endereço não existe.
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-[15px] leading-relaxed text-navy-600 sm:text-base">
          O imóvel que você procura pode ter sido vendido, retirado do
          catálogo ou o link está incorreto. Volte à página inicial para ver as
          opções disponíveis.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[2px] bg-navy-950 px-5 font-sans text-sm font-bold text-white transition-colors hover:bg-gold-500 hover:text-navy-950 sm:w-auto"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Voltar ao início
          </Link>
          <Link
            href="/#imoveis"
            className="inline-flex min-h-[48px] w-full items-center justify-center rounded-[2px] border border-navy-950/25 bg-white px-5 font-sans text-sm font-bold text-navy-950 transition-colors hover:border-navy-950 sm:w-auto"
          >
            Ver imóveis disponíveis
          </Link>
        </div>
      </div>
    </section>
  );
}
