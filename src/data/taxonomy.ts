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
  "Leite Europeu": ["Holandês", "Gersey"],
};

export const semenTaxonomy: Record<string, string[]> = {
  "Corte Taurino": ["Angus", "Brangus", "Canchim", "Charolês", "Ultrablack", "Wagyu"],
  "Corte Zebu": ["Brahman", "Guzerá", "Nelore CEIP", "Nelore PO", "Sindi", "Tabapuã"],
  "Leite Tropical": ["Gir Leiteiro", "Girolando"],
  "Leite Europeu": ["Gersey", "Holandês"],
};

export const embryoTaxonomy: Record<string, string[]> = {
  "Corte Taurino": ["Angus", "Brangus", "Canchin", "Charolês", "Ultrablack"],
  "Corte Zebu": ["Brahman", "Guzerá", "Nelore CEIP", "Nelore Pintado", "Nelore PO", "Sindi", "Tabapuã"],
  "Leite Tropical": ["Gir Leiteiro", "Girolando 1/2", "Girolando 3/4", "Girolando 5/8"],
};

const animalBreeds = [
  "Angus", "Brahman", "Brangus", "Canchim", "Charolês", "Gersey",
  "Gir Leiteiro", "Girolando", "Girolando 1/2", "Girolando 3/4",
  "Girolando 5/8", "Guzerá", "Holandês", "Nelore CEIP",
  "Nelore Pintado", "Nelore PO", "Sindi", "Tabapuã", "Ultrablack", "Wagyu",
];

export const animalTaxonomy: Record<string, string[]> = {
  "Touro": animalBreeds,
  "Doadora": animalBreeds,
};

export const breeds = [...new Set(Object.values(breedsByCategory).flat())].sort();
