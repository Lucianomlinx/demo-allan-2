import Link from "next/link";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { buildGeneralContactUrl } from "@/lib/whatsapp";

export function WhatsAppFloat() {
  return (
    <Link
      href={buildGeneralContactUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com Allan Sales no WhatsApp"
      className="fixed bottom-4 right-4 z-40 inline-flex h-12 w-12 items-center justify-center rounded-[2px] bg-wa text-white shadow-[0_16px_34px_-10px_rgba(22,163,74,0.8)] ring-4 ring-navy-950/10 transition-transform duration-200 hover:scale-105 hover:bg-wa-dark sm:bottom-5 sm:right-6 sm:h-14 sm:w-14"
    >
      <WhatsAppIcon className="h-6 w-6 sm:h-7 sm:w-7" />
    </Link>
  );
}
