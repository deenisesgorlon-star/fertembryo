import type { Product } from "@/types/catalog";

export const products: Product[] = [
  {
    id: "sem-001", slug: "imperador-fiv", name: "Imperador FIV", kind: "semen", category: "Corte Zebu", breed: "Nelore PO",
    description: "Touro de excepcional equilíbrio, precocidade e desempenho, selecionado para produzir animais funcionais e produtivos.",
    pedigree: "REM Armador × matriz FIV de linhagem provada", image: "https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?auto=format&fit=crop&w=1400&q=85",
    rating: 4.9, featured: true, videoUrl: "https://www.youtube.com/", attributes: { Nascimento: "08/2021", Registro: "ABC 12345", Criador: "FertEmbryo Parceiros" }
  },
  {
    id: "sem-002", slug: "bravus-56", name: "Bravus 56", kind: "semen", category: "Corte Taurino", breed: "Brangus",
    description: "Genética consistente para ganho de peso, acabamento e adaptação aos sistemas tropicais.", pedigree: "Heritage × Brangus TE",
    image: "https://images.unsplash.com/photo-1545468258-576dbac5faa9?auto=format&fit=crop&w=1400&q=85", rating: 4.8, featured: true,
    attributes: { Nascimento: "05/2022", Registro: "BRG 5601", Peso: "892 kg" }
  },
  {
    id: "emb-001", slug: "dama-fiv", name: "Dama FIV", kind: "embriao", category: "Leite Tropical", breed: "Gir Leiteiro",
    description: "Matriz de família leiteira consolidada, com excelente conformação e produção comprovada.", pedigree: "Jaguar TE do Gavião × matriz 12.480 kg",
    image: "https://images.unsplash.com/photo-1596733430284-f7437764b1a9?auto=format&fit=crop&w=1400&q=85", rating: 4.9, featured: true,
    attributes: { Lactação: "12.480 kg", Registro: "GL 90871", Prenhez: "Convencional" }
  },
  {
    id: "emb-002", slug: "aurora-elite", name: "Aurora Elite", kind: "embriao", category: "Corte Zebu", breed: "Nelore CEIP",
    description: "Matriz jovem com avaliação genética superior para habilidade materna e precocidade.", pedigree: "REM Esplêndido × matriz CEIP",
    image: "https://images.unsplash.com/photo-1567879656049-f2265f23d8f8?auto=format&fit=crop&w=1400&q=85", rating: 4.7,
    attributes: { DECA: "1", CEIP: "Sim", Criador: "Fazenda Aurora" }
  },
  {
    id: "ani-001", slug: "maximus-brangus", name: "Maximus Brangus", kind: "animal", category: "Corte Taurino", breed: "Brangus",
    description: "Reprodutor de grande expressão racial, aprumos corretos e excelente circunferência escrotal.", pedigree: "Brangus Nacional × genética americana",
    image: "https://images.unsplash.com/photo-1605027990121-cbae9e0642df?auto=format&fit=crop&w=1400&q=85", rating: 5, featured: true,
    attributes: { Idade: "28 meses", Peso: "865 kg", "C. escrotal": "42 cm" }
  },
  {
    id: "ani-002", slug: "legado-ceip", name: "Legado CEIP", kind: "animal", category: "Corte Zebu", breed: "Nelore CEIP",
    description: "Touro jovem avaliado, funcional e indicado para rebanhos que buscam evolução genética mensurável.", pedigree: "REM Vokolo × matriz CEIP",
    image: "https://images.unsplash.com/photo-1584935385445-28f5c09bdb32?auto=format&fit=crop&w=1400&q=85", rating: 4.8,
    attributes: { Idade: "24 meses", Peso: "790 kg", iABCZ: "Top 2%" }
  }
];
