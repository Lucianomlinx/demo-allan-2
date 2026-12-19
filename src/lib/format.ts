const brlFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

const numberFormatter = new Intl.NumberFormat("pt-BR");

/** Formata centavos como moeda brasileira, sem casas decimais. */
export function formatCurrency(cents: number): string {
  return brlFormatter.format(cents / 100);
}

export function formatArea(areaM2: number): string {
  return `${numberFormatter.format(areaM2)} m²`;
}

export function formatDistance(distanceMeters: number): string {
  if (distanceMeters < 1000) {
    return `${numberFormatter.format(distanceMeters)} m`;
  }

  const kilometers = new Intl.NumberFormat("pt-BR", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 1,
  }).format(distanceMeters / 1000);

  return `${kilometers} km`;
}

export function formatCondo(cents: number): string {
  return cents > 0 ? `${formatCurrency(cents)}/mês` : "Sem condomínio";
}

export function formatIptu(cents: number): string {
  return cents > 0 ? `${formatCurrency(cents)}/mês` : "Isento";
}

export function formatLocation(neighborhood: string, city: string): string {
  return `${neighborhood}, ${city} — PE`;
}

export function countLabel(
  count: number,
  singular: string,
  plural: string,
): string {
  return `${count} ${count === 1 ? singular : plural}`;
}
