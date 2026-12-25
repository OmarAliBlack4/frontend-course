import type { Product } from "./types.js";

export class Inventory {
  private salesTotal = 0;

  constructor(private products: Product[]) {}

  find(id: number): Product | undefined {
    return this.products.find((product) => product.id === id);
  }

  sell(id: number): boolean {
    const product = this.find(id);

    if (!product || product.stock === 0) {
      return false;
    }

    product.stock--;
    this.salesTotal += product.price;
    return true;
  }

  get total(): number {
    return this.salesTotal;
  }

  lowStockNames(limit = 2): string[] {
    return this.products
      .filter((product) => product.stock <= limit)
      .map((product) => product.name);
  }
}
