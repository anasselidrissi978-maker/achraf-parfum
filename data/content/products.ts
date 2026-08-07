export type Product = {
  id: string;
  slug: string;

  name: string;
  brand: string;

  price: number;
  oldPrice?: number;

  category: string;
  gender: "Homme" | "Femme" | "Mixte";

  volume: string;
  concentration: string;

  inspiration?: string;

  shortDescription: string;
  description: string;

  notes: {
    top: string[];
    heart: string[];
    base: string[];
  };

  family: string;

  longevity: string;
  sillage: string;

  images: string[];

  featured?: boolean;
  inStock: boolean;
};

export const products: Product[] = [];