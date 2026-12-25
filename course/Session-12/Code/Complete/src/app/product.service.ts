import { Injectable, signal } from '@angular/core';
import { Product } from './product';
import { PRODUCTS } from './products.data';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly items = signal<Product[]>(PRODUCTS);
  private readonly total = signal(0);

  readonly products = this.items.asReadonly();
  readonly salesTotal = this.total.asReadonly();

  sell(id: number) {
    const product = this.items().find((item) => item.id === id);

    if (!product || product.stock === 0) {
      return;
    }

    this.items.update((items) =>
      items.map((item) => (item.id === id ? { ...item, stock: item.stock - 1 } : item)),
    );
    this.total.update((total) => total + product.price);
  }
}
