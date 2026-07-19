import type { ProductKind } from "@/types/catalog";

export const kinds: { value: ProductKind; label: string }[] = [
  { value: "semen", label: "Sêmen" },
  { value: "embriao", label: "Embriões" },
  { value: "animal", label: "Animais" },
];

export const categories = ["Corte Taurino", "Corte Zebu", "Leite Tropical", "Leite Europeu"];

export const breedsByCategory: Record<string, string[]> = {
  "Corte Taurino": ["Angus", "Brangus", "Canchim", "Charolês", "Ultrablack", "Wagyu"],
  "Corte Zebu": ["Brahman", "Guzerá", "Tabapuã", "Nelore", "Nelore PO", "Nelore CEIP", "Nelore Pintado", "Sindi"],
  "Leite Tropical": ["Gir Leiteiro", "Girolando", "Girolando 1/2", "Girolando 3/4", "Girolando 5/8"],
  "Leite Europeu": ["Holandês", "Jersey"],
};

export const breeds = [...new Set(Object.values(breedsByCategory).flat())].sort();
