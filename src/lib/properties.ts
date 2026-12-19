import { properties } from "@/data/properties";
import type { Property } from "./types";

/**
 * Camada de acesso aos dados.
 *
 * Hoje ela lê o array local de `src/data/properties.ts`.
 * Na próxima fase, troque o corpo destas funções por consultas ao
 * Neon Postgres + Drizzle ORM (por exemplo, `db.select().from(properties)`).
 * As páginas e os componentes continuam usando as mesmas funções assíncronas.
 */

export async function getActiveProperties(): Promise<Property[]> {
  return properties.filter((property) => property.active);
}

export async function getFeaturedProperties(): Promise<Property[]> {
  const active = await getActiveProperties();
  return active.filter((property) => property.featured);
}

export async function getPropertyById(id: string): Promise<Property | null> {
  const normalizedId = id.trim().toLowerCase();
  const property = properties.find(
    (item) =>
      item.active &&
      (item.id.toLowerCase() === normalizedId ||
        item.code.toLowerCase() === normalizedId),
  );

  return property ?? null;
}
