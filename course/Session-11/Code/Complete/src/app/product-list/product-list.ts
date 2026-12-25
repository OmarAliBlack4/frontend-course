import { Component, computed, signal } from '@angular/core';
import { Product } from '../product';
import { PRODUCTS } from '../products.data';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.html',
})
export class ProductList {
  products = signal(PRODUCTS);
  search = signal('');
  salesTotal = signal(0);

  visibleProducts = computed(() => {
    const text = this.search().trim().toLowerCase();
    return this.products().filter((product) => product.name.toLowerCase().includes(text));
  });

  onSearch(event: Event) {
    this.search.set((event.target as HTMLInputElement).value);
  }

  sell(product: Product) {
    if (product.stock === 0) {
      return;
    }

    this.products.update((products) =>
      products.map((item) => (item.id === product.id ? { ...item, stock: item.stock - 1 } : item)),
    );
    this.salesTotal.update((total) => total + product.price);
  }
}
