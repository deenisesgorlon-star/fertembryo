export type ProductKind = "semen" | "embriao" | "animal";

export interface GeneticEvaluation {
  program: string;
  trait: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  kind: ProductKind;
  category: string;
  breed: string;
  description: string;
  pedigree: string;
  image: string;
  videoUrl?: string;
  pdfUrl?: string;
  rating: number;
  featured?: boolean;
  attributes: Record<string, string>;
  geneticEvaluations?: Record<string, string>;
  geneticEvaluationRecords?: GeneticEvaluation[];
}
