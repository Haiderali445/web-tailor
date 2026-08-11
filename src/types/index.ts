export interface SizePrice {
  size: string;
  price: number;
}

//can alsp add catagories but normnalized is prefred
export interface Product {
  id: string;
  title: string;
  description: string;
  estimatedDays: number;
  images: string[];
  sizes: SizePrice[];
  createdAt?: { toMillis?: () => number };
  updatedAt?: { toMillis?: () => number };
}

export type ProductInput = Omit<Product, "id" | "createdAt" | "updatedAt">;
