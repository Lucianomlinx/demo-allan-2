import { whatsappUrlAbout } from "@/lib/whatsapp";
import { ShieldCheckIcon, WhatsAppIcon } from "./Icons";

export function DemoNotice({ compact = false }: { compact?: boolean }) {
  return (
    <div
      role="note"
      className="flex flex-col gap-3 rounded-[1.25rem] border border-border bg-surface-elevated px-4 py-3.5 text-[0.875rem] leading-relaxed text-text-primary sm:flex-row sm:items-center sm:justify-between sm:px-5"
    >
      <div className="flex items-start gap-2.5">
        <ShieldCheckIcon className="mt-0.5 h-[18px] w-[18px] shrink-0 text-accent-ink" />
        <p>
          <strong className="font-semibold text-primary">Vitrine em demonstração:</strong>{" "}
          {compact
            ? "as imagens, valores (venda, condomínio e IPTU) e medidas marcados como demonstração são ilustrativos até a confirmação dos empreendimentos reais de Allan Sales."
            : "os registros marcados como demonstração trazem imagens, valores (venda, condomínio e IPTU) e medidas ilustrativos para apresentar o catálogo. Nenhum deles representa oferta real ou disponibilidade vigente. Consulte Allan Sales para receber opções reais."}
        </p>
      </div>
      <a
        href={whatsappUrlAbout("Quero receber os empreendimentos reais disponíveis no momento.")}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-secondary btn-sm shrink-0 self-start sm:self-center"
      >
        <WhatsAppIcon className="h-4 w-4 shrink-0" />
        Pedir opções reais
      </a>
    </div>
  );
}
