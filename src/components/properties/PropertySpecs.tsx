import {
  Bath,
  BedDouble,
  CarFront,
  Maximize2,
  Route,
  Store,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { formatArea } from "@/lib/format";
import type { Property } from "@/lib/types";

interface PropertySpecsProps {
  property: Property;
  className?: string;
}

/** Grade de especificações do card: área, quartos, suítes e vagas. */
export function PropertySpecs({ property, className }: PropertySpecsProps) {
  const isLand = property.type === "terreno-comercial";

  if (isLand) {
    return (
      <ul
        className={cn(
          "grid grid-cols-2 gap-x-3 gap-y-2.5 text-[13px] font-medium text-navy-700",
          className,
        )}
      >
        <li className="inline-flex items-center gap-2">
          <Maximize2 className="h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
          {formatArea(property.areaM2)}
        </li>
        <li className="inline-flex items-center gap-2">
          <Store className="h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
          Uso comercial
        </li>
        <li className="inline-flex items-center gap-2">
          <Route className="h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
          Frente p/ avenida
        </li>
      </ul>
    );
  }

  return (
    <ul
      className={cn(
        "grid grid-cols-2 gap-x-3 gap-y-2.5 text-[13px] font-medium text-navy-700",
        className,
      )}
    >
      <li className="inline-flex items-center gap-2">
        <Maximize2 className="h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
        {formatArea(property.areaM2)}
      </li>
      <li className="inline-flex items-center gap-2">
        <BedDouble className="h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
        {property.bedrooms} {property.bedrooms === 1 ? "quarto" : "quartos"}
      </li>
      <li className="inline-flex items-center gap-2">
        <Bath className="h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
        {property.suites} {property.suites === 1 ? "suíte" : "suítes"}
      </li>
      <li className="inline-flex items-center gap-2">
        <CarFront className="h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
        {property.parking} {property.parking === 1 ? "vaga" : "vagas"}
      </li>
    </ul>
  );
}
