import { Component, computed, inject, input } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ProductService } from '../product.service';

@Component({
  selector: 'app-product-details',
  imports: [RouterLink],
  templateUrl: './product-details.html',
})
export class ProductDetails {
  private readonly service = inject(ProductService);

  private readonly router = inject(Router);

  // the :id part of the URL
  id = input.required<string>();

  product = computed(() => this.service.products().find((item) => item.id === Number(this.id())));

  remove(id: number) {
    if (confirm('Delete this product?')) {
      this.service.remove(id);
      this.router.navigate(['/products']);
    }
  }
}
