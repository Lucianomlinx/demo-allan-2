import { useId, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/utils/cn";
import { ArrowDownIcon } from "./Icons";

/** Curva suave e contida usada em transições (180–260ms) e revelações únicas. */
export const EASE_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Entrada única na tela; usa "some" para nunca travar invisível em telas curtas. */
export const VIEWPORT = { once: true, amount: "some" as const };

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  y?: number;
};

/** Entrada de seção com fade + subida de 12px uma única vez. */
export function Reveal({
  children,
  className,
  delay = 0,
  duration = 0.42,
  y = 12,
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration, delay, ease: EASE_EXPO }}
      className={cn("min-w-0", className)}
    >
      {children}
    </motion.div>
  );
}

/** Contêiner que dispara a entrada em sequência dos filhos StaggerItem. */
export function Stagger({
  children,
  className,
  stagger = 0.06,
  delayChildren = 0.02,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  delayChildren?: number;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: stagger, delayChildren },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 12 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.38, ease: EASE_EXPO },
        },
      }}
      className={cn("min-w-0", className)}
    >
      {children}
    </motion.div>
  );
}

/** Item de pergunta frequente com abertura e fechamento em 240ms. */
export function AccordionItem({
  question,
  answer,
  defaultOpen = false,
}: {
  question: string;
  answer: string;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");

  return (
    <div className="py-5">
      <button
        type="button"
        id={`${id}-btn`}
        aria-expanded={open}
        aria-controls={`${id}-panel`}
        onClick={() => setOpen((current) => !current)}
        className="flex w-full cursor-pointer items-start justify-between gap-6 text-left font-sans text-[1.0625rem] leading-[1.35] font-semibold text-text-primary transition-colors duration-200 hover:text-primary sm:text-[1.125rem]"
      >
        <span>{question}</span>
        <motion.span
          aria-hidden="true"
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.22, ease: EASE_EXPO }}
          className={cn(
            "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors duration-200",
            open
              ? "border-primary bg-primary text-white"
              : "border-border bg-surface text-primary",
          )}
        >
          <ArrowDownIcon className="h-4 w-4" />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`${id}-panel`}
            role="region"
            aria-labelledby={`${id}-btn`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: EASE_EXPO }}
            className="overflow-hidden"
          >
            <p className="max-w-2xl pt-3 pr-8 text-[1rem] leading-[1.65] text-text-muted">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
