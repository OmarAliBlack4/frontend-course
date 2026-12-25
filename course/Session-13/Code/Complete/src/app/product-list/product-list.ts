import { Component, computed, inject, signal } from '@angular/core';
import { ProductCard } from '../product-card/product-card';
import { ProductService } from '../product.service';

@Component({
  selector: 'app-product-list',
  imports: [ProductCard],
  templateUrl: './product-list.html',
})
export class ProductList {
  protected readonly service = inject(ProductService);
  search = signal('');

  visibleProducts = computed(() => {
    const text = this.search().trim().toLowerCase();
    return this.service.products().filter((product) => product.name.toLowerCase().includes(text));
  });

  onSearch(event: Event) {
    this.search.set((event.target as HTMLInputElement).value);
  }
}
