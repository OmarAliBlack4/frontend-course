import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { map, Observable, tap } from 'rxjs';
import { Product } from './product';
import { fromDto, ProductDto, toDto } from './product.dto';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly http = inject(HttpClient);
  private readonly items = signal<Product[]>([]);
  private readonly total = signal(0);

  readonly products = this.items.asReadonly();
  readonly salesTotal = this.total.asReadonly();

  load(): Observable<Product[]> {
    return this.http.get<ProductDto[]>('/api/products').pipe(
      map((list) => list.map(fromDto)),
      tap((products) => this.items.set(products)),
    );
  }

  loadTotal() {
    return this.http.get<{ total: number }>('/api/sales/total').pipe(tap((result) => this.total.set(result.total)));
  }

  getById(id: number): Observable<Product> {
    return this.http.get<ProductDto>(`/api/products/${id}`).pipe(map(fromDto));
  }

  add(product: Omit<Product, 'id'>) {
    return this.http.post<ProductDto>('/api/products', toDto(product));
  }

  update(product: Product) {
    return this.http.put<ProductDto>(`/api/products/${product.id}`, toDto(product));
  }

  remove(id: number) {
    return this.http.delete<void>(`/api/products/${id}`);
  }

  sell(id: number) {
    return this.http.post<{ product: ProductDto; total: number }>('/api/sales', { productId: id }).pipe(
      tap((result) => {
        const sold = fromDto(result.product);
        this.items.update((items) => items.map((item) => (item.id === sold.id ? sold : item)));
        this.total.set(result.total);
      }),
    );
  }
}
