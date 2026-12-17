import { AnimatePresence, motion } from "motion/react";
import { whatsappUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./Icons";
import { EASE_EXPO } from "./Motion";

/**
 * Barra fixa de WhatsApp no celular e tablet (no computador o botão verde já fica
 * visível permanentemente no cabeçalho fixo). Fica oculta com a gaveta aberta ou em /admin.
 */
export function WhatsAppFloat({ hidden = false }: { hidden?: boolean }) {
  const href = whatsappUrl();

  return (
    <AnimatePresence>
      {!hidden && (
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 72, opacity: 0 }}
          transition={{ duration: 0.22, ease: EASE_EXPO }}
          className="mobile-wa-bar fixed inset-x-0 bottom-0 z-50 border-t border-border bg-background/95 pt-2.5 pb-[max(0.65rem,env(safe-area-inset-bottom))] pl-[max(0.85rem,env(safe-area-inset-left))] pr-[max(0.85rem,env(safe-area-inset-right))] shadow-[0_-10px_28px_-14px_rgba(94,18,32,0.22)] backdrop-blur-md lg:hidden"
        >
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="mobile-wa-btn btn-whatsapp mx-auto flex h-[3rem] w-full max-w-md px-4 text-[0.84rem] whitespace-nowrap min-[360px]:text-[0.9375rem]"
          >
            <WhatsAppIcon className="h-[18px] w-[18px] shrink-0" />
            Falar com Allan no WhatsApp
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
