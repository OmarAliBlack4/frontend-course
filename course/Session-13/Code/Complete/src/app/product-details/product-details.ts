import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductService } from '../product.service';

@Component({
  selector: 'app-product-details',
  imports: [RouterLink],
  templateUrl: './product-details.html',
})
export class ProductDetails {
  private readonly service = inject(ProductService);

  // the :id part of the URL
  id = input.required<string>();

  product = computed(() => this.service.products().find((item) => item.id === Number(this.id())));
}
