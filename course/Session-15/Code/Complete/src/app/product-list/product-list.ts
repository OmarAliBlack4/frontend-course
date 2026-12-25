import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { ProductCard } from '../product-card/product-card';
import { ProductService } from '../product.service';

@Component({
  selector: 'app-product-list',
  imports: [ProductCard],
  templateUrl: './product-list.html',
})
export class ProductList implements OnInit {
  protected readonly service = inject(ProductService);
  search = signal('');
  error = signal('');

  visibleProducts = computed(() => {
    const text = this.search().trim().toLowerCase();
    return this.service.products().filter((product) => product.name.toLowerCase().includes(text));
  });

  ngOnInit() {
    this.service.load().subscribe({ error: () => this.error.set('Could not load products') });
    this.service.loadTotal().subscribe({ error: () => this.error.set('Could not load sales') });
  }

  sell(id: number) {
    this.error.set('');
    this.service.sell(id).subscribe({ error: () => this.error.set('The sale failed') });
  }

  onSearch(event: Event) {
    this.search.set((event.target as HTMLInputElement).value);
  }
}
