import { cn } from "@/lib/cn";
import type { PropertyStatus } from "@/lib/types";

const STATUS_STYLES: Record<PropertyStatus, string> = {
  Destaque: "bg-gold-500 text-navy-950",
  Lançamento: "bg-navy-950 text-white",
  "Pronto para morar": "bg-white/95 text-navy-950 ring-1 ring-navy-950/10",
  Oportunidade: "bg-gold-200 text-navy-950 ring-1 ring-gold-500/40",
};

interface PropertyBadgeProps {
  status: PropertyStatus;
  className?: string;
}

export function PropertyBadge({ status, className }: PropertyBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center whitespace-nowrap rounded-[2px] px-2.5 py-1.5 text-[10px] font-bold uppercase leading-none tracking-[0.14em] shadow-sm",
        STATUS_STYLES[status],
        className,
      )}
    >
      {status}
    </span>
  );
}
