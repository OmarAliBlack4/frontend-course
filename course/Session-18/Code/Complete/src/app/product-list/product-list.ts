import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { finalize } from 'rxjs';
import { errorMessage } from '../api-error';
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
  loading = signal(true);

  visibleProducts = computed(() => {
    const text = this.search().trim().toLowerCase();
    return this.service.products().filter((product) => product.name.toLowerCase().includes(text));
  });

  ngOnInit() {
    this.load();
  }

  load() {
    this.error.set('');
    this.loading.set(true);
    this.service
      .load()
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({ error: (error: HttpErrorResponse) => this.error.set(errorMessage(error)) });
    this.service.loadTotal().subscribe({ error: (error: HttpErrorResponse) => this.error.set(errorMessage(error)) });
  }

  sell(id: number) {
    this.error.set('');
    this.service.sell(id).subscribe({ error: (error: HttpErrorResponse) => this.error.set(errorMessage(error)) });
  }

  onSearch(event: Event) {
    this.search.set((event.target as HTMLInputElement).value);
  }
}
