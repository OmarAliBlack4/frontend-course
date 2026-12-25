export type Category = "Food" | "Drinks";

export interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
  category: Category;
  supplier?: string;
}
